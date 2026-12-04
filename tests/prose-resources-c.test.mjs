import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import test from 'node:test';

const root = resolve(import.meta.dirname, '..');
const scripts = join(root, '04-ai/rag-clarity-gate/scripts');
const env = Object.fromEntries(['PATH', 'Path', 'SystemRoot', 'TEMP', 'TMP'].filter(k => process.env[k]).map(k => [k, process.env[k]]));
function run(name, args) {
  return spawnSync(process.env.PYTHON || 'python', ['-I', join(scripts, name), ...args], { encoding: 'utf8', env, timeout: 10000 });
}
function cleanupTemporaryDirectory(dir) {
  assert.equal(resolve(dir, '..'), resolve(tmpdir()), 'cleanup must remain inside the temporary root');
  rmSync(dir, { recursive: true, force: true });
}
const body = '---\nclarity-gate-version: 2.1\n---\ncafé\n\n<!-- CLARITY_GATE_END -->\nClarity Gate: CLEAR | PENDING\n';

test('claim IDs use unambiguous NFC JSON input and reject empty claims', () => {
  const expected = 'claim-' + createHash('sha256').update(JSON.stringify(['café', 'section/1'])).digest('hex').slice(0, 12);
  assert.equal(run('claim_id.py', ['cafe\u0301', 'section/1']).stdout.trim(), expected);
  assert.notEqual(run('claim_id.py', ['ab', 'c']).stdout, run('claim_id.py', ['a', 'bc']).stdout);
  assert.equal(run('claim_id.py', ['', 'section/1']).status, 2);
  assert.equal(run('claim_id.py', ['--test']).status, 0);
});

test('CGD canonicalization, verification, tampering and boundaries use real CLI files', () => {
  const dir = mkdtempSync(join(tmpdir(), 'prose-c-'));
  const file = join(dir, 'input.cgd.md');
  try {
    writeFileSync(file, body);
    const first = run('document_hash.py', [file]);
    assert.equal(first.status, 0, first.stderr);
    const expected = createHash('sha256').update(body).digest('hex');
    assert.equal(first.stdout.trim(), expected);
    const variant = '\ufeff' + body.replace('café', 'cafe\u0301  ').replace('\n\n', '\n\n\n\n').replaceAll('\n', '\r\n');
    writeFileSync(file, variant);
    assert.equal(run('document_hash.py', [file]).stdout.trim(), expected);
    const signed = body.replace('---\n', `---\ndocument-sha256: ${expected}\n`);
    writeFileSync(file, signed);
    assert.equal(run('document_hash.py', ['--verify', file]).status, 0);
    assert.equal(readFileSync(file, 'utf8'), signed, 'read-only verification must not rewrite input');
    writeFileSync(file, signed.replace('café', 'different claim'));
    assert.equal(run('document_hash.py', ['--verify', file]).status, 1);
    for (const invalid of [body + 'unreviewed appendix', body.replace('<!-- CLARITY_GATE_END -->', ''), body.replace('---\n', 'missing\n'), signed.replace('clarity-gate-version:', `document-sha256: ${expected}\nclarity-gate-version:`)]) {
      writeFileSync(file, invalid);
      assert.equal(run('document_hash.py', [file]).status, 2);
    }
    writeFileSync(file, body);
    assert.equal(run('document_hash.py', ['--verify', file]).status, 2);
    writeFileSync(file, Buffer.from([0xff, 0xfe, 0x00]));
    assert.equal(run('document_hash.py', [file]).status, 2);
  } finally {
    cleanupTemporaryDirectory(dir);
  }
});

test('partner planning CLIs reject invalid tier/motion and contribution with nonzero exit', () => {
  const dir = mkdtempSync(join(tmpdir(), 'prose-c-partner-'));
  const cases = [
    ['joint_gtm_planner.py', { partner_tier: 'REFERRAL', sales_motion: 'channel_led', joint_value_proposition: 'Fixture', target_segments: ['fixture'] }],
    ['revshare_modeler.py', { partner_tier: 'REFERRAL', partner_contribution: 'delivered', deal_avg_size_usd: 1000 }],
  ];
  try {
    for (const [script, payload] of cases) {
      const file = join(dir, script + '.json');
      writeFileSync(file, JSON.stringify(payload));
      const entry = join(root, '05-business/partnerships-strategy-architect/scripts', script);
      const bad = spawnSync(process.env.PYTHON || 'python', ['-I', entry, '--input', file, '--output', 'json'], { encoding: 'utf8', env, timeout: 10000 });
      assert.ok(JSON.parse(bad.stdout).validation_errors.length > 0);
      assert.equal(bad.status, 1, `${script} must stop downstream processing on validation errors`);
      const good = spawnSync(process.env.PYTHON || 'python', ['-I', entry, '--sample', '--output', 'json'], { encoding: 'utf8', env, timeout: 10000 });
      assert.equal(good.status, 0, good.stderr);
      assert.deepEqual(JSON.parse(good.stdout).validation_errors, []);
    }
  } finally {
    cleanupTemporaryDirectory(dir);
  }
});

