import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, symlinkSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const python = process.env.PYTHON || 'python';
function run(args, cwd) {
  return spawnSync(python, args, { cwd, encoding: 'utf8', env: {
    PATH: process.env.PATH, SystemRoot: process.env.SystemRoot,
    TEMP: cwd, TMP: cwd, PYTHONIOENCODING: 'utf-8', PYTHONUTF8: '1', PYTHONDONTWRITEBYTECODE: '1',
  }});
}
function fixture(fn) {
  const dir = mkdtempSync(join(tmpdir(), 'prose-b-'));
  try { return fn(dir); } finally { rmSync(dir, {recursive: true, force: true}); }
}
test('JSON-LD arrays are analyzed and malformed graph input is reported', () => fixture(dir => {
  const path = join(dir, 'page.html');
  writeFileSync(path, '<script type="application/ld+json">[{"@type":"Organization","name":"A","url":"https://example.com"},{"@type":"Organization","name":"B","url":"https://example.org"}]</script>');
  const script = resolve(root, '05-business/schema-markup-builder/scripts/schema_validator.py');
  let r = run([script, path], dir);
  assert.equal(r.status, 0, r.stderr);
  let summary = JSON.parse(r.stdout.split('── JSON Output ──')[1]);
  assert.equal(summary.schemas_validated, 2);
  writeFileSync(path, '<script type="application/ld+json">{"@graph":42}</script>');
  r = run([script, path], dir);
  assert.equal(r.status, 0, r.stderr);
  summary = JSON.parse(r.stdout.split('── JSON Output ──')[1]);
  assert.equal(summary.results[0].status, 'invalid_structure');
}));
test('all four scaffolds refuse existing destinations and names outside output directory', () => fixture(dir => {
  const script = resolve(root, '02-engineering/fullstack-project-scaffolder/scripts/project_scaffolder.py');
  for (const template of ['nextjs', 'fastapi-react', 'mern', 'django-react']) {
    const r = run([script, template, template, '--output', dir, '--json'], dir);
    assert.equal(r.status, 0, `${template}: ${r.stderr}`);
    assert.equal(JSON.parse(r.stdout).success, true);
    const again = run([script, template, template, '--output', dir, '--json'], dir);
    assert.notEqual(again.status, 0);
  }
  const escape = run([script, 'nextjs', '../escaped', '--output', dir, '--json'], dir);
  assert.notEqual(escape.status, 0);
  assert.equal(existsSync(join(dir, '..', 'escaped')), false);
}));
test('Operator JSON reports preserve FAIL exits and empty CRD inputs fail', () => fixture(dir => {
  const crd = join(dir, 'bad.yaml');
  writeFileSync(crd, 'apiVersion: apiextensions.k8s.io/v1\nkind: CustomResourceDefinition\nmetadata:\n  name: bad.example.com\n');
  const crdScript = resolve(root, '05-business/operator-audit-review/scripts/crd_validator.py');
  let r = run([crdScript, '--crd', crd, '--format', 'json'], dir);
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.ok(JSON.parse(r.stdout)[0].findings.some(x => x[0] === 'FAIL'));
  writeFileSync(crd, 'kind: ConfigMap\n');
  r = run([crdScript, '--crd', crd], dir);
  assert.notEqual(r.status, 0);
  const go = join(dir, 'controller.go');
  writeFileSync(go, 'func (r *R) Reconcile(ctx context.Context, req ctrl.Request) (ctrl.Result, error) {\n time.Sleep(time.Second)\n return ctrl.Result{}, nil\n}\n');
  r = run([resolve(root, '05-business/operator-audit-review/scripts/reconcile_lint.py'), '--controller', go, '--format', 'json'], dir);
  assert.equal(r.status, 1, r.stdout + r.stderr);
}));
test('locale input errors fail and flat locale files compare languages', () => fixture(dir => {
  const script = resolve(root, '02-engineering/i18n-localization-patterns/scripts/i18n_checker.py');
  const make = run(['-c', 'from pathlib import Path; import sys; p=Path(sys.argv[1])/"messages"; p.mkdir(); (p/"en.json").write_text(\'{"hello":"Hello","bye":"Bye"}\'); (p/"fr.json").write_text(\'{"hello":"Bonjour"}\')', dir], dir);
  assert.equal(make.status, 0, make.stderr);
  let r = run([script, dir], dir);
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stdout, /Missing 1 keys/);
  writeFileSync(join(dir, 'messages', 'fr.json'), '{broken');
  r = run([script, dir], dir);
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.match(r.stdout, /Invalid locale/);
}));
test('VideoDB local writer rejects hardlinks before truncation without SDK credentials', () => fixture(dir => {
  const script = resolve(root, '06-creative/videodb-perception-editing/scripts/ws_listener.py');
  // Extract only the real filesystem functions, so the cloud listener never connects.
  const code = `import ast, pathlib, sys, os, stat
p=pathlib.Path(sys.argv[1]); d=pathlib.Path(sys.argv[2]); ns={'os':os,'stat':stat,'Path':pathlib.Path,'OUTPUT_DIR':d,'FILE_MODE':0o600,'DIR_MODE':0o700}
t=ast.parse(p.read_text(encoding='utf-8')); funcs=[n for n in t.body if isinstance(n,ast.FunctionDef) and n.name in ('ensure_output_dir','secure_open','secure_write_text','secure_append_text')]
exec(compile(ast.Module(body=funcs,type_ignores=[]),str(p),'exec'),ns)
original=d/'original'; original.write_text('preserve'); link=d/'linked'; os.link(original,link)
try: ns['secure_write_text'](link,'replace')
except OSError: pass
else: raise AssertionError('hardlink accepted')
assert original.read_text()=='preserve', 'hardlink target was truncated'
plain=d/'plain'; ns['secure_write_text'](plain,'one'); ns['secure_append_text'](plain,'two'); assert plain.read_text()=='onetwo'
`;
  const r = run(['-c', code, script, dir], dir);
  assert.equal(r.status, 0, r.stderr);
}));
test('deal margin keeps unit cost fixed when discounting the selling price', () => fixture(dir => {
  const script = resolve(root, '05-business/deal-desk-reviewer/scripts/deal_scorer.py');
  const code = `import importlib.util,sys
s=importlib.util.spec_from_file_location('deal',sys.argv[1]); m=importlib.util.module_from_spec(s);sys.modules[s.name]=m;s.loader.exec_module(m)
r=m.score_margin({'gross_margin_pct':80,'discount_pct':30},m.PROFILES['saas'])
assert '71.4%' in r.rationale, r.rationale
assert r.score==88.1, r.score
try: m.score_margin({'gross_margin_pct':80,'discount_pct':100},m.PROFILES['saas'])
except ValueError: pass
else: raise AssertionError('zero selling price accepted')
`;
  const r = run(['-c', code, script], dir);
  assert.equal(r.status, 0, r.stderr);
}));
test('security audit reports directory links without reading content outside the skill', () => fixture(dir => {
  const inside = join(dir, 'skill'); const outside = join(dir, 'outside');
  mkdirSync(inside); mkdirSync(outside);
  writeFileSync(join(inside, 'SKILL.md'), 'Read a local document.');
  writeFileSync(join(outside, 'probe.py'), 'eval("OUTSIDE_SENTINEL")');
  symlinkSync(outside, join(inside, 'linked'), process.platform === 'win32' ? 'junction' : 'dir');
  const r = run([resolve(root, '08-security/agent-skill-security-scanner/scripts/skill_security_auditor.py'), inside, '--json'], dir);
  assert.equal(r.status, 1, r.stdout + r.stderr);
  assert.doesNotMatch(r.stdout, /OUTSIDE_SENTINEL/);
  assert.ok(JSON.parse(r.stdout).findings.some(f => f.category === 'FS-SYMLINK'));
}));
test('scaffolds select framework-specific dependencies, configuration and source entrypoints', () => fixture(dir => {
  const script = resolve(root, '02-engineering/fullstack-project-scaffolder/scripts/project_scaffolder.py');
  for (const template of ['nextjs', 'fastapi-react', 'mern', 'django-react']) {
    const r = run([script, template, template, '--output', dir, '--json'], dir);
    assert.equal(r.status, 0, r.stderr);
    const base = join(dir, template);
    const text = p => readFileSync(join(base, p), 'utf8');
    if (template === 'nextjs') {
      assert.match(text('src/types/index.ts'), /export interface User/);
      assert.doesNotMatch(text('src/types/index.ts'), /express/);
      assert.ok(JSON.parse(text('package.json')).dependencies.next);
    } else {
      const frontend = template === 'mern' ? 'client' : 'frontend';
      const pkg = JSON.parse(text(`${frontend}/package.json`));
      assert.equal(pkg.scripts.dev, 'vite');
      assert.ok(pkg.devDependencies.vite);
      assert.match(text(`${frontend}/index.html`), /src\/main.tsx/);
      assert.ok(existsSync(join(base, frontend, 'src/index.css')));
      if (template === 'mern') {
        const backend = JSON.parse(text('server/package.json'));
        assert.ok(backend.dependencies.express && backend.dependencies.mongoose);
        assert.match(text('docker-compose.yml'), /mongo:/);
        assert.match(text('server/src/index.ts'), /express/);
        assert.match(text('server/src/routes/index.ts'), /usersRouter/);
      } else {
        const required = template === 'django-react' ? /django/i : /fastapi/i;
        assert.match(text('backend/requirements.txt'), required);
        assert.match(text('backend/Dockerfile'), /FROM python:/);
        if (template === 'django-react') {
          assert.doesNotMatch(text('backend/requirements.txt'), /fastapi/i);
          assert.match(text('backend/config/settings.py'), /AUTH_USER_MODEL/);
        }
      }
    }
  }
  const quoted = run([script, 'nextjs', 'quoted"name', '--output', dir, '--json'], dir);
  assert.notEqual(quoted.status, 0);
  assert.equal(existsSync(join(dir, 'quoted"name')), false);
}));
test('locale comparisons keep separate application roots instead of overwriting them', () => fixture(dir => {
  for (const app of ['a','z']) for (const lang of ['en','fr']) {
    const folder=join(dir,app,'locales',lang); mkdirSync(folder,{recursive:true});
    writeFileSync(join(folder,'common.json'), JSON.stringify(app==='a' && lang==='en' ? {hello:'Hello',missing:'Missing'} : {hello:'Hello'}));
  }
  const r=run([resolve(root,'02-engineering/i18n-localization-patterns/scripts/i18n_checker.py'),dir],dir);
  assert.equal(r.status,1,r.stdout+r.stderr); assert.match(r.stdout,/Missing 1 keys/);
}));
test('malformed JSON-LD types and nested values still produce structured diagnostics', () => fixture(dir => {
  for (const input of [{ '@type':{name:'Organization'} },{'@type':[{}]}, {'@type':'FAQPage',mainEntity:[null]}, {'@type':'FAQPage',mainEntity:[{acceptedAnswer:null}]}, {'@type':'BreadcrumbList',itemListElement:[{position:1},{}]}, {'@type':'Article',image:{url:42}}]) {
    const file=join(dir,'page.html'); writeFileSync(file,`<script type="application/ld+json">${JSON.stringify(input)}</script>`);
    const r=run([resolve(root,'05-business/schema-markup-builder/scripts/schema_validator.py'),file],dir);
    assert.equal(r.status,0,r.stderr);
    const report=JSON.parse(r.stdout.split('── JSON Output ──')[1]);
    assert.equal(report.results[0].status,'invalid_structure');
  }
}));
test('VideoDB rejects directory reparse points and does not erase another listener PID', () => fixture(dir => {
  const output=join(dir,'events'); const outside=join(dir,'outside'); mkdirSync(outside);
  symlinkSync(outside,output,process.platform==='win32'?'junction':'dir');
  const code=`import ast,pathlib,os,stat,sys
p=pathlib.Path(sys.argv[1]); d=pathlib.Path(sys.argv[2]); ns={'os':os,'stat':stat,'Path':pathlib.Path,'OUTPUT_DIR':d,'FILE_MODE':0o600,'DIR_MODE':0o700}
t=ast.parse(p.read_text(encoding='utf-8')); names={'ensure_output_dir','secure_open','secure_write_text','secure_append_text','write_pid','cleanup_pid'}
exec(compile(ast.Module(body=[n for n in t.body if isinstance(n,ast.FunctionDef) and n.name in names],type_ignores=[]),str(p),'exec'),ns)
try:ns['secure_write_text'](d/'test','escape')
except OSError:pass
else:raise AssertionError('directory link accepted')
assert not (pathlib.Path(sys.argv[3])/'test').exists()
real=d.parent/'real';real.mkdir();ns['OUTPUT_DIR']=real;ns['PID_FILE']=real/'pid';ns['write_pid']();ns['PID_FILE'].write_text(str(os.getpid()+1));ns['cleanup_pid']();assert ns['PID_FILE'].exists(),'replacement PID deleted'
`;
  const r=run(['-c',code,resolve(root,'06-creative/videodb-perception-editing/scripts/ws_listener.py'),output,outside],dir);
  assert.equal(r.status,0,r.stderr);
}));
