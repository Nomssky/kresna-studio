/* Kresna Studio — language toggle, portfolio filters, mobile menu, copy email */
(() => {
  'use strict';

  const STORAGE_KEY = 'kresna-studio-lang';
  const EMAIL = 'als.kresna@gmail.com';

  const I18N = {
    id: {
      'meta.title': 'Kresna Studio — Website untuk bisnis yang mau terlihat serius',
      'meta.desc': 'Kresna Studio merancang website bisnis dan landing page custom yang rapi, cepat, dan mobile-first. Lihat 51 konsep demo. Mulai dari Rp1.000.000.',
      'skip': 'Lewati ke konten utama',
      'brand.aria': 'Kresna Studio — kembali ke atas',
      'nav.aria': 'Navigasi utama',
      'nav.work': 'Karya',
      'nav.services': 'Layanan',
      'nav.process': 'Cara kerja',
      'nav.pricing': 'Harga',
      'nav.contact': 'Kontak',
      'nav.cta': 'Mulai proyek',
      'lang.aria': 'Pilih bahasa',
      'lang.idAria': 'ID: ganti ke bahasa Indonesia',
      'lang.enAria': 'EN: switch to English',
      'menu.aria': 'Navigasi seluler',
      'menu.open': 'Buka menu',
      'menu.close': 'Tutup menu',
      'hero.metaLeft': 'Kresna Studio · Desainer web independen',
      'hero.metaRight': 'Portofolio · 2026',
      'hero.line1': 'Website untuk',
      'hero.line2': 'bisnis yang mau',
      'hero.line3': 'terlihat serius<span class="accent">.</span>',
      'hero.lead': 'Saya Kresna. Saya merancang website bisnis yang rapi, cepat, dan enak dibaca — dari konsep pertama sampai live di domain Anda.',
      'hero.cta': 'Ceritakan proyek Anda',
      'hero.ctaSecondary': 'Lihat 51 konsep',
      'hero.factsAria': 'Fakta singkat',
      'hero.fact1l': 'konsep demo',
      'hero.fact2l': 'Indonesia / internasional / konsep',
      'hero.fact3l': 'bahasa, ID / EN',
      'hero.fact4l': 'remote, lintas kota',
      'hero.altA': 'Pratinjau beranda konsep website Onya Salon',
      'hero.altB': 'Pratinjau beranda konsep website Flavaa Noir',
      'hero.sticker': 'konsep demo',
      'hero.side': 'Seleksi konsep — 2026',
      'tick.salon': 'Salon',
      'tick.catering': 'Catering',
      'tick.wedding': 'Wedding',
      'tick.florist': 'Florist',
      'tick.barber': 'Barber',
      'tick.resto': 'Resto',
      'tick.beauty': 'Beauty',
      'tick.cakes': 'Cake',
      'tick.event': 'Event',
      'tick.cleaning': 'Cleaning',
      'tick.chef': 'Private Chef',
      'tick.balloon': 'Balon',
      'tick.web3': 'Web3',
      'tick.ai': 'AI SaaS',
      'work.kicker': 'Karya',
      'work.aside': 'Klik kartu untuk membuka demo live',
      'work.title': '51 konsep yang bisa Anda <em>klik dan lihat.</em>',
      'work.lead': 'Setiap kartu membuka demo live di tab baru. Semuanya konsep desain mandiri, bukan situs resmi bisnisnya.',
      'work.legendTag': 'Legenda',
      'work.legend': 'Label <strong>Konsep fiktif</strong> menandai 4 produk fiktif berlabel <strong>PORTFOLIO CONCEPT</strong> — bukan demo bisnis nyata.',
      'filters.aria': 'Filter karya',
      'filter.region': 'Wilayah',
      'filter.regionAria': 'Filter berdasarkan wilayah',
      'filter.sector': 'Bidang',
      'filter.sectorAria': 'Filter berdasarkan bidang',
      'filter.all': 'Semua',
      'filter.id': 'Indonesia',
      'filter.intl': 'Internasional',
      'filter.concept': 'Konsep',
      'filter.catAll': 'Semua bidang',
      'cat.beauty': 'Salon & Beauty',
      'cat.wedding': 'Wedding',
      'cat.food': 'Kuliner & Catering',
      'cat.cakes': 'Cake & Bakery',
      'cat.florist': 'Florist',
      'cat.barber': 'Barber',
      'cat.other': 'Event & Lainnya',
      'cat.web3': 'Web3 & Tech',
      'results.pre': 'Menampilkan',
      'results.mid': 'dari',
      'results.post': 'konsep',
      'filters.reset': 'Atur ulang filter',
      'empty.text': 'Belum ada konsep untuk kombinasi filter ini.',
      'empty.cta': 'Tampilkan semua karya',
      'origin.id': 'Indonesia',
      'origin.intl': 'Internasional',
      'origin.concept': 'Konsep',
      'card.open': 'Buka demo',
      'card.fictional': 'Konsep fiktif',
      'card.alt': 'Pratinjau konsep website {name}',
      'services.kicker': 'Layanan',
      'services.aside': 'Dari desain sampai live',
      'services.title': 'Satu situs, <em>dikerjakan tuntas.</em>',
      'services.lead': 'Bukan sekadar halaman jadi. Desain, isi, dan urusan teknis dirapikan supaya website benar-benar bekerja untuk bisnis Anda.',
      'services.1t': 'Website bisnis, landing page & copy rapi',
      'services.1d': 'Satu halaman yang fokus atau situs beberapa halaman. Struktur dan teks disusun ulang supaya pengunjung cepat paham apa yang Anda tawarkan.',
      'services.2t': 'Desain custom, bukan template',
      'services.2d': 'Warna, tipografi, dan tata letak dibangun mengikuti karakter bisnis Anda. Tidak ada dua situs yang terasa sama.',
      'services.3t': 'Mobile-first & cepat',
      'services.3d': 'Dirancang dari layar ponsel lebih dulu. Gambar dioptimalkan dan font dimuat lokal, tanpa skrip berat yang bikin lambat.',
      'services.4t': 'Domain, email & serah terima',
      'services.4d': 'Saya bantu siapkan domain dan email profesional, lalu cek situs di ponsel dan desktop sebelum diserahkan.',
      'process.kicker': 'Cara kerja',
      'process.aside': 'Tiga langkah',
      'process.title': 'Tiga langkah, <em>tanpa ribet.</em>',
      'process.lead': 'Anda cukup bawa cerita bisnis dan materi yang sudah ada. Sisanya saya bantu urus.',
      'process.s1tag': 'Langkah 01',
      'process.s1t': 'Lihat konsep',
      'process.s1d': 'Pilih konsep demo yang paling dekat dengan bisnis Anda, atau mulai dari arah baru. Kita tentukan tujuan situs dan isi utamanya.',
      'process.s2tag': 'Langkah 02',
      'process.s2t': 'Sesuaikan',
      'process.s2d': 'Ganti teks, foto, warna, dan detail layanan. Saya rapikan tampilannya sampai terasa pas dengan karakter bisnis Anda.',
      'process.s3tag': 'Langkah 03',
      'process.s3t': 'Live di domain',
      'process.s3d': 'Situs dipasang di domain Anda, diuji di ponsel dan desktop, lalu siap dibagikan ke pelanggan.',
      'process.note': 'Belum punya logo atau foto lengkap? Tidak masalah. Kita mulai dari yang sudah ada.',
      'pricing.kicker': 'Harga',
      'pricing.aside': 'Mulai dari',
      'pricing.title': 'Harga jelas, <em>lingkup jelas.</em>',
      'pricing.lead': 'Dua titik awal yang sederhana. Setelah kita bicara, Anda menerima rincian lingkup dan harga pasti sebelum memutuskan.',
      'pricing.id.tag': 'Untuk bisnis di Indonesia',
      'pricing.intl.tag': 'Untuk klien internasional',
      'pricing.from': 'mulai dari',
      'pricing.note': 'Untuk landing page atau website profil bisnis.',
      'pricing.f1': 'Landing page atau website profil bisnis',
      'pricing.f2': 'Desain custom, mobile-first, dan cepat',
      'pricing.f3': 'Copy rapi, bahasa Indonesia atau Inggris',
      'pricing.f4': 'Bantuan setup domain dan email profesional',
      'pricing.cta': 'Tanya estimasi',
      'pricing.fine': 'Lingkup, jumlah halaman, dan kebutuhan khusus disepakati sebelum proyek dimulai. Domain dan hosting dibayar terpisah ke penyedia layanan.',
      'contact.kicker': 'Kontak',
      'contact.aside': 'Balasan di hari kerja',
      'contact.title': 'Siap punya website yang <em>terlihat serius?</em>',
      'contact.lead': 'Ceritakan singkat bisnis Anda, tujuan situsnya, dan kapan ingin mulai. Tidak perlu brief panjang; beberapa paragraf sudah cukup.',
      'contact.emailLabel': 'Email langsung',
      'contact.write': 'Tulis email',
      'contact.copy': 'Salin email',
      'contact.copied': 'Tersalin!',
      'contact.copyStatus': 'Email berhasil disalin: als.kresna@gmail.com',
      'contact.copyFail': 'Penyalinan otomatis tidak tersedia. Salin manual: als.kresna@gmail.com',
      'contact.metaReply': 'Balasan di hari kerja',
      'footer.noteLabel': 'Catatan penting',
      'footer.note': 'Semua demo di halaman ini adalah konsep desain dan bukan situs resmi masing-masing bisnis; foto berasal dari arsip publik akun Instagram masing-masing bisnis. Empat kartu berlabel “Konsep fiktif” (PORTFOLIO CONCEPT) adalah produk fiktif, bukan demo bisnis nyata.',
      'footer.tagline': 'Desain web independen untuk bisnis yang mau terlihat serius.',
      'footer.available': 'Menerima proyek baru',
      'footer.explore': 'Jelajahi',
      'footer.contact': 'Kontak',
      'footer.reply': 'Balasan di hari kerja',
      'footer.lang': 'Bahasa Indonesia & English',
      'footer.credit': 'Dirancang dan dibangun sendiri oleh Kresna Studio.',
      'footer.top': 'Kembali ke atas',
      'footer.navAria': 'Navigasi footer'
    },
    en: {
      'meta.title': 'Kresna Studio — Websites for businesses that mean business',
      'meta.desc': 'Kresna Studio designs custom, fast, mobile-first business websites and landing pages. Explore 51 demo concepts. Starting at USD 250.',
      'skip': 'Skip to main content',
      'brand.aria': 'Kresna Studio — back to top',
      'nav.aria': 'Main navigation',
      'nav.work': 'Work',
      'nav.services': 'Services',
      'nav.process': 'How it works',
      'nav.pricing': 'Pricing',
      'nav.contact': 'Contact',
      'nav.cta': 'Start a project',
      'lang.aria': 'Choose language',
      'lang.idAria': 'ID: switch to Indonesian',
      'lang.enAria': 'EN: switch to English',
      'menu.aria': 'Mobile navigation',
      'menu.open': 'Open menu',
      'menu.close': 'Close menu',
      'hero.metaLeft': 'Kresna Studio · Independent web designer',
      'hero.metaRight': 'Portfolio · 2026',
      'hero.line1': 'Websites for',
      'hero.line2': 'businesses that',
      'hero.line3': 'mean business<span class="accent">.</span>',
      'hero.lead': "I'm Kresna. I design business websites that are tidy, fast, and easy to read — from first concept to live on your domain.",
      'hero.cta': 'Discuss your project',
      'hero.ctaSecondary': 'View all 51 concepts',
      'hero.factsAria': 'Quick facts',
      'hero.fact1l': 'concepts',
      'hero.fact2l': 'Indonesia / international / concept',
      'hero.fact3l': 'languages, ID / EN',
      'hero.fact4l': 'remote, across cities',
      'hero.altA': 'Homepage preview of the Onya Salon website concept',
      'hero.altB': 'Homepage preview of the Flavaa Noir website concept',
      'hero.sticker': 'concepts',
      'hero.side': 'Concept selection — 2026',
      'tick.salon': 'Salon',
      'tick.catering': 'Catering',
      'tick.wedding': 'Wedding',
      'tick.florist': 'Florist',
      'tick.barber': 'Barber',
      'tick.resto': 'Restaurant',
      'tick.beauty': 'Beauty',
      'tick.cakes': 'Cakes',
      'tick.event': 'Events',
      'tick.cleaning': 'Cleaning',
      'tick.chef': 'Private Chef',
      'tick.balloon': 'Balloons',
      'tick.web3': 'Web3',
      'tick.ai': 'AI SaaS',
      'work.kicker': 'Work',
      'work.aside': 'Click any card to open its live demo',
      'work.title': '51 concepts you can <em>click and explore.</em>',
      'work.lead': "Every card opens a live demo in a new tab. All are independent design concepts, not the businesses' official websites.",
      'work.legendTag': 'Legend',
      'work.legend': 'The <strong>Fictional concept</strong> label marks 4 fictional products labelled <strong>PORTFOLIO CONCEPT</strong> — not demos for real businesses.',
      'filters.aria': 'Filter work',
      'filter.region': 'Region',
      'filter.regionAria': 'Filter by region',
      'filter.sector': 'Sector',
      'filter.sectorAria': 'Filter by sector',
      'filter.all': 'All',
      'filter.id': 'Indonesia',
      'filter.intl': 'International',
      'filter.concept': 'Concept',
      'filter.catAll': 'All sectors',
      'cat.beauty': 'Salon & Beauty',
      'cat.wedding': 'Wedding',
      'cat.food': 'Food & Catering',
      'cat.cakes': 'Cakes & Bakery',
      'cat.florist': 'Florist',
      'cat.barber': 'Barber',
      'cat.other': 'Events & More',
      'cat.web3': 'Web3 & Tech',
      'results.pre': 'Showing',
      'results.mid': 'of',
      'results.post': 'concepts',
      'filters.reset': 'Reset filters',
      'empty.text': 'No concepts match this filter combination yet.',
      'empty.cta': 'Show all work',
      'origin.id': 'Indonesia',
      'origin.intl': 'International',
      'origin.concept': 'Concept',
      'card.open': 'Open demo',
      'card.fictional': 'Fictional concept',
      'card.alt': 'Website concept preview for {name}',
      'services.kicker': 'Services',
      'services.aside': 'From design to launch',
      'services.title': 'One site, <em>handled end to end.</em>',
      'services.lead': 'Not just a pretty page. Design, content, and technical details are sorted so the site actually works for your business.',
      'services.1t': 'Business websites, landing pages & tidy copy',
      'services.1d': 'A focused single page or a multi-page site. Structure and copy are reworked so visitors quickly understand what you offer.',
      'services.2t': 'Custom design, not a template',
      'services.2d': "Colours, typography, and layout are built around your business's character. No two sites feel the same.",
      'services.3t': 'Mobile-first & fast',
      'services.3d': 'Designed for the phone screen first. Images are optimised and fonts load locally, with no heavy scripts slowing things down.',
      'services.4t': 'Domain, email & handover',
      'services.4d': 'I help set up your domain and professional email, then check the site on phone and desktop before handover.',
      'process.kicker': 'How it works',
      'process.aside': 'Three steps',
      'process.title': 'Three steps, <em>no fuss.</em>',
      'process.lead': "Just bring your business story and whatever materials you already have. I'll help handle the rest.",
      'process.s1tag': 'Step 01',
      'process.s1t': 'See the concepts',
      'process.s1d': "Pick the demo concept closest to your business, or start from a fresh direction. We set the site's goal and core content.",
      'process.s2tag': 'Step 02',
      'process.s2t': 'Make it yours',
      'process.s2d': 'Swap in your copy, photos, colours, and service details. I refine the layout until it fits your business.',
      'process.s3tag': 'Step 03',
      'process.s3t': 'Go live',
      'process.s3d': 'Your site goes live on your domain, gets checked on mobile and desktop, and is ready to share with customers.',
      'process.note': 'No logo or complete photo set yet? No problem. We start with what you have.',
      'pricing.kicker': 'Pricing',
      'pricing.aside': 'Starting prices',
      'pricing.title': 'Clear pricing, <em>clear scope.</em>',
      'pricing.lead': 'Two simple starting points. After a short conversation, you get a clear scope and a fixed quote before deciding.',
      'pricing.id.tag': 'For businesses in Indonesia',
      'pricing.intl.tag': 'For international clients',
      'pricing.from': 'starting at',
      'pricing.note': 'For a landing page or business profile site.',
      'pricing.f1': 'Landing page or business profile website',
      'pricing.f2': 'Custom, mobile-first, fast-loading design',
      'pricing.f3': 'Tidy copy in Indonesian or English',
      'pricing.f4': 'Help setting up your domain and professional email',
      'pricing.cta': 'Ask for a quote',
      'pricing.fine': 'Scope, page count, and custom requirements are agreed before the project starts. Domain and hosting are paid separately to their providers.',
      'contact.kicker': 'Contact',
      'contact.aside': 'Replies on weekdays',
      'contact.title': "Ready for a website that's <em>taken seriously?</em>",
      'contact.lead': "Tell me briefly about your business, what the site should achieve, and when you'd like to launch. No long brief needed; a few paragraphs will do.",
      'contact.emailLabel': 'Direct email',
      'contact.write': 'Write an email',
      'contact.copy': 'Copy email',
      'contact.copied': 'Copied!',
      'contact.copyStatus': 'Email copied: als.kresna@gmail.com',
      'contact.copyFail': "Automatic copy isn't available. Copy manually: als.kresna@gmail.com",
      'contact.metaReply': 'Replies on weekdays',
      'footer.noteLabel': 'Important note',
      'footer.note': 'All demos on this page are design concepts and not the official websites of the respective businesses; photos come from the public Instagram archives of each business. The four cards marked “Fictional concept” (PORTFOLIO CONCEPT) are fictional products, not demos for real businesses.',
      'footer.tagline': 'Independent web design for businesses that mean business.',
      'footer.available': 'Available for new projects',
      'footer.explore': 'Explore',
      'footer.contact': 'Contact',
      'footer.reply': 'Replies on weekdays',
      'footer.lang': 'Indonesian & English',
      'footer.credit': 'Designed and built in-house at Kresna Studio.',
      'footer.top': 'Back to top',
      'footer.navAria': 'Footer navigation'
    }
  };

  const root = document.documentElement;
  const qs = (selector, ctx = document) => ctx.querySelector(selector);
  const qsa = (selector, ctx = document) => Array.from(ctx.querySelectorAll(selector));

  const cards = qsa('.card');
  const visibleCountEl = qs('#visible-count');
  const emptyState = qs('#empty-state');
  const resetBtn = qs('#reset-filters');
  const menuToggle = qs('#menu-toggle');
  const mobileMenu = qs('#mobile-menu');
  const header = qs('#site-header');
  const copyBtn = qs('#copy-email');
  const copyLabel = qs('#copy-label');
  const copyStatus = qs('#copy-status');
  const copyIcon = qs('#copy-icon');
  const langBtns = qsa('.lang-btn');
  const groupBtns = qsa('[data-filter-group]');
  const catBtns = qsa('[data-filter-cat]');

  let currentLang = 'id';
  let filterGroup = 'all';
  let filterCat = 'all';
  let copied = false;
  let copyTimer = null;

  function readSavedLang() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === 'en' || value === 'id' ? value : null;
    } catch (err) {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* Storage can be unavailable (private mode, file://); the toggle still works for this visit. */
    }
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.id[key] || '';
  }

  function applyStaticTranslations() {
    const dict = I18N[currentLang];

    qsa('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (!(key in dict)) return;
      let value = dict[key];
      if (el.dataset.name) value = value.replace('{name}', el.dataset.name);
      el.innerHTML = value;
    });

    qsa('[data-i18n-aria]').forEach((el) => {
      const key = el.dataset.i18nAria;
      if (key in dict) el.setAttribute('aria-label', dict[key]);
    });

    qsa('[data-i18n-alt]').forEach((el) => {
      const key = el.dataset.i18nAlt;
      if (key in dict) el.setAttribute('alt', dict[key].replace('{name}', el.dataset.name || ''));
    });

    qsa('[data-i18n-content]').forEach((el) => {
      const key = el.dataset.i18nContent;
      if (key in dict) el.setAttribute('content', dict[key]);
    });

    document.title = dict['meta.title'];
    root.lang = currentLang;
    root.dataset.lang = currentLang;
  }

  /* ------------------------------------------------------------------ */
  /* Language                                                            */
  /* ------------------------------------------------------------------ */

  function updateCopyUI() {
    if (!copyBtn) return;
    copyBtn.classList.toggle('is-copied', copied);
    if (copyIcon) copyIcon.setAttribute('href', copied ? '#i-check' : '#i-copy');
    if (copyLabel) copyLabel.textContent = t(copied ? 'contact.copied' : 'contact.copy');
    if (copyStatus) copyStatus.textContent = copied ? t('contact.copyStatus') : '';
  }

  function updateMenuLabel() {
    if (!menuToggle) return;
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-label', t(open ? 'menu.close' : 'menu.open'));
  }

  function setLanguage(lang, persist) {
    currentLang = lang === 'en' ? 'en' : 'id';
    if (persist) saveLang(currentLang);
    applyStaticTranslations();
    langBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === currentLang));
    });
    updateCopyUI();
    updateMenuLabel();
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setLanguage(btn.dataset.lang, true);
    });
  });

  /* ------------------------------------------------------------------ */
  /* Mobile menu                                                         */
  /* ------------------------------------------------------------------ */

  function setMenu(open, returnFocus) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.hidden = !open;
    updateMenuLabel();
    if (!open && returnFocus) menuToggle.focus();
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenu(!isOpen, false);
    });

    header.addEventListener('click', (event) => {
      const link = event.target.closest('a');
      if (link && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false, false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false, true);
      }
    });

    document.addEventListener('click', (event) => {
      if (menuToggle.getAttribute('aria-expanded') !== 'true') return;
      if (event.target.closest('#site-header')) return;
      setMenu(false, false);
    });

    header.addEventListener('focusout', (event) => {
      if (menuToggle.getAttribute('aria-expanded') !== 'true') return;
      const next = event.relatedTarget;
      if (!next || !header.contains(next)) setMenu(false, false);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1080 && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false, false);
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Portfolio filters                                                   */
  /* ------------------------------------------------------------------ */

  function applyFilters() {
    let visible = 0;

    cards.forEach((card) => {
      const matchesGroup = filterGroup === 'all' || card.dataset.group === filterGroup;
      const matchesCat = filterCat === 'all' || card.dataset.cat === filterCat;
      const show = matchesGroup && matchesCat;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (visibleCountEl) visibleCountEl.textContent = String(visible);
    if (emptyState) emptyState.hidden = visible !== 0;
    if (resetBtn) resetBtn.hidden = !(filterGroup !== 'all' || filterCat !== 'all');

    groupBtns.forEach((btn) => {
      const active = btn.dataset.filterGroup === filterGroup;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    catBtns.forEach((btn) => {
      const cat = btn.dataset.filterCat;
      const active = cat === filterCat;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));

      /* Facet count: categories show how many cards match the selected region. */
      const countEl = qs('.chip-count', btn);
      if (countEl) {
        const count = cards.filter((card) => {
          const inGroup = filterGroup === 'all' || card.dataset.group === filterGroup;
          return inGroup && (cat === 'all' || card.dataset.cat === cat);
        }).length;
        countEl.textContent = String(count);
      }
    });
  }

  groupBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterGroup = btn.dataset.filterGroup;
      applyFilters();
    });
  });

  catBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterCat = btn.dataset.filterCat;
      applyFilters();
    });
  });

  function resetFilters() {
    filterGroup = 'all';
    filterCat = 'all';
    applyFilters();
    const allRegion = qs('[data-filter-group="all"]');
    if (allRegion) allRegion.focus();
  }

  qsa('[data-reset-filters]').forEach((btn) => {
    btn.addEventListener('click', resetFilters);
  });

  /* ------------------------------------------------------------------ */
  /* Copy email                                                          */
  /* ------------------------------------------------------------------ */

  function fallbackCopy(text) {
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.top = '-1000px';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.focus();
    helper.select();
    helper.setSelectionRange(0, text.length);
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    helper.remove();
    return ok;
  }

  async function handleCopyEmail() {
    if (!copyBtn) return;
    const email = copyBtn.dataset.email || EMAIL;
    let ok = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        ok = true;
      } catch (err) {
        ok = false;
      }
    }

    if (!ok) ok = fallbackCopy(email);

    if (!ok) {
      if (copyStatus) copyStatus.textContent = t('contact.copyFail');
      return;
    }

    copied = true;
    updateCopyUI();
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copied = false;
      updateCopyUI();
    }, 2600);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', handleCopyEmail);
  }

  /* ------------------------------------------------------------------ */
  /* Init                                                                */
  /* ------------------------------------------------------------------ */

  setLanguage(readSavedLang() || 'id', false);
  applyFilters();
  updateMenuLabel();
})();
