#!/usr/bin/env python3
"""
autoresearch-agent: Experiment Runner

Executes a single experiment iteration. The AI agent is the loop —
it calls this script repeatedly. The script handles evaluation,
metric parsing, keep/discard decisions, and git rollback on failure.

Usage:
    python scripts/run_experiment.py --experiment engineering/api-speed --single
    python scripts/run_experiment.py --experiment engineering/api-speed --dry-run
    python scripts/run_experiment.py --experiment engineering/api-speed --single --description "added caching"
"""

import argparse
import math
import os
import re
import signal
import subprocess
import sys
import time
from datetime import datetime
from pathlib import Path


def find_autoresearch_root(project_root=None):
    """Find .autoresearch/ in project or user home."""
    local_root = Path(project_root or ".").resolve() / ".autoresearch"
    if local_root.exists():
        return local_root
    user_root = Path.home() / ".autoresearch"
    if user_root.exists():
        return user_root
    return None


def load_config(experiment_dir):
    """Load config.cfg from experiment directory."""
    cfg_file = experiment_dir / "config.cfg"
    if not cfg_file.exists():
        print(f"  Error: no config.cfg in {experiment_dir}")
        sys.exit(1)
    config = {}
    for line in cfg_file.read_text().splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            config[k.strip()] = v.strip()
    return config


def run_git(args, cwd=None, timeout=30):
    """Run a git command safely (no shell injection). Returns (returncode, stdout, stderr)."""
    result = subprocess.run(
        ["git"] + args,
        capture_output=True, text=True,
        cwd=cwd, timeout=timeout
    )
    return result.returncode, result.stdout.strip(), result.stderr.strip()


def get_current_commit(path):
    """Get short hash of current HEAD."""
    _, commit, _ = run_git(["rev-parse", "HEAD"], cwd=path)
    return commit


def get_best_metric(experiment_dir, direction):
    """Read the best metric from results.tsv."""
    tsv = experiment_dir / "results.tsv"
    if not tsv.exists():
        return None
    lines = [l for l in tsv.read_text().splitlines()[1:] if "\tkeep\t" in l]
    if not lines:
        return None
    metrics = []
    for line in lines:
        parts = line.split("\t")
        try:
            if parts[1] != "N/A":
                metrics.append(float(parts[1]))
        except (ValueError, IndexError):
            continue
    if not metrics:
        return None
    return min(metrics) if direction == "lower" else max(metrics)


class WindowsEvaluationJob:
    """Own the entire evaluator tree; no breakaway and kill on parent exit."""

    def __init__(self):
        import ctypes as c
        from ctypes import wintypes as w

        class BasicLimits(c.Structure):
            _fields_ = [("user_time", c.c_longlong), ("job_time", c.c_longlong),
                        ("flags", w.DWORD), ("min_working_set", c.c_size_t),
                        ("max_working_set", c.c_size_t), ("active_limit", w.DWORD),
                        ("affinity", c.c_size_t), ("priority", w.DWORD),
                        ("scheduling", w.DWORD)]

        class ExtendedLimits(c.Structure):
            _fields_ = [("basic", BasicLimits), ("io", c.c_ulonglong * 6),
                        ("process_memory", c.c_size_t), ("job_memory", c.c_size_t),
                        ("peak_process_memory", c.c_size_t), ("peak_job_memory", c.c_size_t)]

        class Accounting(c.Structure):
            _fields_ = [("times", c.c_longlong * 4), ("page_faults", w.DWORD),
                        ("total_processes", w.DWORD), ("active_processes", w.DWORD),
                        ("terminated_processes", w.DWORD)]

        self.ctypes, self.accounting = c, Accounting
        self.api = c.WinDLL("kernel32", use_last_error=True)
        signatures = {
            "CreateJobObjectW": ([c.c_void_p, w.LPCWSTR], w.HANDLE),
            "SetInformationJobObject": ([w.HANDLE, c.c_int, c.c_void_p, w.DWORD], w.BOOL),
            "AssignProcessToJobObject": ([w.HANDLE, w.HANDLE], w.BOOL),
            "TerminateJobObject": ([w.HANDLE, w.UINT], w.BOOL),
            "QueryInformationJobObject": ([w.HANDLE, c.c_int, c.c_void_p, w.DWORD, c.c_void_p], w.BOOL),
            "CloseHandle": ([w.HANDLE], w.BOOL),
        }
        for name, (args, result) in signatures.items():
            function = getattr(self.api, name)
            function.argtypes, function.restype = args, result
        self.handle = self.api.CreateJobObjectW(None, None)
        if not self.handle:
            raise c.WinError(c.get_last_error())
        limits = ExtendedLimits()
        limits.basic.flags = 0x2000  # JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE
        if not self.api.SetInformationJobObject(self.handle, 9, c.byref(limits), c.sizeof(limits)):
            error = c.WinError(c.get_last_error())
            self.api.CloseHandle(self.handle)
            raise error

    def assign(self, process):
        if not self.api.AssignProcessToJobObject(self.handle, int(process._handle)):
            raise self.ctypes.WinError(self.ctypes.get_last_error())

    def finish(self):
        """Terminate and verify zero active owned processes before rollback."""
        c = self.ctypes
        try:
            if not self.api.TerminateJobObject(self.handle, 1):
                raise c.WinError(c.get_last_error())
            deadline = time.monotonic() + 10
            while True:
                info = self.accounting()
                if not self.api.QueryInformationJobObject(self.handle, 1, c.byref(info), c.sizeof(info), None):
                    raise c.WinError(c.get_last_error())
                if info.active_processes == 0:
                    return
                if time.monotonic() >= deadline:
                    raise RuntimeError("Evaluator tree did not terminate; rollback refused")
                time.sleep(0.01)
        finally:
            self.api.CloseHandle(self.handle)


