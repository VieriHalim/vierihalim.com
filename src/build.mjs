import {readFile, writeFile, mkdir, readdir, copyFile, cp, rm} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {dirname,join} from 'node:path';
import {translations} from './content.mjs';
import {ui} from './ui.mjs';
import {design} from './design.mjs';
import {catalogue,labels} from './credentials.mjs';
import {renderPage,renderCertificate} from './render.mjs';

const root=dirname(fileURLToPath(import.meta.url));
const read = file => readFile(join(root,file),'utf8');
const langData = {original:translations,ui,d:design,labels};
const json = d => JSON.stringify(d).replaceAll('<','\\u003c');

export async function buildPreview({review=false,output=join(root,'dist')}={}) {
  const scans = new Set((await readdir(join(root,'assets/certificates')))
    .filter(f=>/^\d+\.webp$/.test(f)).map(f=>parseInt(f)));
  const groups=catalogue(scans);
  const [shared,opening,art,app,viewer,frame]=await Promise.all(
    ['shared.js','opening.js','art.js','app.js','viewer.js','review-frame.js'].map(read)
  );
  const docUi=Object.fromEntries(Object.entries(ui).map(([lang,u])=>[lang,{light:u.light,dark:u.dark}]));
  const docData = {ui:docUi,labels,d:Object.fromEntries(Object.entries(design).map(([lang,d])=>[lang,{language:d.language,home:d.home}]))};
  const bundle=(data,scripts)=>`(()=>{"use strict";\nconst CONTENT=${json(data)};\n${shared}\n${scripts.join('\n')}\n})();`;
  const html=renderPage(groups);
  await rm(output,{recursive:true,force:true});
  await mkdir(output,{recursive:true});
  await Promise.all([
    ...['sitemap.xml','robots.txt','apple-touch-icon.png','favicon.png'].map(f=>copyFile(join(root,'../public',f),join(output,f))),
    ...['fonts','certificates','portrait','ecosystem'].map(f=>cp(join(root,'assets',f),join(output,'assets',f),{recursive:true})),
    copyFile(join(root,'style.css'),join(output,'style.css')),
    writeFile(join(output,'index.html'),html),
    writeFile(join(output,'portfolio.js'),bundle(langData,[...(review?[frame,'if(openReviewFrame())return;']:[]),opening,art,app])),
    writeFile(join(output,'viewer.js'),bundle(docData,[viewer])),
    ...groups.flatMap(g=>g.entries).filter(c=>c.full).map(async c=>{
      const dir=join(output,c.path);
      await mkdir(dir,{recursive:true});
      await writeFile(join(dir,'index.html'),renderCertificate(c));
    })
  ]);
  await writeFile(join(output,'404.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found — Vieri Halim</title><link rel="stylesheet" href="/style.css"></head><body class="error"><main><h1>Page not found.</h1><a href="/">Return to Vieri Halim</a></main></body></html>');
  console.log(`Portfolio: ${groups.length} organizations, ${scans.size} individual image pages, ${html.length} HTML characters.`);
  return output;
}

if(process.argv[1]===fileURLToPath(import.meta.url))await buildPreview();
