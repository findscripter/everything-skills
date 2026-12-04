#!/usr/bin/env python3
"""
Start one or more servers, wait for them to be ready, run a command, then clean up.

Usage:
    # Single server
    python scripts/with_server.py --server "npm run dev" --port 5173 -- python automation.py
    python scripts/with_server.py --server "npm start" --port 3000 -- python test.py

    # Multiple servers
    python scripts/with_server.py \
      --server "cd backend && python server.py" --port 3000 \
      --server "cd frontend && npm run dev" --port 5173 \
      -- python test.py
"""

import subprocess
import socket
import time
import sys
import argparse
import os
import signal


class WindowsJob:
    """Keep the worker and every descendant in a kill-on-close Windows job."""

    def __init__(self):
        import ctypes
        from ctypes import wintypes

        class BasicLimits(ctypes.Structure):
            _fields_ = [
                ('process_time', ctypes.c_int64), ('job_time', ctypes.c_int64),
                ('flags', wintypes.DWORD), ('min_working_set', ctypes.c_size_t),
                ('max_working_set', ctypes.c_size_t), ('active_processes', wintypes.DWORD),
                ('affinity', ctypes.c_size_t), ('priority', wintypes.DWORD),
                ('scheduling', wintypes.DWORD),
            ]

        class IoCounters(ctypes.Structure):
            _fields_ = [(name, ctypes.c_uint64) for name in (
                'reads', 'writes', 'other', 'read_bytes', 'write_bytes', 'other_bytes')]

        class ExtendedLimits(ctypes.Structure):
            _fields_ = [('basic', BasicLimits), ('io', IoCounters)] + [
                (name, ctypes.c_size_t) for name in (
                    'process_memory', 'job_memory', 'peak_process_memory', 'peak_job_memory')]

        self.ctypes = ctypes
        self.kernel = ctypes.WinDLL('kernel32', use_last_error=True)
        self.kernel.CreateJobObjectW.argtypes = [ctypes.c_void_p, wintypes.LPCWSTR]
        self.kernel.CreateJobObjectW.restype = wintypes.HANDLE
        self.kernel.SetInformationJobObject.argtypes = [wintypes.HANDLE, ctypes.c_int, ctypes.c_void_p, wintypes.DWORD]
        self.kernel.SetInformationJobObject.restype = wintypes.BOOL
        self.kernel.AssignProcessToJobObject.argtypes = [wintypes.HANDLE, wintypes.HANDLE]
        self.kernel.AssignProcessToJobObject.restype = wintypes.BOOL
        self.kernel.OpenProcess.argtypes = [wintypes.DWORD, wintypes.BOOL, wintypes.DWORD]
        self.kernel.OpenProcess.restype = wintypes.HANDLE
        self.kernel.CloseHandle.argtypes = [wintypes.HANDLE]
        self.kernel.CloseHandle.restype = wintypes.BOOL
        self.handle = self.kernel.CreateJobObjectW(None, None)
        if not self.handle:
            raise ctypes.WinError(ctypes.get_last_error())
        limits = ExtendedLimits()
        limits.basic.flags = 0x2000  # JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE
        if not self.kernel.SetInformationJobObject(self.handle, 9, ctypes.byref(limits), ctypes.sizeof(limits)):
            error = ctypes.WinError(ctypes.get_last_error())
            self.close()
            raise error

    def assign(self, pid):
        handle = self.kernel.OpenProcess(0x0101, False, pid)  # SET_QUOTA | TERMINATE
        if not handle:
            raise self.ctypes.WinError(self.ctypes.get_last_error())
        try:
            if not self.kernel.AssignProcessToJobObject(self.handle, handle):
                raise self.ctypes.WinError(self.ctypes.get_last_error())
        finally:
            self.kernel.CloseHandle(handle)

    def close(self):
        if self.handle:
            self.kernel.CloseHandle(self.handle)
            self.handle = None


def port_is_open(port):
    try:
        with socket.create_connection(('localhost', port), timeout=0.2):
            return True
    except OSError:
        return False

def require_ready_services(services):
    """Earlier servers must remain live while subsequent servers start."""
    for port, process in services:
        if process.poll() is not None:
            raise RuntimeError(f'Server on port {port} exited after readiness (exit {process.returncode})')
        if not port_is_open(port):
            raise RuntimeError(f'Server on port {port} stopped accepting connections')