def run_evaluation(project_root, eval_cmd, time_budget_minutes, log_file):
    """Run an authorized shell evaluator, then stop its owned process tree.

    Windows starts a gated launcher: no evaluator command can run until the
    launcher is assigned to our Job Object. Descendants inherit that job.
    POSIX uses a new process group; evaluators must not daemonize/setsid.
    A cleanup error propagates, so the caller cannot proceed to rollback.
    """
    hard_limit = time_budget_minutes * 60 * 2.5
    if not math.isfinite(hard_limit) or hard_limit <= 0:
        raise ValueError("Evaluation time budget must be finite and positive")
    t0 = time.monotonic()
    job = WindowsEvaluationJob() if os.name == "nt" else None
    process = None
    try:
        with open(log_file, "w", encoding="utf-8") as lf:
            if job:
                gate = ("import subprocess,sys; "
                        "token=sys.stdin.buffer.read(1); "
                        "sys.exit(subprocess.call(sys.argv[1],shell=True,stdin=subprocess.DEVNULL) "
                        "if token==b'1' else 125)")
                process = subprocess.Popen([sys.executable, "-B", "-c", gate, eval_cmd],
                    stdin=subprocess.PIPE, stdout=lf, stderr=subprocess.STDOUT,
                    cwd=str(project_root), creationflags=subprocess.CREATE_NO_WINDOW)
                try:
                    job.assign(process)
                except Exception:
                    process.kill()  # Still blocked at the gate; no evaluator spawned.
                    process.wait(timeout=10)
                    raise
                process.stdin.write(b"1")
                process.stdin.close()
            else:
                process = subprocess.Popen(eval_cmd, shell=True, stdin=subprocess.DEVNULL,
                    stdout=lf, stderr=subprocess.STDOUT, cwd=str(project_root), start_new_session=True)
            try:
                code = process.wait(timeout=hard_limit)
            except subprocess.TimeoutExpired:
                code = -1
    finally:
        if job:
            job.finish()
        elif process is not None:
            try:
                os.killpg(process.pid, signal.SIGKILL)
            except ProcessLookupError:
                pass
        if process is not None:
            process.wait(timeout=10)
    return code, time.monotonic() - t0


def extract_metric(log_file, metric_grep):
    """Extract metric value from log file."""
    log_path = Path(log_file)
    if not log_path.exists():
        return None
    for line in reversed(log_path.read_text().splitlines()):
        stripped = line.strip()
        if stripped.startswith(metric_grep.lstrip("^")):
            try:
                value = float(stripped.split(":")[-1].strip())
                return value if math.isfinite(value) else None
            except ValueError:
                continue
    return None


