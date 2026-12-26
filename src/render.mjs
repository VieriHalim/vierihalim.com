import { translations } from './content.mjs';
import { ui, navigation } from './ui.mjs';
import { design } from './design.mjs';
import { labels } from './credentials.mjs';
import { brands } from './ecosystem.mjs';

export const escapeHTML = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const esc = escapeHTML;
const content = { original:translations.en, ui:ui.en, d:design.en, labels:labels.en };
const at = path => path.split('.').reduce((o,k)=>o[k],content);
const t = (path,tag='span',attrs='') => `<${tag} data-i18n="${path}" ${attrs}>${esc(at(path))}</${tag}>`;
const mail = 'contact@vierihalim.com';
const origin = 'https://vierihalim.com';
const description = 'Vieri Halim is an AI Engineer and Information Systems student focused on artificial intelligence, digital strategy, and social media.';
const external = 'target="_blank" rel="noopener noreferrer"';
const social = [
  ['Instagram','https://www.instagram.com/vierihalim','<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.6" cy="6.5" r=".65" fill="currentColor"/>'],
  ['LinkedIn','https://linkedin.com/in/vierihalim/','<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M4 2.4h16A1.6 1.6 0 0 1 21.6 4v16a1.6 1.6 0 0 1-1.6 1.6H4A1.6 1.6 0 0 1 2.4 20V4A1.6 1.6 0 0 1 4 2.4ZM5.2 9.5v9.2h2.9V9.5Zm1.45-4.7a1.68 1.68 0 1 0 0 3.36 1.68 1.68 0 1 0 0-3.36Zm3.45 4.7v9.2H13v-4.6c0-1.2.25-2.32 1.72-2.32 1.42 0 1.47 1.35 1.47 2.4v4.52h2.9v-5.1c0-2.5-.55-4.38-3.45-4.38-1.39 0-2.32.75-2.74 1.52V9.5Z"/>'],
  ['Telegram','https://t.me/vierihalim','<path stroke="none" fill="currentColor" d="M21.7 4.28 18.5 20c-.25 1.05-.95 1.3-1.87.8l-5.15-3.84-2.47 2.38c-.26.27-.5.5-1 .5l.4-5.26 9.5-8.56c.4-.37-.08-.58-.63-.22L5.53 13.2.5 11.63c-1.08-.35-1.08-1.07.23-1.58L20.38 2.5c.92-.32 1.62.2 1.32 1.78Z"/>']
];
const svg = (p,c='')=>`<svg aria-hidden="true" class="${c}" viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none">${p}</svg>`;
const sun=svg('<circle cx="12" cy="12" r="4"/><path d="M12 1.4v2.2M12 20.4v2.2M1.4 12h2.2m16.8 0h2.2M4.5 4.5 6 6m12 12 1.5 1.5m0-15L18 6M6 18l-1.5 1.5"/>','sun');
const moon=svg('<path d="M20.8 14.4A9.3 9.3 0 0 1 9.6 3.2a9 9 0 1 0 11.2 11.2Z"/>','moon');
const envelope=svg('<rect x="2.4" y="4.5" width="19.2" height="15" rx="3"/><path d="m3.6 6 7.2 5.8q1.2 1 2.4 0L20.4 6"/>');
const globe=svg('<circle cx="12" cy="12" r="9.6"/><ellipse cx="12" cy="12" rx="4.2" ry="9.6"/><path d="M2.4 12h19.2M4.3 6.4c5 2.1 10.4 2.1 15.4 0m0 11.2c-5-2.1-10.4-2.1-15.4 0"/>','globe');
const mark=`<svg class="vh" viewBox="0 0 84 64" aria-hidden="true"><path d="M5 6 30 56 56 6M41 58 55 30H79M79 6V58" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="9"/></svg>`;
const photoIcon=svg('<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.2" cy="9" r="1.5"/><path d="m3.5 18 5-5 3 3 4.6-5.3 4.9 5.1"/>');
const theme = `<button type="button" class="theme" aria-label="Switch to light mode">${sun}${moon}</button>`;
const languages = `<div class="languages" role="group" data-label="d.language" aria-label="Choose language"><button data-lang="en" aria-label="English" aria-pressed="true" lang="en">EN</button><button data-lang="zh" aria-label="简体中文" aria-pressed="false" lang="zh-CN">中</button><button data-lang="id" aria-label="Bahasa Indonesia" aria-pressed="false" lang="id">ID</button></div>`;
const socials = (full=false) => `<div class="socials" role="group" aria-label="Social media" data-label="labels.social">${social.map(([name,href,icon])=>`<a href="${href}" aria-label="${name}" ${external} data-magnet>${svg(icon)}${full?name:''}</a>`).join('')}</div>`;
const nav = navigation.map((id,i)=>`<a href="#${id}" data-nav="${id}">${t('ui.nav.'+i)}</a>`).join('');
const navLabel='data-label="d.navLabel" aria-label="Portfolio navigation"';
const homeLink = 'href="/" data-home';
const homeLogo = `<a ${homeLink} class="home-logo" data-label="d.home" aria-label="Return to Vieri Halim">${mark}</a>`;
const brand = `<a ${homeLink} class="wordmark" aria-label="Return to Vieri Halim" data-label="d.home">Vieri Halim</a>`;
const portraitPath = '/assets/portrait/vieri-halim-closeup-ai-';
const portraitFallback = portraitPath+'1254.webp';
const portraitCandidates = format => [600,920,1254].map(w=>portraitPath+w+'.'+format+' '+w+'w').join(', ');
// Match the square photo slot at each style.css breakpoint, including phone DPR caps.
const portraitSizes = [
  '(max-width: 760px) and (max-height: 769px) clamp(260px,46svh,355px)',
  '(max-width: 760px) and (min-resolution: 3dppx) min(54svh,418px)',
  '(max-width: 760px) min(54svh,627px)',
  '(max-width: 940px) and (min-aspect-ratio: 1/2) and (max-aspect-ratio: 3/4) min(54svh,627px)',
  '(max-width: 940px) clamp(530px, min(78vw,93svh),1190px)',
  '(max-width: 1120px) clamp(550px, min(80vw,98svh),1190px)',
  'clamp(590px, min(73vw,103svh),1190px)'
].join(', ');
const schema = {
  '@context':'https://schema.org', '@type':'Person', '@id':origin+'/#person',
  name:'Vieri Halim', url:origin+'/', image:origin+portraitFallback, description,
  jobTitle:'AI Engineer', email:'mailto:'+mail,
  knowsAbout:['Artificial Intelligence','Digital Strategy','Social Media','Information Systems'],
  sameAs:social.map(s=>s[1])
};

