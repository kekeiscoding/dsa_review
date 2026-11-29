const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
for (const file of fs.readdirSync(dist).filter(name => name.endsWith('.js'))) {
  new vm.Script(fs.readFileSync(path.join(dist, file), 'utf8'), { filename: file });
}
const context = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(dist, 'content.js'), 'utf8') + '\n' + fs.readFileSync(path.join(dist, 'unit3.js'), 'utf8') + '\nthis.course = {units, problems};', context);
assert.deepEqual(Array.from(context.course.units, u => u.id), [3,4,5,6,7,8]);
assert.equal(context.course.problems.length, 18);
for (const unit of context.course.units) {
  assert.equal(context.course.problems.filter(p => p.u === unit.id).length, 3);
}
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  if (/^(?:https?:|data:)/.test(match[1])) continue;
  assert.ok(fs.existsSync(path.join(dist, match[1])), `Missing asset: ${match[1]}`);
}
const config = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
assert.equal(config.outputDirectory, 'dist');
assert.equal(config.framework, null);
assert.ok(fs.existsSync(path.join(root, config.outputDirectory, 'index.html')));
console.log('PASS: JavaScript syntax, all 6 units, 18 exercises, page assets, and Vercel static output.');