def is_improvement(new_val, old_val, direction):
    """Check if new result is better than old."""
    if old_val is None:
        return True
    if direction == "lower":
        return new_val < old_val
    return new_val > old_val


def log_result(experiment_dir, commit, metric_val, status, description):
    """Append result to results.tsv."""
    tsv = experiment_dir / "results.tsv"
    metric_str = f"{metric_val:.6f}" if metric_val is not None else "N/A"
    description = str(description).replace("\t", " ").replace("\r", " ").replace("\n", " ")
    with open(tsv, "a") as f:
        f.write(f"{commit}\t{metric_str}\t{status}\t{description}\n")


def get_experiment_count(experiment_dir):
    """Count experiments run so far."""
    tsv = experiment_dir / "results.tsv"
    if not tsv.exists():
        return 0
    return max(0, len(tsv.read_text().splitlines()) - 1)


def get_description_from_diff(project_root):
    """Auto-generate a description from git diff --stat HEAD~1."""
    code, diff_stat, _ = run_git(["diff", "--stat", "HEAD~1"], cwd=str(project_root))
    if code == 0 and diff_stat:
        return diff_stat.split("\n")[0][:50]
    return "experiment"


def read_last_lines(filepath, n=5):
    """Read last n lines of a file (replaces tail shell command)."""
    path = Path(filepath)
    if not path.exists():
        return ""
    lines = path.read_text().splitlines()
    return "\n".join(lines[-n:])


def run_single(project_root, experiment_dir, config, exp_num, dry_run=False, description=None):
    """Run one experiment iteration."""
    direction = config.get("metric_direction", "lower")
    metric_grep = config.get("metric_grep", "^metric:")
    eval_cmd = config.get("evaluate_cmd", "python evaluate.py")
    time_budget = int(config.get("time_budget_minutes", 5))
    metric_name = config.get("metric", "metric")
    log_file = str(experiment_dir / "run.log")

    # Modified by Everything Skills: never reset a baseline or an unrelated commit.
    best = get_best_metric(experiment_dir, direction)
    original_commit = get_current_commit(str(project_root))
    rollback_commit = None
    if best is not None:
        kept = [line.split("\t")[0] for line in
                (experiment_dir / "results.tsv").read_text().splitlines()[1:]
                if "\tkeep\t" in line]
        code, last_kept, _ = run_git(["rev-parse", kept[-1]], cwd=str(project_root))
        parent_code, parent, _ = run_git(["rev-parse", "HEAD~1"], cwd=str(project_root))
        _, changed, _ = run_git(["diff", "--name-only", "HEAD~1", "HEAD"], cwd=str(project_root))
        _, dirty, _ = run_git(["status", "--porcelain", "--untracked-files=no"], cwd=str(project_root))
        target = Path(config.get("target", "")).as_posix()
        if code or parent_code or parent != last_kept or changed.splitlines() != [target] or dirty:
            print("  REFUSED: candidate must be one clean target-only commit after the last kept revision")
            return "crash"
        rollback_commit = last_kept

    def rollback():
        if rollback_commit is None:
            print("  Baseline preserved: no candidate rollback is allowed")
            return
        _, dirty, _ = run_git(["status", "--porcelain", "--untracked-files=no"], cwd=str(project_root))
        if dirty or get_current_commit(str(project_root)) != original_commit:
            print("  REFUSED rollback: evaluator changed tracked files or HEAD; inspect manually")
            return
        code, _, error = run_git(["reset", "--hard", rollback_commit], cwd=str(project_root))
        if code:
            raise RuntimeError(f"Rollback failed: {error}")
    ts = datetime.now().strftime("%H:%M:%S")

    print(f"\n[{ts}] Experiment #{exp_num}")
    print(f"  Best {metric_name}: {best}")

    if dry_run:
        print("  [DRY RUN] Would run evaluation and check metric")
        return "dry_run"

    # Auto-generate description if not provided
    if not description:
        description = get_description_from_diff(str(project_root))

    # Run evaluation
    print(f"  Running: {eval_cmd} (budget: {time_budget}m)")
    ret_code, elapsed = run_evaluation(project_root, eval_cmd, time_budget, log_file)

    commit = get_current_commit(str(project_root))

    # Timeout
    if ret_code == -1:
        print(f"  TIMEOUT after {elapsed:.0f}s — discarding")
        rollback()
        log_result(experiment_dir, commit, None, "crash", f"timeout_{elapsed:.0f}s")
        return "crash"

    # Crash
    if ret_code != 0:
        tail = read_last_lines(log_file, 5)
        print(f"  CRASH (exit {ret_code}) after {elapsed:.0f}s")
        print(f"  Last output: {tail[:200]}")
        rollback()
        log_result(experiment_dir, commit, None, "crash", f"exit_{ret_code}")
        return "crash"

    _, dirty_after, _ = run_git(["status", "--porcelain", "--untracked-files=no"], cwd=str(project_root))
    if dirty_after or get_current_commit(str(project_root)) != original_commit:
        print("  REFUSED: evaluator changed tracked files or HEAD; manual recovery required")
        log_result(experiment_dir, commit, None, "crash", "evaluation_mutated_checkout")
        return "crash"

    # Extract metric
    metric_val = extract_metric(log_file, metric_grep)
    if metric_val is None:
        print(f"  Could not parse {metric_name} from run.log")
        rollback()
        log_result(experiment_dir, commit, None, "crash", "metric_parse_failed")
        return "crash"

    delta = ""
    if best is not None:
        diff = metric_val - best
        delta = f" (delta {diff:+.4f})"

    print(f"  {metric_name}: {metric_val:.6f}{delta} in {elapsed:.0f}s")

    # Keep or discard
    if is_improvement(metric_val, best, direction):
        print(f"  KEEP — improvement")
        log_result(experiment_dir, commit, metric_val, "keep", description)
        return "keep"
    else:
        print(f"  DISCARD — no improvement")
        rollback()
        best_str = f"{best:.4f}" if best is not None else "?"
        log_result(experiment_dir, commit, metric_val, "discard",
                   f"no_improvement_{metric_val:.4f}_vs_{best_str}")
        return "discard"