function head(title,url,desc,image,home=false) {
  return `<!doctype html><html lang="en" data-theme="dark"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${origin}${url}">
<meta name="robots" content="${home?'index, follow':'noindex, follow'}"><meta name="theme-color" content="#090909">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${origin}${url}"><meta property="og:site_name" content="Vieri Halim"><meta property="og:locale" content="en_US">
<meta property="og:image" content="${origin}${image}"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${origin}${image}">
<link rel="icon" type="image/png" href="/favicon.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script>try{if(localStorage.getItem('vieri-theme')==='light')document.documentElement.dataset.theme='light'}catch{}</script>
${home?`<script type="application/ld+json">${JSON.stringify(schema)}</script>
<link rel="preload" href="/assets/fonts/BebasNeue_400Regular.woff" as="font" type="font/woff" crossorigin>`:''}
<link rel="stylesheet" href="/style.css"></head>`;
}

function dock() {
  return `<footer class="dock glass" aria-label="Vieri Halim">
  ${brand}
  <nav class="dock-nav" ${navLabel}>${nav}</nav>
  <div class="controls">${theme}${languages}</div>
  <button class="menu-toggle" aria-expanded="false" aria-haspopup="dialog" aria-controls="menu" data-label="ui.menu" aria-label="Open navigation"><i></i><i></i></button>
</footer>
<dialog id="menu" class="menu glass" aria-label="Portfolio index" data-label="d.index">
  <div class="menu-head">${homeLogo}<button class="menu-close" data-label="ui.close" aria-label="Close navigation">${svg('<path d="m5 5 14 14M5 19 19 5"/>')}</button></div>
  <nav ${navLabel}>${nav}</nav>
</dialog>`;
}