test('market CLI uses its selected source for freshness and handles empty/invalid CSV', t => {
  const python = process.env.PYTHON || 'python';
  const installed = spawnSync(python, ['-I', '-c', 'import requests'], { encoding: 'utf8', env });
  if (installed.status !== 0) {
    t.skip('requires the documented requests runtime dependency; run with PYTHON pointing to an isolated environment');
    return;
  }
  const code = String.raw`
import csv, io, json, pathlib, sys, tempfile, threading
from datetime import datetime, timedelta
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse
sys.path.insert(0, sys.argv[1])
import requests
import csv_client
import market_breadth_analyzer as app
buffer = io.StringIO()
writer = csv.writer(buffer)
columns = list(csv_client.DETAIL_COLUMNS)
writer.writerow(columns)
for i in range(80):
    writer.writerow([(datetime.now() - timedelta(days=79-i)).strftime('%Y-%m-%d'), 4000+i, .5+i/1000, .5, .5+i/1000, 1, False, i==0, i==40, False])
payloads = {'/detail.csv': buffer.getvalue(), '/summary.csv': 'Metric,Value\nAverage Peaks (200MA),0.8\n', '/empty.csv': ','.join(columns)+'\n', '/invalid.csv': 'wrong,columns\n1,2\n'}
seen = []
class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args): pass
    def do_GET(self):
        self.send_response(200)
        self.send_header('Content-Type', 'text/csv; charset=utf-8')
        self.end_headers()
        self.wfile.write(payloads[self.path].encode())
    def do_HEAD(self):
        self.send_response(200)
        self.send_header('Last-Modified', 'Fri, 04 Dec 2026 00:00:00 GMT')
        self.end_headers()
server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
thread = threading.Thread(target=server.serve_forever, daemon=True)
thread.start()
base = 'http://127.0.0.1:' + str(server.server_port)
original = requests.Session.request
def guarded(self, method, url, *args, **kwargs):
    seen.append((method.upper(), url))
    if urlparse(url).hostname != '127.0.0.1':
        raise RuntimeError('test blocks all non-loopback network calls')
    self.trust_env = False
    return original(self, method, url, *args, **kwargs)
requests.Session.request = guarded
errors = []
try:
    for path in ['/empty.csv', '/invalid.csv']:
        try:
            if csv_client.fetch_detail_csv(base+path) != []: errors.append(path+' should yield no valid rows')
        except Exception as exc:
            errors.append(path+' raised '+type(exc).__name__)
        with tempfile.TemporaryDirectory(prefix='prose-c-empty-') as output:
            sys.argv = ['market_breadth_analyzer.py', '--detail-url', base+path, '--summary-url', base+'/summary.csv', '--output-dir', output]
            try:
                app.main()
                errors.append(path+' should stop the main workflow')
            except SystemExit as exc:
                if exc.code != 1: errors.append(path+' must exit 1')
            except Exception as exc:
                errors.append(path+' main raised '+type(exc).__name__)
            if list(pathlib.Path(output).iterdir()): errors.append(path+' must not emit reports')
    seen.clear()
    with tempfile.TemporaryDirectory(prefix='prose-c-market-') as output:
        sys.argv = ['market_breadth_analyzer.py', '--detail-url', base+'/detail.csv', '--summary-url', base+'/summary.csv', '--output-dir', output]
        app.main()
        reports = list(pathlib.Path(output).glob('market_breadth_20*.json'))
        assert len(reports) == 1
        data = json.loads(reports[0].read_text())
        assert data['metadata']['total_rows'] == 80
        assert 0 <= data['composite']['composite_score'] <= 100
        assert list(pathlib.Path(output).glob('*.md'))
        assert pathlib.Path(output, 'market_breadth_history.json').exists()
        if ('HEAD', base+'/detail.csv') not in seen: errors.append('freshness HEAD ignored selected detail source')
        if any(urlparse(url).hostname != '127.0.0.1' for _, url in seen): errors.append('attempted external network call')
    assert not errors, '; '.join(errors)
finally:
    requests.Session.request = original
    server.shutdown()
    server.server_close()
    thread.join()
`;
  const result = spawnSync(python, ['-I', '-B', '-X', 'utf8', '-c', code, join(root, '09-verticals/market-breadth-analyzer/scripts')], { encoding: 'utf8', env, timeout: 20000 });
  assert.equal(result.status, 0, result.stderr + result.stdout);
});