def main():
    parser = argparse.ArgumentParser(description="autoresearch-agent runner")
    parser.add_argument("--experiment", help="Experiment path: domain/name (e.g. engineering/api-speed)")
    parser.add_argument("--single", action="store_true", help="Run one experiment iteration")
    parser.add_argument("--dry-run", action="store_true", help="Show what would happen")
    parser.add_argument("--description", help="Description of the change (auto-generated from git diff if omitted)")
    parser.add_argument("--path", default=".", help="Project root")
    args = parser.parse_args()

    project_root = Path(args.path).resolve()
    root = find_autoresearch_root(project_root)

    if root is None:
        print("No .autoresearch/ found. Run setup_experiment.py first.")
        sys.exit(1)

    if not args.experiment:
        print("Specify --experiment domain/name")
        sys.exit(1)

    if not re.fullmatch(r"[a-z0-9_-]+/[a-z0-9_-]+", args.experiment):
        parser.error("--experiment must be domain/name without traversal")
    experiment_dir = root / args.experiment
    if not experiment_dir.exists():
        print(f"Experiment not found: {experiment_dir}")
        print("Run: python scripts/setup_experiment.py --list")
        sys.exit(1)

    config = load_config(experiment_dir)

    print(f"\n  autoresearch-agent")
    print(f"  Experiment: {args.experiment}")
    print(f"  Target: {config.get('target', '?')}")
    print(f"  Metric: {config.get('metric', '?')} ({config.get('metric_direction', '?')} is better)")
    print(f"  Budget: {config.get('time_budget_minutes', '?')} min/experiment")
    print(f"  Mode: {'dry-run' if args.dry_run else 'single'}")

    exp_num = get_experiment_count(experiment_dir) + 1
    status = run_single(project_root, experiment_dir, config, exp_num, args.dry_run, args.description)
    if status == "crash":
        sys.exit(1)


if __name__ == "__main__":
    main()
