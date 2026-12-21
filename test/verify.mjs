import { readFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let failed = 0;

function check(name, condition) {
  if (condition) process.stdout.write(`  ok   ${name}\n`);
  else {
    failed += 1;
    process.stdout.write(`  FAIL ${name}\n`);
  }
}

function read(rel) {
  return readFileSync(path.join(root, rel), 'utf8');
}

function syntax(rel) {
  const result = spawnSync(process.execPath, ['--check', path.join(root, rel)], { encoding: 'utf8' });
  check(`syntax: ${rel}`, result.status === 0);
  if (result.status !== 0) process.stderr.write(result.stderr || '');
}

const pkg = JSON.parse(read('package.json'));
const naming = JSON.parse(read('dsh-plugin.naming.json'));
const client = read('lib/client.js');
const host = read('lib/index.js');
const source = read('build/client.src.js');
const patch = read('cordis.patch.yml');

check('package name is @local/dsh-ima', pkg.name === '@local/dsh-ima');
check('package is private', pkg.private === true);
check('main points to lib/index.js', pkg.main === 'lib/index.js');
check('bundle patch declared', pkg.dsh?.bundle?.patch === './cordis.patch.yml');
check('web client declared', pkg.dsh?.client?.platform === 'web');
check('naming coordinate matches package', naming.plugin.coordinate === 'local/ima' && naming.plugin.packageName === pkg.name);
check('single plugin name', naming.names.pluginNames.length === 1 && naming.names.pluginNames[0] === 'local-ima');
check('route namespace isolated', naming.names.routes.length === 1 && naming.names.routes[0].path === '/api/local-ima');
check('patch targets local-ima row', patch.includes('id: local-ima') && patch.includes("name: '@local/dsh-ima'"));
check('host plugin name is local-ima', /name:\s*'local-ima'/.test(host));
// dsh-tools 的 defineTool 使用 value-schema DSL：对象必填标在属性上，不接受顶层 required。
check('tool output schema uses dsh-tools DSL', /properties:\s*\{\s*text:\s*\{\s*type:\s*'string',\s*required:\s*true/.test(host) && !host.includes("required: ['text']"));
check('host only registers local route prefix', host.includes("'/api/local-ima'") && !host.includes('/api/ima'));
check('client bundle is loaded by new package id', client.includes("id: '@local/dsh-ima'") || client.includes('id: "@local/dsh-ima"'));
check('client bundle has local panel identity', client.includes('local-ima') && !client.includes('ik-dsh-ima'));
check('client calls only local route prefix', client.includes('/api/local-ima') && !client.includes('/api/ima'));
check('client source has local panel id', source.includes("var PANEL_ID = 'local-ima'"));
check('upstream skill context kept', read('lib/ima-client.js').includes("skill_version=dsh-ima/1.0.0"));
check('viewer bundle exists', existsSync(path.join(root, 'lib/viewer.js')));
check('all icons exist', ['logo.svg', 'logo-64.png', 'logo-256.png', 'logo-512.png', 'logo-1024.png'].every((f) => existsSync(path.join(root, 'assets', f))));
for (const file of ['lib/index.js', 'lib/ima-client.js', 'lib/ima-browser.js', 'lib/user-error.js', 'lib/dsh-icons.js', 'lib/client.js', 'lib/viewer.js', 'build/build.mjs']) syntax(file);

if (failed) {
  process.stdout.write(`\n${failed} check(s) failed\n`);
  process.exit(1);
}
process.stdout.write('\nAll local-ima checks passed\n');
