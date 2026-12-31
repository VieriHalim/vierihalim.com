import assert from 'node:assert/strict';
import {readFile, readdir, mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {Script} from 'node:vm';
import {buildPreview} from './build.mjs';
import {translations} from './content.mjs';
import {ui,navigation} from './ui.mjs';
import {brands} from './ecosystem.mjs';
import {verifyRotation} from './verify-rotation.mjs';
import {design} from './design.mjs';
import {escapeHTML as esc} from './render.mjs';
import {catalogue,labels} from './credentials.mjs';

// Test in a disposable directory so a running preview retains its own viewport harness.
const output=await mkdtemp(join(tmpdir(),'vieri-'));
try{
  await buildPreview({output});
  const read=file=>readFile(join(output,file),'utf8');
  const home=await read('index.html');
  const js=await read('portfolio.js');
  const css=await read('style.css');
  new Script(js);
  new Script(await read('viewer.js'));
  assert(!js.includes('openReviewFrame'));
  assert(!home.includes('editorial-observatory'));
  assert(home.includes('<title>Vieri Halim</title>'));
  assert(home.includes('rel="canonical" href="https://vierihalim.com/"'));
  assert(home.includes('property="og:url" content="https://vierihalim.com/"'));
  assert(home.includes('name="description" content="Vieri Halim is an AI Engineer'));
  const schema=JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(schema.jobTitle,'AI Engineer');
  assert.equal(schema.url,'https://vierihalim.com/');
  assert.equal(schema.name,'Vieri Halim');
  for(const url of schema.sameAs)assert(home.includes('href="'+url+'"'));
  assert(!/<(?:script|img|image)[^>]+(?:src|href)="https?:/.test(home));
  for(const script of home.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(script[1]);
  const ids=[...home.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  for(const m of home.matchAll(/href="#([^"]+)"/g))assert(ids.includes(m[1]),m[1]);
  for(const id of navigation)assert.equal(home.split('data-nav="'+id+'"').length-1,2);
  assert.equal((home.match(/<h1\b/g)||[]).length,1);
  assert(!home.includes('href="#top"'));
  assert.equal((home.match(/<a href="\/" data-home\b/g)||[]).length,6);
  assert(!/motion-toggle|data-back-top/.test(home+js+css));
  assert(home.includes('<div class="colophon">© 2026 <a href="/" data-home>Vieri Halim</a></div>'));
  assert(js.includes('prefers-reduced-motion: reduce'));
  assert.deepEqual([...home.matchAll(/data-lang="(\w+)"/g)].map(m=>m[1]),['en','zh','id']);
  for(const key of ['en','zh','id']){
    const sources={original:translations[key],ui:ui[key],d:design[key],labels:labels[key]};
    for(const m of home.matchAll(/data-(?:i18n|label)="([^"]+)"/g)){
      assert.equal(typeof m[1].split('.').reduce((o,k)=>o?.[k],sources),'string',key+' '+m[1]);
    }
    assert.equal(sources.original.experience.items.length,6);
    assert.equal(sources.original.experience.additional.length,6);
    assert.equal(sources.ui.brands.length,5);
    assert.equal(sources.ui.nav[3],{en:'Ecosystem',zh:'品牌生态',id:'Ekosistem'}[key]);
    assert.deepEqual(sources.ui.brands.map(b=>b.date),{
      en:['May 2026','July 2026','August 2026','August 2026','December 2026'],
      zh:['2026年5月','2026年7月','2026年8月','2026年8月','2026年12月'],
      id:['Mei 2026','Juli 2026','Agustus 2026','Agustus 2026','Desember 2026']
    }[key]);
    for(const b of sources.ui.brands)assert(b.context&&b.category);
    assert.equal(sources.ui.disciplines.length,3);
    assert(js.includes(sources.original.hero.intro));
  }
  for(const row of translations.en.experience.items){
    for(const value of Object.values(row))assert(home.includes(esc(value)),value);
  }
  for(const value of [...translations.en.about.paragraphs,...translations.en.experience.additional,
       ...ui.en.disciplineCopy,translations.en.hero.intro,design.en.aboutTitle,design.en.contactNote,
       ui.en.graduation,ui.en.degree,ui.en.university])assert(home.includes(esc(value)),value);
  assert.equal(navigation[3],'ecosystem');
  assert(ids.includes('projects')&&ids.includes('ecosystem'));
  assert(!/Selected projects|Proyek pilihan|精选项目|Discuss this project|halimcapital\.org/i.test(home+js));
  assert.deepEqual(brands.map(b=>b.name),['LaporKeras','WealthByVieri','Aksapura','HalimCapital','DoiSejenak']);
  for(const lang of ['en','zh','id'])assert(ui[lang].brands[2].context.includes('Aksapura'));
  assert(home.includes('class="brand-carousel"'));
  await verifyRotation(css);
  const panels=[...home.matchAll(/<article id="([^"]+)" class="work">([\s\S]*?)<\/article>/g)];
  assert.equal(panels.length,5);
  const expectedWebsites={
    laporkeras:'https://comingsoon.com/',
    wealthbyvieri:'https://wealthbyvieri.netlify.app/',
    aksapura:'https://aksapura.xyz/',
    halimcapital:'https://comingsoon.com/',
    doisejenak:'https://doisejenak.netlify.app/'
  };
  for(const [i,brand] of brands.entries()){
    const [,name,html]=panels[i];
    assert.equal(name,brand.slug);
    const tab=home.split('href="#'+name+'" id="choose-'+name+'">')[1]?.split('</a>')[0];
    assert(tab?.startsWith('<img src="/assets/ecosystem/'+name+'.svg"')&&tab.endsWith('>'+brand.name));
    if(brand.legacy)assert(html.includes('id="'+brand.legacy+'"'));
    assert(html.includes('<h3>'+brand.name+'</h3>'));
    assert.equal(html.includes('<a href="/" data-home>Vieri Halim</a>'),name==='wealthbyvieri');
    assert(html.includes('datetime="'+brand.since+'"'));
    for(const v of Object.values(ui.en.brands[i]))assert(html.includes(esc(v)),v);
    const handle=name==='halimcapital'?'halimcapital.id':name;
    const links=[...html.matchAll(/<a class="visit" href="([^"]+)" target="_blank" rel="noopener noreferrer">/g)];
    assert.deepEqual(links.map(m=>m[1]),[
      expectedWebsites[name],
      'https://www.instagram.com/'+handle+'/'
    ]);
    const asset='assets/ecosystem/'+name+'.svg';
    assert(html.includes('src="/'+asset+'"'));
    const svg=await read(asset);
    assert(svg.includes('viewBox=')&&svg.includes('<path '));
    assert(!/script|<image|href=/i.test(svg));
  }
  assert(home.includes('Apr 2025 — Jul 2026'));
  assert(home.includes('mailto:contact@vierihalim.com'));
  assert((await read('sitemap.xml')).includes('<loc>https://vierihalim.com/</loc>'));
  assert.equal(await read('robots.txt'),'User-agent: *\nAllow: /\n\nSitemap: https://vierihalim.com/sitemap.xml\n');
  assert((await read('404.html')).includes('noindex'));
  assert(![home,js,css].some(text=>text.includes('/assets/vieri-halim.webp')));
  assert(!/(Computer Science|Ilmu Komputer|计算机科学)/i.test(home+js));
  assert.equal(ui.en.degree,'Bachelor of Information Systems');
  assert.equal(ui.id.degree,'Sarjana Sistem Informasi');
  assert.equal(ui.zh.degree,'信息系统学士');
  const photo=home.match(/<picture>([\s\S]+?)<\/picture>/)[1];
  const primary=photo.match(/<source type="image\/avif" srcset="([^"]+)" sizes="([^"]+)"/);
  const fallback=photo.match(/<img [^>]*src="([^"]+)"\s+srcset="([^"]+)" sizes="([^"]+)"/);
  assert(!home.includes('rel="preload" as="image"'));
  assert.equal(fallback[3],primary[2]);
  assert.equal(fallback[1],'/assets/portrait/vieri-halim-closeup-ai-1254.webp');
  assert.equal(schema.image,'https://vierihalim.com'+fallback[1]);
  assert(photo.includes('width="1254" height="1254"'));
  assert(photo.includes('fetchpriority="high"'));
  for(const [format,set] of [['avif',primary[1]],['webp',fallback[2]]]){
    assert.equal(set.split(', ').length,3);
    for(const size of [600,920,1254]){
      const asset='/assets/portrait/vieri-halim-closeup-ai-'+size+'.'+format;
      assert(set.split(', ').includes(asset+' '+size+'w'));
      const bytes=await readFile(join(output,asset));
      assert(bytes.equals(await readFile(new URL('.'+asset,import.meta.url))));
      assert.equal(bytes.subarray(8,12).toString().toLowerCase(),format);
    }
  }
  assert(css.includes('mask:url(/assets/portrait/silhouette.svg)'));
  assert(js.includes('portraitImage.currentSrc'));
  assert(Buffer.byteLength(home)<110000);
  const all=await readdir(output,{recursive:true});
  const files=new Set(all);
  for(const f of css.matchAll(/url\(\/(assets\/[a-z0-9_\-./]+)\)/gi))assert(files.has(f[1]),f[1]);
  const keys=(await readdir(join(output,'assets/certificates'))).filter(f=>f.endsWith('.webp')).map(f=>parseInt(f));
  const groups=catalogue(new Set(keys));
  const entries=groups.flatMap(group=>group.entries);
  assert.equal(groups.length,14);
  assert.equal(entries.length,42);
  assert.equal(new Set(entries.map(c=>c.title)).size,42);
  assert.equal(new Set(entries.map(c=>c.slug)).size,42);
  assert.equal((home.match(/<li data-category=/g)||[]).length,42);
  assert.deepEqual(keys.slice().sort((a,b)=>a-b),Array.from({length:42},(_,i)=>i+1));
  assert.equal(new Set(entries.map(c=>c.key)).size,42);
  assert(!home.includes('Certificate%20request'));
  for(const [slug,key] of Object.entries({
    'building-with-claude':12,'ai-capabilities-and-limitations':13,'claude-code-101':42,
    'produktivitas-dengan-gemini':14,'w3gg-indonesia-game-festival':38,
    'jic-volunteer-training':39,'mooc-se2026':40,'sekolah-pasar-modal':41
  }))assert.equal(entries.find(c=>c.slug===slug)?.key,key);
  const practices=[...home.matchAll(/<details class="practice\b[^"]*"([^>]*)>\s*<summary>/g)];
  assert.equal(practices.length,ui.en.disciplines.length);
  assert(practices.every(m=>!/(?:^|\s)open(?:\s|=|$)/i.test(m[1])), 'Expertise must start collapsed');
  const headers=[...home.matchAll(/<details class="issuer[^"]*"([^>]*)>\s*<summary([^>]*)>/g)];
  assert.equal(headers.length,groups.length);
  assert(headers.every(m=>!m[1].includes('open')&&!m[2].includes('data-thumbnail')));
  const disclosures=[...home.matchAll(/<details\b([^>]*)>([\s\S]*?)<\/details>/g)];
  assert.equal(disclosures.length,practices.length+1+groups.length);
  for(const [,attrs,markup] of disclosures){
    assert(!/\bopen\b/.test(attrs),'Disclosures must start closed');
    assert.match(markup,/^\s*<summary>[\s\S]*?<\/summary>\s*<div class="panel">[\s\S]*<\/div>\s*$/);
  }
  const loader=home.match(/<div id="loader"[^>]*>([\s\S]*?)<\/div>/)[1].trim();
  assert.equal(loader,'<span>Vieri Halim</span>');
  assert(home.includes('Budi Agung Vocational School of Tourism'));
  assert(home.includes('June 2021 — June 2024'));
  assert.equal(ui.id.school.program,'Usaha Perjalanan Wisata');
  assert.equal(ui.id.school.status,'Lulus');
  for (const code of ['en','zh','id']){
    assert(ui[code].school.name.includes('Budi Agung'));
    assert(ui[code].school.period.includes('2021')&&ui[code].school.period.includes('2024'));
    assert.equal(translations[code].learning.credentials.find(x=>x.issuer==='Claude').items.split(' · ').length,3);
  }
  assert.equal((await readdir(join(output,'certificates'))).length,keys.length);
  function routes(html){
    for(const ref of html.matchAll(/(?:href|src)="\/([^"]*)"/g)){
      const target=ref[1].split('#')[0];
      assert(files.has(target+(target.endsWith('/')||target===''?'index.html':'')),'Unresolved destination: '+ref[1]);
    }
  }
  routes(home);
  for(const record of entries){
    assert(home.includes('<span>'+esc(record.title)+'</span>'));
    if(!record.full){
      assert(home.includes('href="'+record.request+'"'));
      assert(!home.includes('href="'+record.path+'"'));
      continue;
    }
    const page=await read(join(record.path,'index.html'));
    assert(page.includes('href="/#certificates"'));
    assert.equal((page.match(/<a href="\/" data-home\b/g)||[]).length,2);
    assert(!page.includes('href="#top"'));
    assert(ids.includes('certificates'));
    assert(home.includes('href="'+record.path+'" target="_blank" rel="noopener noreferrer" data-thumbnail="'+record.thumb+'"'));
    assert(page.includes('src="'+record.full+'"'));
    assert(page.includes('<h1>'+esc(record.printedTitle)+'</h1>'));
    assert.equal((page.match(/<img /g)||[]).length,1);
    routes(page);
    for(const url of [record.full,record.thumb]){
      const buffer=await readFile(join(output,url));
      assert.equal(buffer.toString('ascii',8,12),'WEBP');
      assert(buffer.length>1000);
    }
  }
  console.log('Passed navigation, 3 languages, experience, five brands with dates, logos and 10 links, SEO, school, name-only loading, collapsed Expertise and archive, 42 credentials and '+keys.length+' image and thumbnail pairs.');
} finally {
  await rm(output,{recursive:true,force:true});
}