// The same candidate is used for the base, backdrop and hover colour.
function portrait() {
  return `<div class="portrait" data-portrait>
    <div class="manor" aria-hidden="true"></div>
    <div class="portrait-art">
      <picture>
        <source type="image/avif" srcset="${portraitCandidates('avif')}" sizes="${portraitSizes}">
        <img class="subject" alt="Vieri Halim" src="${portraitFallback}"
          srcset="${portraitCandidates('webp')}" sizes="${portraitSizes}"
          width="1254" height="1254" decoding="async" fetchpriority="high">
      </picture>
      <div class="tint" aria-hidden="true"></div>
    </div>
  </div>`;
}

function hero() {
  return `<section id="top" class="hero" aria-labelledby="name">
    <div class="hero-frame">
      ${portrait()}
      <div class="mast">${homeLogo}
        <div class="location">${globe}${t('d.built')}<time data-label="labels.time" aria-label="Local time in Jakarta"></time></div>
      </div>
      <div class="identity">
        <div class="roles">${ui.en.disciplines.map((_,i)=>t('ui.disciplines.'+i)).join('<b aria-hidden="true">·</b>')}</div>
        <h1 id="name" aria-label="Vieri Halim"><a ${homeLink}><span>VIERI</span> <span>HALIM</span></a></h1>
        ${t('original.hero.intro','p','class="bio"')}
        <div class="quick"><a href="#contact" class="connect glass">${envelope}${t('original.hero.secondaryAction')}</a>${socials()}</div>
      </div>
      <a class="scroll-link mono" href="#about" aria-label="Scroll to explore" data-label="ui.scroll">${t('ui.scroll')}<i></i></a>
    </div>
  </section>`;
}

const header = (i,name) => `<header class="section-head motion-reveal">
  ${t('ui.nav.'+i,'span','class="mono"')}
  <div>${t('d.'+name+'Title','h2')}${t('d.'+name+'Note','p')}</div>
</header>`;
const iconSet = [
  '<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',
  '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.2"/><circle cx="12" cy="12" r="1.2"/>',
  '<path d="M4 16.8A8.6 8.6 0 0 1 2 11c0-4.8 4.7-8.7 10-8.7S22 6.2 22 11s-4.7 8.8-10 8.8q-2.1 0-4-.7L2.7 22Z"/><path d="M8 11h.1m3.9 0h.1m3.9 0h.1"/>'
];
function biography() {
  return `<section class="section about" id="about">
    <div class="about-head motion-reveal">${t('ui.nav.0','span','class="mono"')}${t('d.aboutTitle','h2')}</div>
    <div class="about-copy">
      ${t('d.aboutKicker','span','class="mono"')}
      <div class="motion-reveal">${t('original.about.paragraphs.0','p')}${t('original.about.paragraphs.1','p')}</div>
      ${t('d.aboutNote','p','class="personal-note motion-reveal"')}
    </div>
  </section>
  <section class="section expertise" id="expertise">
    ${header(1,'expertise')}
    <div class="practices">${ui.en.disciplines.map((_,i)=>`<details class="practice motion-reveal">
      <summary>${svg(iconSet[i])}${t('ui.disciplines.'+i)}<i class="plus"></i></summary>
      <div class="panel">${t('ui.disciplineCopy.'+i,'p')}</div>
    </details>`).join('')}</div>
    <div class="practice-end motion-reveal">${t('ui.contentLabel','span','class="mono"')}${t('ui.contentCopy','p')}</div>
  </section>
  <section class="section experience" id="experience">
    ${header(2,'experience')}
    <div class="timeline">${translations.en.experience.items.map((_,i)=>{
      const x = 'original.experience.items.'+i+'.';
      return `<article class="position motion-reveal">
        ${t(x+'period','span','class="period"')}
        <div>${t(x+'company','h3')}${t(x+'role','p','class="role"')}</div>
        ${t(x+'description','p','class="responsibility"')}
      </article>`;
    }).join('')}</div>
    <details class="more motion-reveal"><summary>${t('d.additional')}<i class="plus"></i></summary>
      <div class="panel"><ul>${translations.en.experience.additional.map((_,i)=>t('original.experience.additional.'+i,'li')).join('')}</ul></div>
    </details>
  </section>`;
}

