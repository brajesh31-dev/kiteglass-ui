import { copyFile, readFile, mkdir, rm, writeFile } from 'node:fs/promises';
const dirs=['bridle-pad','gust-limit','line-reel'];
await rm('dist',{recursive:true,force:true});
await mkdir('dist');
for(const file of ['index.html','workshop.css','kiteglass-ui.js','LICENSE','llm.txt','llms.txt','ACCESSIBILITY.md','README.md','SECURITY.md','NOTICE','CONTRIBUTING.md','RELEASE.md','CHANGELOG.md','AUTHORS.md','MAINTAINERS.md','PRIVACY.md','DISCLAIMER.md','COMPATIBILITY.md','SUPPORT.md','CODE_OF_CONDUCT.md'])await copyFile(file,'dist/'+file);
await mkdir('dist/docs/visuals',{recursive:true});
for(const file of ['INTERACTION.md','VERIFICATION.md','ARCHITECTURE.md','README.md','INTEGRATION.md','BENCH-MODEL.md','PROJECT-CHECKLIST.md','visuals/bridle-study.png'])await copyFile('docs/'+file,'dist/docs/'+file);
await mkdir('dist/examples/workshop-card',{recursive:true});
for(const f of ['index.html','workshop-card.css','workshop-card.js'])await copyFile('examples/workshop-card/'+f,'dist/examples/workshop-card/'+f);
await writeFile('dist/.nojekyll','');
const sha=process.env.GITHUB_SHA??null;
if(sha!==null && !/^[0-9a-f]{40}$/.test(sha))throw new Error('Invalid GITHUB_SHA');
const {version}=JSON.parse(await readFile('package.json','utf8'));
await writeFile('dist/version.json',JSON.stringify({version,sha})+'\n');
for(const slug of dirs){
  await mkdir('dist/'+slug);
  for(const file of ['index.html','README.md',slug+'.js'])await copyFile(slug+'/'+file,'dist/'+slug+'/'+file);
}