def is_server_ready(port, process, timeout=30, ready_services=()):
    """Wait for server to be ready by polling the port."""
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        require_ready_services(ready_services)
        if process.poll() is not None:
            raise RuntimeError(f'Server exited before readiness (exit {process.returncode})')
        if port_is_open(port) and process.poll() is None:
            return True
        time.sleep(0.1)
    return False


def main():
    parser = argparse.ArgumentParser(description='Run command with one or more servers')
    parser.add_argument('--server', action='append', dest='servers', required=True, help='Server command (can be repeated)')
    parser.add_argument('--port', action='append', dest='ports', type=int, required=True, help='Port for each server (must match --server count)')
    parser.add_argument('--timeout', type=int, default=30, help='Timeout in seconds per server (default: 30)')
    parser.add_argument('command', nargs=argparse.REMAINDER, help='Command to run after server(s) ready')

    args = parser.parse_args()

    # Remove the '--' separator if present
    if args.command and args.command[0] == '--':
        args.command = args.command[1:]

    if not args.command:
        print("Error: No command specified to run")
        sys.exit(1)

    # Parse server configurations
    if len(args.servers) != len(args.ports):
        print("Error: Number of --server and --port arguments must match")
        sys.exit(1)

    if args.timeout <= 0 or any(not 1 <= port <= 65535 for port in args.ports):
        parser.error('timeout must be positive and ports must be between 1 and 65535')
    if len(set(args.ports)) != len(args.ports):
        parser.error('ports must be unique')

    servers = []
    for cmd, port in zip(args.servers, args.ports):
        servers.append({'cmd': cmd, 'port': port})

    server_processes = []
    ready_services = []

    try:
        # Start all servers
        for i, server in enumerate(servers):
            if port_is_open(server['port']):
                raise RuntimeError(f"Port {server['port']} is already occupied; no server started on it")
            print(f"Starting server {i+1}/{len(servers)}: {server['cmd']}")

            job = WindowsJob() if os.name == 'nt' else None
            try:
                if job:
                    # The worker cannot spawn the shell until it belongs to our job.
                    process = subprocess.Popen(
                        [sys.executable, '-I', '-B', os.path.abspath(__file__), '--_server_worker', server['cmd']],
                        stdin=subprocess.PIPE, creationflags=subprocess.CREATE_NEW_PROCESS_GROUP,
                    )
                else:
                    process = subprocess.Popen(server['cmd'], shell=True, start_new_session=True)
            except BaseException:
                if job:
                    job.close()
                raise
            server_processes.append((process, job))
            if job:
                try:
                    job.assign(process.pid)
                    process.stdin.write(b'1')
                    process.stdin.flush()
                finally:
                    process.stdin.close()

            # Wait for this server to be ready
            print(f"Waiting for server on port {server['port']}...")
            if not is_server_ready(server['port'], process, timeout=args.timeout, ready_services=ready_services):
                raise RuntimeError(f"Server failed to start on port {server['port']} within {args.timeout}s")

            ready_services.append((server['port'], process))
            print(f"Server ready on port {server['port']}")

        require_ready_services(ready_services)
        print(f"\nAll {len(servers)} server(s) ready")

        # Run the command
        print(f"Running: {' '.join(args.command)}\n")
        result = subprocess.run(args.command)
        return result.returncode

    except (OSError, RuntimeError) as exc:
        print(f'Error: {exc}', file=sys.stderr)
        return 1

    finally:
        # Clean up all servers
        print(f"\nStopping {len(server_processes)} server(s)...")
        for i, (process, job) in enumerate(server_processes):
            if job:
                job.close()
            else:
                try:
                    os.killpg(process.pid, signal.SIGTERM)
                except ProcessLookupError:
                    pass
            try:
                process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                process.kill()
                process.wait()
            finally:
                if not job:
                    # A shell can exit while one of its descendants ignores SIGTERM.
                    try:
                        os.killpg(process.pid, signal.SIGKILL)
                    except ProcessLookupError:
                        pass
            print(f"Server {i+1} stopped")
        print("All servers stopped")


if __name__ == '__main__':
    if len(sys.argv) == 3 and sys.argv[1] == '--_server_worker':
        if sys.stdin.buffer.read(1) != b'1':
            raise SystemExit(1)
        raise SystemExit(subprocess.call(sys.argv[2], shell=True))
    raise SystemExit(main())