function ecosystem() {
  const instagram=svg(social.find(([name])=>name==='Instagram')[2]);
  const logo=brand=>`<img src="/assets/ecosystem/${brand.logo}" class="brand-logo" width="320" height="320" alt="" loading="lazy" decoding="async">`;
  return `<section class="section ecosystem" id="ecosystem">
    <span id="projects" class="old-anchor" aria-hidden="true"></span>
    ${header(3,'ecosystem')}
    <div class="brand-carousel">
      <div class="brand-switch motion-reveal" data-label="labels.brands" aria-label="Choose a brand">
        ${brands.map(brand=>`<a href="#${brand.slug}" id="choose-${brand.slug}">${logo(brand)}${brand.name}</a>`).join('')}
      </div>
      <div class="brand-stage motion-reveal">
        ${brands.map((brand,i)=>{
          const x='ui.brands.'+i+'.';
          const label=`<span class="sr"> — ${brand.name}</span>`;
          return `<article id="${brand.slug}" class="work">
            ${brand.legacy?`<span id="${brand.legacy}" class="old-anchor" aria-hidden="true"></span>`:''}
            <div class="artwork" aria-hidden="true">${logo(brand)}</div>
            <div class="work-body">
              <div class="mono founded">${t('ui.founded')} ${t(x+'date','time',`datetime="${brand.since}"`)}</div>
              <h3>${brand.name}</h3>
              ${t(x+'category','p','class="thought"')}
              <p class="context">${brand.linkFounder?`<a ${homeLink}>Vieri Halim</a> `:''}${t(x+'context')}</p>
              <div class="brand-actions">
                <a class="visit" href="${brand.website}" ${external}>${globe}${t('ui.visit')}${label}</a>
                <a class="visit" href="https://www.instagram.com/${brand.instagram}/" ${external}>${instagram}Instagram${label}</a>
              </div>
            </div></article>`;
        }).join('')}
      </div>
    </div>
  </section>`;
}