test('server wrapper drains large output, rejects occupied ports and cleans its process tree', () => {
  const code = String.raw`
import ctypes, os, pathlib, shlex, signal, socket, subprocess, sys, tempfile, time
entry = sys.argv[1]
def command(args): return subprocess.list2cmdline(args) if os.name == 'nt' else shlex.join(args)
def free_port():
    with socket.socket() as s:
        s.bind(('127.0.0.1', 0))
        return s.getsockname()[1]
def listening(port):
    try:
        with socket.create_connection(('127.0.0.1', port), timeout=.15): return True
    except OSError: return False
def alive(pid):
    if os.name == 'nt':
        k = ctypes.WinDLL('kernel32', use_last_error=True)
        k.OpenProcess.restype = ctypes.c_void_p
        k.CloseHandle.argtypes = [ctypes.c_void_p]
        k.GetExitCodeProcess.argtypes = [ctypes.c_void_p, ctypes.POINTER(ctypes.c_ulong)]
        handle = k.OpenProcess(0x1000, False, pid)
        if not handle: return False
        status = ctypes.c_ulong()
        try: return bool(k.GetExitCodeProcess(handle, ctypes.byref(status))) and status.value == 259
        finally: k.CloseHandle(handle)
    try:
        state = pathlib.Path('/proc', str(pid), 'stat')
        if state.exists() and state.read_text().split()[2] == 'Z': return False
        os.kill(pid, 0)
        return True
    except ProcessLookupError: return False
def stop_owned(pid):
    if not alive(pid): return
    if os.name == 'nt':
        k = ctypes.WinDLL('kernel32', use_last_error=True)
        k.OpenProcess.restype = ctypes.c_void_p
        k.TerminateProcess.argtypes = [ctypes.c_void_p, ctypes.c_uint]
        k.CloseHandle.argtypes = [ctypes.c_void_p]
        handle = k.OpenProcess(1, False, pid)
        if handle:
            try: k.TerminateProcess(handle, 1)
            finally: k.CloseHandle(handle)
    else: os.kill(pid, signal.SIGKILL)
server_source = '''import os,pathlib,socket,subprocess,sys,time
pidfile,port,childport,noise=sys.argv[1:]
pathlib.Path(pidfile).write_text(str(os.getpid()))
if childport != '0':
    subprocess.Popen([sys.executable, '-I', '-B', __file__, pidfile+'.child', childport, '0', '0'])
    deadline=time.monotonic()+1
    while not pathlib.Path(pidfile+'.child').exists() and time.monotonic()<deadline: time.sleep(.01)
if noise == '1':
    sys.stdout.write('x'*262144);sys.stdout.flush()
with socket.socket() as s:
    s.bind(('127.0.0.1',int(port)));s.listen();s.settimeout(.1)
    end=time.monotonic()+8
    while time.monotonic()<end:
        try:
            c,_=s.accept();c.close()
        except TimeoutError: pass
'''
errors = []
with tempfile.TemporaryDirectory(prefix='prose-c-process-') as tmp:
    folder = pathlib.Path(tmp)
    script = folder/'server.py';script.write_text(server_source)
    pids = []
    try:
        for noisy in ['0', '1']:
            port, childport = free_port(), free_port()
            while childport == port: childport = free_port()
            pidfile = folder/('parent-'+noisy+'.pid')
            marker = folder/('test-'+noisy)
            cmd = command([sys.executable, '-I', '-B', str(script), str(pidfile), str(port), str(childport), noisy])
            result = subprocess.run([sys.executable, '-I', '-B', entry, '--server', cmd, '--port', str(port), '--timeout', '2', '--', sys.executable, '-c', 'from pathlib import Path; Path('+repr(str(marker))+').write_text("ran")'], capture_output=True, timeout=12)
            owned = [int(p.read_text()) for p in [pidfile, pathlib.Path(str(pidfile)+'.child')] if p.exists()]
            pids.extend(owned)
            if len(owned) != 2: errors.append('fixture did not record both process IDs')
            if result.returncode != 0 or not marker.exists(): errors.append('large-output server failed' if noisy=='1' else 'normal server failed')
            end=time.monotonic()+1
            while any(alive(pid) for pid in owned) and time.monotonic()<end: time.sleep(.05)
            if any(alive(pid) for pid in owned) or listening(port) or listening(childport): errors.append('server process tree survived cleanup')
            for pid in owned: stop_owned(pid)
        with socket.socket() as held:
            held.bind(('127.0.0.1',0));held.listen();port=held.getsockname()[1]
            marker=folder/'occupied-ran'
            result=subprocess.run([sys.executable,'-I','-B',entry,'--server',command([sys.executable,'-c','pass']),'--port',str(port),'--timeout','1','--',sys.executable,'-c','from pathlib import Path; Path('+repr(str(marker))+').write_text("bad")'],capture_output=True,timeout=5)
            if result.returncode==0 or marker.exists(): errors.append('occupied port was reported as launched server readiness')
        marker=folder/'early-ran'
        result=subprocess.run([sys.executable,'-I','-B',entry,'--server',command([sys.executable,'-c','raise SystemExit(7)']),'--port',str(free_port()),'--timeout','2','--',sys.executable,'-c','from pathlib import Path; Path('+repr(str(marker))+').write_text("bad")'],capture_output=True,timeout=5)
        if result.returncode==0 or marker.exists(): errors.append('early-exit child ran the test command')
    finally:
        for pid in pids: stop_owned(pid)
        end=time.monotonic()+2
        while any(alive(pid) for pid in pids) and time.monotonic()<end: time.sleep(.05)
        assert not any(alive(pid) for pid in pids), 'owned fixture processes remain'
assert not errors, '; '.join(errors)
`;
  const result = spawnSync(process.env.PYTHON || 'python', ['-I', '-B', '-c', code, join(root, '02-engineering/webapp-testing/scripts/with_server.py')], { encoding: 'utf8', env, timeout: 35000 });
  assert.equal(result.status, 0, result.stderr + result.stdout);
});

