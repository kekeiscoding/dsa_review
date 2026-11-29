const fs = require('node:fs');
const vm = require('node:vm');
const os = require('node:os');
const path = require('node:path');
const cp = require('node:child_process');
const context = {};
vm.createContext(context);
vm.runInContext(fs.readFileSync('dist/content.js','utf8')+fs.readFileSync('dist/unit3.js','utf8')+';globalThis.course={units,problems};',context);
const {units,problems}=context.course;
if(units.length!==6||problems.length!==18)throw Error('Course coverage is incomplete');
const folder=fs.mkdtempSync(path.join(os.tmpdir(),'dsa-verify-'));
for(const [i,p] of problems.entries()){
  const file=path.join(folder,'exercise-'+i+'.c'),exe=path.join(folder,'exercise-'+i+(process.platform==='win32'?'.exe':''));
  fs.writeFileSync(file,`#include <stdio.h>\n#include <stdlib.h>\n${p.solution}\nint main(void){\n${p.main}\nreturn 0;\n}\n`);
  const compiled=cp.spawnSync(process.env.CC || 'gcc',['-std=c11','-Wall','-Wextra','-Werror',file,'-o',exe],{encoding:'utf8'});
  if(compiled.error||compiled.status!==0)throw Error(p.title+': '+(compiled.error||compiled.stderr));
  const run=cp.spawnSync(exe,[],{encoding:'utf8',timeout:20000});
  const expected=p.expected.replace(' (a trailing space is expected)','');
  if(run.status!==0||run.stdout.trim()!==expected)throw Error(p.title+': output mismatch '+JSON.stringify({output:run.stdout,error:String(run.error||''),status:run.status,stderr:run.stderr}));
  console.log('PASS: '+p.title);
}
console.log('All 18 reference solutions compile cleanly and match their demo outputs.');