const filterIds=['all','ai','marketing','technology','business','analytics','development'];
function entry(c) {
  const attrs = c.full ? `href="${c.path}" ${external} data-thumbnail="${c.thumb}"` : `href="${c.request}"`;
  return `<li data-category="${c.category}">
    <a class="credential${c.full?'':' request'}" ${attrs}>
      ${c.full?`<img src="${c.thumb}" loading="lazy" alt="" width="96" height="74">`:''}
      <span>${esc(c.title)}</span>
      ${c.full?`<span class="view-icon">${photoIcon}${t('labels.open','span','class="sr"')}</span>`:`<span class="by-request">${envelope}${t('labels.copy')}</span>`}
    </a>
  </li>`;
}
function archive(groups) {
  const count=groups.flatMap(g=>g.entries).length;
  return `<section id="archive" class="section archive"><span id="learning" aria-hidden="true"></span>
    ${header(4,'archive')}
    <div class="education motion-reveal" id="education">${t('d.education','span','class="mono"')}
      <div>${t('ui.university','h3')}${t('ui.degree','p')}</div>${t('ui.graduation','p')}
    </div>
    <div class="education school motion-reveal">
      <div>${t('ui.school.name','h3')}${t('ui.school.program','p')}</div>
      <p>${t('ui.school.period')}<span class="school-status">${t('ui.school.status')}</span></p>
    </div>
    <h3 id="certificates" class="archive-title motion-reveal">${t('labels.certificates')}</h3>
    <div class="filters motion-reveal" role="group" aria-label="Filter archive records" data-label="d.filter">
      ${filterIds.map((id,i)=>`<button data-filter="${id}" aria-pressed="${i===0}">${t('ui.filters.'+i)}</button>`).join('')}
    </div>
    <div class="registry-head">
      <div class="tally" aria-live="polite"><span data-docs>${count}</span> ${t('ui.credentials')} <i>·</i> <span data-orgs>${groups.length}</span> ${t('ui.organizations')}</div>
      <button class="expand" aria-expanded="false">${t('labels.expand')}</button>
    </div>
    <div class="registry">${groups.map(({issuer,entries},i)=>{
      return `<details class="issuer motion-reveal">
        <summary><span class="ordinal">${String(i+1).padStart(2,'0')}</span>
          <span class="issuer-title">${esc(issuer)}</span><span class="item-count">${entries.length}</span><i class="plus"></i></summary>
        <div class="panel"><ul>${entries.map(entry).join('')}</ul></div>
      </details>`;
    }).join('')}</div>
  </section>`;
}

function contact() {
  return `<section class="section contact" id="contact">
    ${t('ui.nav.5','span','class="mono"')}
    <h2 class="motion-reveal">${design.en.contactTitle.map((_,i)=>t('d.contactTitle.'+i)).join(' ')}</h2>
    <div class="contact-links motion-reveal">
      <div>${t('d.contactNote','p')}<a class="address" href="mailto:${mail}">${mail}</a></div>
      ${socials(true)}
    </div>
    <div class="colophon">© 2026 <a ${homeLink}>Vieri Halim</a></div>
  </section>`;
}

export function renderPage(groups) {
  return `${head('Vieri Halim', '/', description,portraitFallback,true)}
<body>
<a href="#main" class="skip" data-i18n="ui.skip">Skip to content</a>
<div id="backdrop" hidden aria-hidden="true"></div>
<div id="loader" class="loading-screen" hidden role="progressbar" aria-label="Loading Vieri Halim portfolio" data-label="d.initializing" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
  <span>Vieri Halim</span>
</div>
<main id="main" tabindex="-1">${hero()}${biography()}${ecosystem()}${archive(groups)}${contact()}</main>
${dock()}
<div class="cursor" aria-hidden="true"></div>
<div class="preview" aria-hidden="true"><img alt=""></div>
<script src="/portfolio.js"></script></body></html>`;
}

export function renderCertificate(c) {
  const title=c.printedTitle+' — Vieri Halim';
  return `${head(title,c.path,c.issuer+' · '+c.printedTitle+' · Vieri Halim',c.full)}
  <body class="viewer">
    <header><div class="return">${homeLogo}<a href="/#certificates">${t('labels.archive')}</a></div><div class="controls">${theme}${languages}</div></header>
    <main>
      <div class="detail-title"><h1>${esc(c.printedTitle)}</h1><p>${esc(c.issuer)} · <a ${homeLink}>Vieri Halim</a></p></div>
      <div class="document"><button type="button" class="zoom" data-label="labels.zoom" aria-label="Zoom in" aria-pressed="false">
        <img src="${c.full}" alt="${esc(c.printedTitle)} — Vieri Halim" fetchpriority="high">
      </button></div>
      <div class="viewer-actions"><button class="zoom-text">${t('labels.zoom')}</button><a href="${c.full}">${t('labels.original')}</a></div>
    </main>
    <script src="/viewer.js"></script>
  </body></html>`;
}
