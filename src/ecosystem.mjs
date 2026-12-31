// Identity, destinations and dates are shared across languages.
// Keep inbound links to brands featured in the previous edition.
const comingSoon = 'https://comingsoon.com/';
export const brands = [
  {
    name: 'LaporKeras', slug: 'laporkeras', since: '2026-05',
    website: comingSoon, instagram: 'laporkeras', logo: 'laporkeras.svg',
    en: ['Community advocacy & whistleblowing', 'LaporKeras is a community-led platform on Indonesian social media. It aims to give people a safe space to speak up and report sexual violence, abuse of power, drug offenses, online gambling and fraud.'],
    zh: ['社区倡议与举报', 'LaporKeras 是一个由印度尼西亚社群推动的社交媒体倡议与举报平台，致力于为人们提供安全的发声空间，方便大家举报性暴力、滥用职权、毒品犯罪、网络赌博和诈骗。'],
    id: ['Advokasi dan pelaporan masyarakat', 'LaporKeras adalah platform advokasi berbasis komunitas di media sosial Indonesia. Tujuannya menyediakan ruang aman bagi masyarakat untuk bersuara dan melaporkan kekerasan seksual, penyalahgunaan kekuasaan, tindak pidana narkoba, judi online, dan penipuan.']
  },
  {
    name: 'WealthByVieri', slug: 'wealthbyvieri', since: '2026-07', legacy: 'work-2', linkFounder: true,
    website: 'https://wealthbyvieri.netlify.app/', instagram: 'wealthbyvieri', logo: 'wealthbyvieri.svg',
    en: ['Financial education & trading', 'founded WealthByVieri in Indonesia as a financial education platform and trading community focused on foreign exchange (forex) and cryptocurrencies.'],
    zh: ['金融教育与交易社群', '在印度尼西亚创办了 WealthByVieri。这一金融教育平台与交易社群专注于外汇和加密货币市场。'],
    id: ['Edukasi keuangan dan trading', 'mendirikan WealthByVieri sebagai platform edukasi keuangan dan komunitas trading di Indonesia yang berfokus pada valuta asing (forex) dan aset kripto.']
  },
  {
    name: 'Aksapura', slug: 'aksapura', since: '2026-08', legacy: 'work-0',
    website: 'https://aksapura.xyz/', instagram: 'aksapura', logo: 'aksapura.svg',
    en: ['Business software & automation', 'Aksapura is an Indonesian software-as-a-service (SaaS) company. Its business software helps micro, small and medium-sized enterprises automate their work, either in the cloud or offline on their own devices.'],
    zh: ['企业软件与自动化', 'Aksapura 是一家印度尼西亚软件即服务（SaaS）公司，为中小微企业提供业务软件和自动化解决方案。企业既可使用云端服务，也可在本地设备上离线运行软件。'],
    id: ['Perangkat lunak bisnis dan otomatisasi', 'Aksapura adalah perusahaan Software as a Service (SaaS) asal Indonesia. Perangkat lunaknya membantu usaha mikro, kecil, dan menengah (UMKM) mengotomatiskan pekerjaan, baik lewat cloud maupun secara offline di perangkat sendiri.']
  },
  {
    name: 'HalimCapital', slug: 'halimcapital', since: '2026-08', legacy: 'work-1',
    website: comingSoon, instagram: 'halimcapital.id', logo: 'halimcapital.svg',
    en: ['Capital brand', 'HalimCapital is a capital brand I founded with a clear identity and a long-term perspective.'],
    zh: ['资本品牌', '我创立 HalimCapital 时，着眼于资本的长期价值。这一理念塑造了品牌的鲜明定位，也指引着它未来的发展。'],
    id: ['Permodalan', 'Saya mendirikan HalimCapital sebagai merek di bidang permodalan dengan identitas yang jelas dan orientasi jangka panjang.']
  },
  {
    name: 'DoiSejenak', slug: 'doisejenak', since: '2026-12',
    website: 'https://doisejenak.netlify.app/', instagram: 'doisejenak', logo: 'doisejenak.svg',
    en: ['Platonic companionship', 'DoiSejenak is an Indonesian platform that helps people find platonic companions for casual dates, social events and everyday activities.'],
    zh: ['纯友谊陪伴', 'DoiSejenak 是印度尼西亚的交友陪伴平台，帮助人们找到以纯友谊为前提的伙伴，一起轻松赴约、参加社交活动或分享日常生活。'],
    id: ['Pertemanan platonis', 'DoiSejenak membantu orang di Indonesia menemukan teman untuk kencan santai, menghadiri acara sosial, atau menjalani kegiatan sehari-hari bersama tanpa ekspektasi romantis.']
  }
];

export function brandCopy(language) {
  const dates = new Intl.DateTimeFormat(language, { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return brands.map(({since, [language]: [category, context]}) => ({
    date: dates.format(new Date(since + '-01T00:00:00Z')), category, context
  }));
}
