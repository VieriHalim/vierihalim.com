import { translations } from './content.mjs';
import { credentialCategory } from './ui.mjs';

// Stable asset keys and URLs. Keep the titles in the original portfolio intact.
const documents = [
  [1, 'gemini-certified-educator'], [2, 'google-prompting-essentials'],
  [3, 'google-analytics'], [4, 'ai-creative-partner'],
  [5, 'data-analysis-and-presentations'], [6, 'everyday-prompts'],
  [7, 'writing-prompts'], [8, 'open-science-essentials'],
  [9, 'open-science-101'], [10, 'remote-sensing'],
  [11, 'observe-the-moon'], [12, 'building-with-claude'],
  [13, 'ai-capabilities-and-limitations'], [42, 'claude-code-101'],
  [14, 'produktivitas-dengan-gemini'], [15, 'trading-strategies'],
  [16, 'trading-strategy-project'], [17, 'creating-a-portfolio'],
  [18, 'advanced-trading-algorithms'], [19, 'trading-algorithms'],
  [20, 'trading-basics'], [21, 'meta-social-media-marketing'],
  [22, 'advertising-with-meta'], [23, 'social-media-advertising'],
  [24, 'social-media-management'], [25, 'intro-social-media-marketing'],
  [26, 'marketing-with-tiktok'], [27, 'fintech-applications'],
  [28, 'fintech-payments'], [29, 'cryptocurrency-and-blockchain'],
  [30, 'modern-investing'], [31, 'japanese-universities'],
  [32, 'career-essentials-in-generative-ai'], [33, 'generative-ai-ethics'],
  [34, 'social-media-marketing-foundations'], [35, 'product-management'],
  [36, 'digital-marketing'], [37, 'data-analytics'],
  [38, 'w3gg-indonesia-game-festival'], [39, 'jic-volunteer-training'],
  [40, 'mooc-se2026'], [41, 'sekolah-pasar-modal'],
];

// The document viewer uses the issuer's printed title where it differs.
const printed = {
  11: 'International Observe the Moon Night',
  26: 'Marketing with TikTok',
  36: 'Intro to Digital Marketing',
  39: 'Pelatihan Pelayanan JIC 2024'
};

export function catalogue(available) {
  let index = 0;
  return translations.en.learning.credentials.map(({ issuer, items }) => ({
    issuer,
    entries: items.split(' · ').map(title => {
      const [key,slug] = documents[index++];
      const hasScan = available.has(key);
      return {
        key, issuer, title, slug,
        category: credentialCategory(issuer, title),
        printedTitle: printed[key] || title,
        path: `/certificates/${slug}/`,
        full: hasScan ? `/assets/certificates/${key}.webp` : null,
        thumb: hasScan ? `/assets/certificates/thumb/${key}.webp` : null,
        request: 'mailto:contact@vierihalim.com?subject=' + encodeURIComponent('Certificate request — ' + title)
      };
    })
  }));
}

export const labels = {
  en: {
    certificates: 'Certificates', open: 'View certificate in a new tab', copy: 'Request a copy',
    archive: 'All certificates', zoom: 'Zoom in', fit: 'Fit to window', expand: 'Expand all',
    collapse: 'Collapse all', email: 'Email', social: 'Social media', brands: 'Choose a brand',
    time: 'Local time in Jakarta', original: 'Full image'
  },
  zh: {
    certificates: '证书', open: '在新标签页中查看证书', copy: '索取副本',
    archive: '全部证书', zoom: '放大', fit: '适应窗口', expand: '全部展开', collapse: '全部收起',
    email: '电子邮件', social: '社交媒体', brands: '选择品牌', time: '雅加达当地时间', original: '查看原图'
  },
  id: {
    certificates: 'Sertifikat', open: 'Lihat sertifikat di tab baru', copy: 'Minta salinan',
    archive: 'Semua sertifikat', zoom: 'Perbesar', fit: 'Sesuaikan layar', expand: 'Buka semua',
    collapse: 'Tutup semua', email: 'Email', social: 'Media sosial', brands: 'Pilih merek',
    time: 'Waktu lokal Jakarta', original: 'Gambar penuh'
  }
};