test('multi-server readiness rejects an earlier service that exits while a later service starts', () => {
  const code = String.raw`
import json, os, pathlib, shlex, socket, subprocess, sys, tempfile
def free_port():
    with socket.socket() as s:
        s.bind(('127.0.0.1', 0))
        return s.getsockname()[1]
def listening(port):
    try:
        with socket.create_connection(('127.0.0.1', port), timeout=.2): return True
    except OSError: return False
def command(args): return subprocess.list2cmdline(args) if os.name == 'nt' else shlex.join(args)
with tempfile.TemporaryDirectory(prefix='prose-c-multiple-') as tmp:
    folder=pathlib.Path(tmp)
    server=folder/'bounded.py'
    server.write_text('''import socket,sys,time
port,delay,lifetime=int(sys.argv[1]),float(sys.argv[2]),float(sys.argv[3])
time.sleep(delay)
with socket.socket() as s:
    s.bind(('127.0.0.1',port));s.listen();s.settimeout(.05)
    end=time.monotonic()+lifetime
    while time.monotonic()<end:
        try: c,_=s.accept();c.close()
        except TimeoutError: pass
''')
    first,second=free_port(),free_port()
    while first==second: second=free_port()
    marker=folder/'test-ran'
    args=[sys.executable,'-I','-B',sys.argv[1],
        '--server',command([sys.executable,'-I','-B',str(server),str(first),'0','.6']),'--port',str(first),
        '--server',command([sys.executable,'-I','-B',str(server),str(second),'1.3','2']),'--port',str(second),
        '--timeout','3','--',sys.executable,'-I','-B','-c','from pathlib import Path; Path('+repr(str(marker))+').write_text("bad")']
    result=subprocess.run(args,capture_output=True,text=True,timeout=10)
    assert not listening(first) and not listening(second), 'fixture ports remain active'
    assert result.returncode==1 and not marker.exists(), 'earlier service exit must prevent test command: '+result.stdout+result.stderr
    assert 'All 2 server(s) ready' not in result.stdout
`;
  const result = spawnSync(process.env.PYTHON || 'python', ['-I', '-B', '-c', code, join(root, '02-engineering/webapp-testing/scripts/with_server.py')], { encoding: 'utf8', env, timeout: 15000 });
  assert.equal(result.status, 0, result.stderr + result.stdout);
});
