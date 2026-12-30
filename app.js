'use strict';

(() => {
  const { ZONES, PROPERTY_TYPES, FACILITIES, RENT_PRICE_RANGES, SALE_PRICE_RANGES, AREA_PRESETS, I18N } = window.SB_META;

  const ICONS = {
    search: '<svg class="sb-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    heart: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 20.5s-7.5-4.8-9.5-9.2C1.2 8.2 3.2 5 6.5 5c1.9 0 3.6 1 5.5 3 1.9-2 3.6-3 5.5-3 3.3 0 5.3 3.2 4 6.3-2 4.4-9.5 9.2-9.5 9.2z"/></svg>',
    heartFill: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.7-4.9-9.8-9.5C.9 8.3 3 5 6.4 5c2 0 3.7 1.1 5.6 3.1C13.9 6.1 15.6 5 17.6 5c3.4 0 5.5 3.3 4.2 6.5C19.7 16.1 12 21 12 21z"/></svg>',
    scale: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M5 7h14M3 14l2-7 2 7a3 3 0 0 1-4 0zm14 0 2-7 2 7a3 3 0 0 1-4 0z"/></svg>',
    train: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 10h14M9 14h.01M15 14h.01M8 21l2-4m6 4-2-4"/></svg>',
    bed: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 15h18M7 9V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2"/></svg>',
    bath: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3zM6 12V6a2 2 0 0 1 2-2h1"/></svg>',
    area: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    paw: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="9" r="1.6"/><circle cx="12" cy="7" r="1.6"/><circle cx="16.5" cy="9" r="1.6"/><path d="M12 12c-3 0-5 2.4-5 4.7 0 1.3 1 2.3 2.4 2.3h5.2c1.4 0 2.4-1 2.4-2.3 0-2.3-2-4.7-5-4.7z"/></svg>',
    smoke: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="14" width="14" height="4" rx="1"/><path d="M19 14v4M17 11c0-2 2-2 2-4s-2-2-2-4M21 11c0-2 1.5-2.5 1.5-4.5"/></svg>',
    globe: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/></svg>',
    wechat: '<svg class="sb-ico" viewBox="0 0 24 24" fill="currentColor"><path d="M9.5 4C5.4 4 2 6.8 2 10.3c0 2 1.1 3.7 2.8 4.9L4 17.6l2.7-1.3c.9.2 1.8.4 2.8.4.4 0 .7 0 1.1-.1-.2-.6-.3-1.2-.3-1.9 0-3.2 3-5.8 6.8-5.8.3 0 .5 0 .8.1C17.2 6.1 13.7 4 9.5 4zm-2.4 5a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm4.8 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2zM17 10.4c-3.2 0-5.8 2.1-5.8 4.8 0 2.7 2.6 4.8 5.8 4.8.7 0 1.5-.1 2.2-.3L21.4 21l-.6-2c1.2-.9 2-2.3 2-3.8 0-2.7-2.6-4.8-5.8-4.8zm-1.9 4.2a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7zm3.8 0a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7z"/></svg>',
    qr: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zm4 4h3v3h-3zm0-4h3m-7 7h3"/></svg>',
    copy: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    sliders: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/></svg>',
    lock: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    video: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/></svg>',
    pin: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>',
    home: '<svg class="sb-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10.5 9-7.5 9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
    check: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 7"/></svg>',
    snowflake: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 2v20M4.9 6.5l14.2 11M19.1 6.5L4.9 17.5M10 4l2 2 2-2M10 20l2-2 2 2"/></svg>',
    pine: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 6 10h3.5L5 17h14l-4.5-7H18L12 2zM12 17v5"/></svg>',
    music: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    gift: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>',
    sparkle: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4L12 2z"/></svg>',
    zoom: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg>',
    phoneDown: '<svg class="sb-ico sb-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M12 7.5v6m0 0-2.5-2.5M12 13.5l2.5-2.5M10.5 18h3"/></svg>'
  };

  const urlLang = new URLSearchParams(window.location.search).get('lang');
  const initialLang = ['zh', 'th', 'en'].includes(urlLang)
    ? urlLang
    : (localStorage.getItem('sb_lang') || ((navigator.language || '').toLowerCase().startsWith('th') ? 'th' : ((navigator.language || '').toLowerCase().startsWith('en') ? 'en' : 'zh')));

  const uaStr = navigator.userAgent || '';
  const isIosDevice = /iPhone|iPad|iPod/i.test(uaStr) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isInAppBrowser = /MicroMessenger|Line\/|FBAN|FBAV|Instagram/i.test(uaStr);
  const isStandaloneApp = () => (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  let deferredInstallPrompt = null;

  const state = {
    lang: initialLang,
    view: (!window.SB_STATIC_PUBLIC && window.location.pathname.startsWith('/admin')) ? 'admin' : 'public',
    settings: {
      brand_name: 'Serenity Bliss',
      wechat_id: 'SerenityBliss-46-',
      wechat_qr_image: '/images/wechat-qr.png',
      phone: '',
      line_id: '',
      rmb_rate: '0.205'
    },
    properties: [],
    isAdmin: false,
    adminTab: 'listings',
    adminQuery: '',
    adminStatusFilter: 'all',
    editingId: null,
    draftClone: null,
    formImages: [],
    uploading: false,
    saving: false,
    loginError: '',
    favorites: new Set(JSON.parse(localStorage.getItem('sb_favorites') || '[]')),
    favoritesOnly: false,
    compareIds: [],
    showCompareModal: false,
    filters: {
      deal: 'all',
      type: 'all',
      zone: 'all',
      priceRangeId: 'all',
      beds: 'all',
      baths: 0,
      minArea: '',
      maxArea: '',
      areaPresetId: 'all',
      pet: false,
      smoking: false,
      foreignQuota: false,
      facilities: [],
      q: '',
      sort: 'featured'
    },
    showAdvanced: false,
    detailId: null,
    detailImgIdx: 0,
    lightboxSrc: '',
    bookingMode: 'video',
    bookingDate: '',
    bookingNote: '',
    showWechatModal: false,
    showGiftModal: false,
    showInstallModal: false,
    installTab: isIosDevice ? 'ios' : 'android',
    isStandalone: isStandaloneApp(),
    xmasUserEnabled: (() => { try { const v = localStorage.getItem('sb_xmas_pref'); return v === null ? true : v === '1'; } catch { return true; } })(),
    snowEnabled: true,
    musicPlaying: false,
    wishIndex: 0,
    wechatContextCode: '',
    toastMsg: '',
    toastTimer: null
  };

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function t(key, vars = {}) {
    const dict = I18N[state.lang] || I18N.zh;
    let text = dict[key] ?? I18N.zh[key] ?? key;
    for (const [k, v] of Object.entries(vars)) text = text.replace(`{${k}}`, String(v));
    return text;
  }

  function getZoneLabel(zoneId, full = false) {
    const z = ZONES.find((x) => x.id === zoneId);
    if (!z) return zoneId;
    if (state.lang === 'zh') return full ? z.zhFull : z.zh;
    return z[state.lang] || z.zh;
  }

  function getTypeLabel(typeId) {
    const item = PROPERTY_TYPES.find((x) => x.id === typeId);
    return item ? item[state.lang] || item.zh : typeId;
  }

  function getFacilityLabel(facId) {
    const item = FACILITIES.find((x) => x.id === facId);
    return item ? item[state.lang] || item.zh : facId;
  }

  function getPropTitle(p) {
    return p[`title_${state.lang}`] || p.title_zh || p.title_th || p.title_en || p.code;
  }

  function getPropDesc(p) {
    return p[`desc_${state.lang}`] || p.desc_zh || p.desc_th || p.desc_en || '';
  }

  function getRmbRate() {
    const r = parseFloat(state.settings.rmb_rate);
    return Number.isFinite(r) && r > 0 ? r : 0.205;
  }

  function assetUrl(u) {
    if (!u) return './images/prop-condo-rama9.jpg';
    if (window.SB_ASSETS && window.SB_ASSETS[u]) return window.SB_ASSETS[u];
    return u.startsWith('/images/') ? '.' + u : u;
  }

  function getQrImageUrl() {
    return assetUrl(state.settings.wechat_qr_image || '/images/wechat-qr.png');
  }

  function formatThbRent(n) {
    if (!n) return '';
    return `฿${Number(n).toLocaleString('en-US')}${t('perMonth')}`;
  }

  function formatRmbRent(n) {
    if (!n) return '';
    return `≈ ¥${Math.round(Number(n) * getRmbRate()).toLocaleString('en-US')}${t('perMonth')}`;
  }

  function formatThbSale(n) {
    if (!n) return '';
    const val = Number(n);
    if (state.lang === 'zh') {
      if (val >= 100000000) return `${(val / 100000000).toFixed(2).replace(/\.?0+$/, '')}亿泰铢`;
      if (val >= 10000) return `${Math.round(val / 10000).toLocaleString('en-US')}万泰铢`;
      return `฿${val.toLocaleString('en-US')}`;
    }
    if (state.lang === 'th') {
      if (val >= 1000000) return `฿${(val / 1000000).toFixed(2).replace(/\.?0+$/, '')} ล้าน`;
      return `฿${val.toLocaleString('en-US')}`;
    }
    if (val >= 1000000) return `฿${(val / 1000000).toFixed(2).replace(/\.?0+$/, '')}M`;
    return `฿${val.toLocaleString('en-US')}`;
  }

  function formatRmbSale(n) {
    if (!n) return '';
    const rmb = Number(n) * getRmbRate();
    if (state.lang === 'zh') {
      if (rmb >= 10000) return `≈ ¥${(rmb / 10000).toFixed(1).replace(/\.0$/, '')}万`;
      return `≈ ¥${Math.round(rmb).toLocaleString('en-US')}`;
    }
    if (rmb >= 1000000) return `≈ ¥${(rmb / 1000000).toFixed(2).replace(/\.?0+$/, '')}M`;
    return `≈ ¥${Math.round(rmb).toLocaleString('en-US')}`;
  }

  function formatUnitPrice(p) {
    if (!p.area_sqm || p.area_sqm <= 0) return '';
    const useSale = state.filters.deal === 'sale' || p.deal_type === 'sale' || (!p.rent_price && p.sale_price);
    if (useSale && p.sale_price) {
      const thbPerSqm = Math.round(p.sale_price / p.area_sqm);
      const rmbPerSqm = Math.round(thbPerSqm * getRmbRate());
      return `฿${thbPerSqm.toLocaleString('en-US')}${t('perSqm')} (≈ ¥${rmbPerSqm.toLocaleString('en-US')}${t('perSqm')})`;
    }
    if (p.rent_price) {
      const thbPerSqm = Math.round(p.rent_price / p.area_sqm);
      return `฿${thbPerSqm.toLocaleString('en-US')}${t('perSqm')}${t('perMonth')}`;
    }
    return '';
  }

  function formatAreaText(p) {
    const parts = [];
    if (p.area_sqm > 0) parts.push(`${Number(p.area_sqm).toLocaleString('en-US')} ${t('sqmUnit')}`);
    if (p.land_sqwah > 0) {
      if (p.land_sqwah >= 400 && p.land_sqwah % 400 === 0) {
        parts.push(`${p.land_sqwah / 400} ${t('raiUnit')} / ${p.land_sqwah} ${t('sqwahUnit')}`);
      } else {
        parts.push(`${p.land_sqwah} ${t('sqwahUnit')}`);
      }
    }
    return parts.join(' · ') || '-';
  }

  function getStatusLabel(status) {
    return ({ available: t('statusAvailable'), rented: t('statusRented'), sold: t('statusSold'), hidden: t('statusHidden') })[status] || status;
  }

  function getDealLabel(dealType) {
    if (dealType === 'rent') return t('rentTag');
    if (dealType === 'sale') return t('saleTag');
    return t('bothTag');
  }

  function showToast(msg) {
    state.toastMsg = msg;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    let el = document.getElementById('sb-toast-el');
    if (!el) {
      el = document.createElement('div');
      el.id = 'sb-toast-el';
      el.className = 'sb-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    state.toastTimer = setTimeout(() => {
      state.toastMsg = '';
      if (el) el.remove();
    }, 2800);
  }

  async function copyText(text, toastMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(toastMsg);
    } catch {
      showToast(text);
    }
  }

  function getActivePriceRanges() {
    return state.filters.deal === 'sale' ? SALE_PRICE_RANGES : RENT_PRICE_RANGES;
  }

  function getVisibleProperties() {
    return state.properties.filter((p) => p.status !== 'hidden');
  }

  function getFilteredProperties() {
    const f = state.filters;
    const priceList = getActivePriceRanges();
    const priceRange = priceList.find((x) => x.id === f.priceRangeId) || priceList[0];
    const minArea = Number(f.minArea || 0);
    const maxArea = Number(f.maxArea || 0);
    const q = f.q.trim().toLowerCase();

    const filtered = getVisibleProperties().filter((p) => {
      if (state.favoritesOnly && !state.favorites.has(p.id)) return false;
      if (f.deal === 'rent' && p.deal_type !== 'rent' && p.deal_type !== 'both') return false;
      if (f.deal === 'sale' && p.deal_type !== 'sale' && p.deal_type !== 'both') return false;
      if (f.type !== 'all' && p.property_type !== f.type) return false;
      if (f.zone !== 'all' && p.zone !== f.zone) return false;

      if (priceRange && (priceRange.min > 0 || priceRange.max > 0)) {
        const cmp = f.deal === 'sale' ? p.sale_price : (p.rent_price || (f.deal === 'all' ? null : 0));
        if (!cmp) return false;
        if (priceRange.min > 0 && cmp < priceRange.min) return false;
        if (priceRange.max > 0 && cmp > priceRange.max) return false;
      }

      if (minArea > 0 && p.area_sqm < minArea) return false;
      if (maxArea > 0 && p.area_sqm > maxArea) return false;

      if (f.beds === 'studio' && p.bedrooms !== 0) return false;
      else if (f.beds === '4+' && p.bedrooms < 4) return false;
      else if (/^\d+$/.test(f.beds) && p.bedrooms !== Number(f.beds)) return false;

      if (f.baths > 0 && p.bathrooms < f.baths) return false;
      if (f.pet && !p.pet_friendly) return false;
      if (f.smoking && !p.smoking_allowed) return false;
      if (f.foreignQuota && !p.foreign_quota) return false;

      for (const fac of f.facilities) {
        if (!p.facilities.includes(fac)) return false;
      }

      if (q) {
        const zoneObj = ZONES.find((z) => z.id === p.zone);
        const zoneText = zoneObj ? `${zoneObj.zhFull} ${zoneObj.th} ${zoneObj.en}` : '';
        const hay = `${p.code} ${p.title_zh} ${p.title_th} ${p.title_en} ${p.desc_zh} ${p.desc_th} ${p.desc_en} ${p.transit} ${zoneText}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const getSortPrice = (p) => {
      if (f.deal === 'sale') return p.sale_price || Number.MAX_SAFE_INTEGER;
      return p.rent_price || p.sale_price || Number.MAX_SAFE_INTEGER;
    };

    if (f.sort === 'price_asc') filtered.sort((a, b) => getSortPrice(a) - getSortPrice(b));
    else if (f.sort === 'price_desc') filtered.sort((a, b) => getSortPrice(b) - getSortPrice(a));
    else if (f.sort === 'area_desc') filtered.sort((a, b) => b.area_sqm - a.area_sqm);
    else if (f.sort === 'newest') filtered.sort((a, b) => String(b.updated_at).localeCompare(String(a.updated_at)));
    else {
      filtered.sort((a, b) => {
        const sa = a.status === 'available' ? 0 : 1;
        const sb = b.status === 'available' ? 0 : 1;
        if (sa !== sb) return sa - sb;
        if (a.featured !== b.featured) return b.featured ? 1 : -1;
        return String(a.code).localeCompare(String(b.code));
      });
    }
    return filtered;
  }

  function countAdvancedFilters() {
    const f = state.filters;
    return (f.minArea || f.maxArea ? 1 : 0) + (f.baths > 0 ? 1 : 0) + f.facilities.length;
  }

  function buildActiveFilterPills() {
    const f = state.filters;
    const pills = [];
    if (state.favoritesOnly) pills.push({ key: 'fav', label: t('favoritesOnly') });
    if (f.deal !== 'all') pills.push({ key: 'deal', label: f.deal === 'rent' ? t('dealRent') : t('dealSale') });
    if (f.type !== 'all') pills.push({ key: 'type', label: getTypeLabel(f.type) });
    if (f.zone !== 'all') pills.push({ key: 'zone', label: getZoneLabel(f.zone) });
    if (f.priceRangeId !== 'all') {
      const pr = getActivePriceRanges().find((x) => x.id === f.priceRangeId);
      if (pr) pills.push({ key: 'price', label: pr[state.lang] || pr.zh });
    }
    if (f.beds !== 'all') pills.push({ key: 'beds', label: f.beds === 'studio' ? t('bedsStudio') : (f.beds === '4+' ? t('beds4Plus') : t('bedsN', { n: f.beds })) });
    if (f.baths > 0) pills.push({ key: 'baths', label: t('bathsN', { n: f.baths }) });
    if (f.minArea || f.maxArea) pills.push({ key: 'area', label: `${f.minArea || '0'}–${f.maxArea || '∞'} ${t('sqmUnit')}` });
    if (f.pet) pills.push({ key: 'pet', label: t('petFriendly') });
    if (f.smoking) pills.push({ key: 'smoking', label: t('smokingOk') });
    if (f.foreignQuota) pills.push({ key: 'foreignQuota', label: t('foreignQuota') });
    for (const fac of f.facilities) pills.push({ key: `fac:${fac}`, label: getFacilityLabel(fac) });
    if (f.q.trim()) pills.push({ key: 'q', label: `"${f.q.trim()}"` });
    return pills;
  }

  function resetAllFilters() {
    state.favoritesOnly = false;
    state.filters = {
      deal: 'all', type: 'all', zone: 'all', priceRangeId: 'all', beds: 'all', baths: 0,
      minArea: '', maxArea: '', areaPresetId: 'all', pet: false, smoking: false, foreignQuota: false,
      facilities: [], q: '', sort: 'featured'
    };
    render();
  }

  function isChristmasMode() {
    return Boolean(window.SB_CHRISTMAS_THEME) && state.xmasUserEnabled;
  }

  function renderSantaHatSvg() {
    if (!isChristmasMode()) return '';
    return `
      <svg class="sb-santa-hat" viewBox="0 0 36 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M5 22C7 11 16 4 27 8C24 12 24 16 25 21Z" fill="#a82430" stroke="#f7e4b6" stroke-width="0.9"/>
        <path d="M27 8C30 9.5 31.5 13 30 16" stroke="#a82430" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="30.5" cy="17.5" r="3.4" fill="#fffaf0" stroke="#e4d6b7" stroke-width="0.8"/>
        <rect x="3" y="20" width="23.5" height="6" rx="3" fill="#fffaf0" stroke="#e4d6b7" stroke-width="0.8"/>
      </svg>
    `;
  }

  function renderXmasRibbon() {
    if (!isChristmasMode()) return '';
    return `
      <div class="sb-xmas-ribbon" role="banner">
        <span class="sb-xmas-ribbon-star">${ICONS.pine}</span>
        <span>${esc(t('xmasRibbon'))}</span>
        ${getDaysToNewYear() > 0 ? `<span class="sb-xmas-countdown">${ICONS.sparkle} ${esc(t('countdownText', { d: getDaysToNewYear() }))}</span>` : ''}
        <span class="sb-xmas-ribbon-actions">
          <button type="button" class="sb-xmas-mini-btn gift" data-action="open-gift">
            <span class="sb-gift-wiggle">${ICONS.gift}</span>
            <span>${esc(t('giftBtnLabel'))}</span>
          </button>
          <button type="button" class="sb-xmas-mini-btn ${state.musicPlaying ? 'music-on' : ''}" data-action="toggle-music">
            ${ICONS.music}
            <span>${esc(state.musicPlaying ? t('musicOn') : t('musicOff'))}</span>
          </button>
          <button type="button" class="sb-xmas-mini-btn" data-action="toggle-snow">
            ${ICONS.snowflake}
            <span>${esc(state.snowEnabled ? t('snowOn') : t('snowOff'))}</span>
          </button>
          <button type="button" class="sb-xmas-mini-btn" data-action="toggle-xmas-theme">
            <span>${esc(t('xmasToggleOff'))}</span>
          </button>
        </span>
      </div>
    `;
  }

  function renderFairyLights() {
    if (!isChristmasMode()) return '';
    const colors = ['gold', 'ruby', 'cream', 'gold', 'pine', 'ruby', 'cream', 'gold', 'ruby', 'cream', 'pine', 'gold', 'ruby', 'cream', 'gold', 'ruby'];
    return `<div class="sb-xmas-lights" aria-hidden="true">${colors.map((c) => `<span class="sb-bulb ${c}"></span>`).join('')}</div>`;
  }

  function renderHangingOrnaments() {
    if (!isChristmasMode()) return '';
    return `
      <div class="sb-xmas-ornaments" aria-hidden="true">
        <svg class="sb-ornament o1" viewBox="0 0 40 110" fill="none">
          <line x1="20" y1="0" x2="20" y2="56" stroke="#f7e4b6" stroke-width="1.3"/>
          <rect x="15" y="54" width="10" height="6" rx="2" fill="#d8b05c"/>
          <circle cx="20" cy="78" r="18" fill="url(#sb-orb-red)" stroke="#f7e4b6" stroke-width="1.2"/>
          <path d="M12 73c4-5 12-5 16 0" stroke="rgba(255,244,214,0.65)" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M20 71l1.5 4.2 4.3 1.5-4.3 1.5L20 82.5l-1.5-4.3-4.3-1.5 4.3-1.5z" fill="#f7e4b6"/>
          <defs><radialGradient id="sb-orb-red" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#d44553"/><stop offset="100%" stop-color="#74151e"/></radialGradient></defs>
        </svg>
        <svg class="sb-ornament o2" viewBox="0 0 36 88" fill="none">
          <line x1="18" y1="0" x2="18" y2="42" stroke="#f7e4b6" stroke-width="1.2"/>
          <rect x="14" y="40" width="8" height="5" rx="1.5" fill="#f7e4b6"/>
          <circle cx="18" cy="60" r="15" fill="url(#sb-orb-gold)" stroke="#fff3d4" stroke-width="1"/>
          <circle cx="13" cy="55" r="3" fill="rgba(255,255,255,0.45)"/>
          <defs><radialGradient id="sb-orb-gold" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fcebc1"/><stop offset="100%" stop-color="#a88134"/></radialGradient></defs>
        </svg>
        <svg class="sb-ornament o3" viewBox="0 0 42 122" fill="none">
          <line x1="21" y1="0" x2="21" y2="66" stroke="#f7e4b6" stroke-width="1.3"/>
          <rect x="16" y="64" width="10" height="6" rx="2" fill="#f7e4b6"/>
          <circle cx="21" cy="88" r="19" fill="url(#sb-orb-gold2)" stroke="#fff3d4" stroke-width="1.2"/>
          <path d="M21 80l1.8 5 5 1.8-5 1.8-1.8 5-1.8-5-5-1.8 5-1.8z" fill="#8f222c"/>
          <defs><radialGradient id="sb-orb-gold2" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fff0ca"/><stop offset="100%" stop-color="#b48938"/></radialGradient></defs>
        </svg>
        <svg class="sb-ornament o4" viewBox="0 0 36 82" fill="none">
          <line x1="18" y1="0" x2="18" y2="38" stroke="#f7e4b6" stroke-width="1.2"/>
          <rect x="14" y="36" width="8" height="5" rx="1.5" fill="#d8b05c"/>
          <circle cx="18" cy="55" r="14" fill="url(#sb-orb-red2)" stroke="#f7e4b6" stroke-width="1"/>
          <circle cx="13" cy="50" r="2.8" fill="rgba(255,255,255,0.42)"/>
          <defs><radialGradient id="sb-orb-red2" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#db4d5b"/><stop offset="100%" stop-color="#78151f"/></radialGradient></defs>
        </svg>
      </div>
    `;
  }

  function renderSnowLayer() {
    return '';
  }

  function renderGlobalSnow() {
    if (!isChristmasMode() || !state.snowEnabled) return '';
    const flakes = [
      { l: 3, s: 13, d: 13, del: 0, t: 'snow', ch: '&#10052;' },
      { l: 9, s: 9, d: 17, del: 4.2, t: 'gold', ch: '&#10022;' },
      { l: 15, s: 15, d: 15, del: 2.1, t: 'snow', ch: '&#10053;' },
      { l: 22, s: 10, d: 19, del: 7.5, t: 'snow', ch: '&#10052;' },
      { l: 28, s: 8, d: 14, del: 1.4, t: 'gold', ch: '&#10022;' },
      { l: 34, s: 14, d: 16, del: 9.0, t: 'snow', ch: '&#10052;' },
      { l: 41, s: 11, d: 18, del: 5.3, t: 'snow', ch: '&#10053;' },
      { l: 48, s: 9, d: 15, del: 3.1, t: 'gold', ch: '&#10022;' },
      { l: 55, s: 15, d: 14, del: 8.2, t: 'snow', ch: '&#10052;' },
      { l: 61, s: 10, d: 19, del: 0.7, t: 'snow', ch: '&#10053;' },
      { l: 68, s: 12, d: 16, del: 6.4, t: 'gold', ch: '&#10022;' },
      { l: 74, s: 14, d: 13.5, del: 2.8, t: 'snow', ch: '&#10052;' },
      { l: 81, s: 9, d: 17.5, del: 10.1, t: 'snow', ch: '&#10053;' },
      { l: 87, s: 13, d: 14.5, del: 4.9, t: 'gold', ch: '&#10022;' },
      { l: 93, s: 11, d: 16, del: 1.9, t: 'snow', ch: '&#10052;' },
      { l: 97, s: 14, d: 18, del: 7.0, t: 'snow', ch: '&#10053;' }
    ];
    return `<div class="sb-snow-global" aria-hidden="true">${flakes.map((f) =>
      `<span class="sb-flake ${f.t}" style="left:${f.l}%;font-size:${f.s}px;animation-duration:${f.d}s;animation-delay:-${f.del}s;">${f.ch}</span>`
    ).join('')}</div>`;
  }

  function renderWinterFooterSkyline() {
    if (!isChristmasMode()) return '';
    return `
      <svg class="sb-winter-skyline" viewBox="0 0 1200 70" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M0 58 Q180 28 380 48 T820 42 T1200 50 L1200 70 L0 70 Z" fill="#233822" opacity="0.55"/>
        <path d="M0 64 Q260 36 560 54 T1020 44 T1200 58 L1200 70 L0 70 Z" fill="#1b2d1a"/>
        <g fill="#2b4529">
          <polygon points="95,18 81,46 109,46"/><polygon points="95,30 77,58 113,58"/>
          <polygon points="130,28 119,52 141,52"/><polygon points="130,38 116,61 144,61"/>
          <polygon points="1040,14 1024,44 1056,44"/><polygon points="1040,28 1020,57 1060,57"/>
          <polygon points="1082,26 1070,50 1094,50"/><polygon points="1082,36 1067,60 1097,60"/>
          <polygon points="610,26 599,50 621,50"/><polygon points="610,36 596,60 624,60"/>
        </g>
        <g fill="#f7e4b6">
          <circle cx="95" cy="16" r="2.6"/><circle cx="91" cy="36" r="1.6"/><circle cx="101" cy="44" r="1.6"/>
          <circle cx="1040" cy="12" r="2.8"/><circle cx="1034" cy="34" r="1.7"/><circle cx="1047" cy="44" r="1.7"/>
          <circle cx="610" cy="24" r="2.2"/><circle cx="130" cy="26" r="1.8"/><circle cx="1082" cy="24" r="1.8"/>
        </g>
        <g fill="#e04856">
          <circle cx="98" cy="30" r="1.6"/><circle cx="88" cy="47" r="1.6"/>
          <circle cx="1044" cy="27" r="1.8"/><circle cx="1032" cy="48" r="1.7"/>
        </g>
      </svg>
    `;
  }

  function renderGiftModal() {
    if (!state.showGiftModal) return '';
    return `
      <div class="sb-modal-backdrop" data-action="close-gift-backdrop">
        <div class="sb-modal compact" role="dialog" aria-modal="true" data-stop="1">
          <div class="sb-gift-modal-head">
            <button class="sb-close-btn" data-action="close-gift" aria-label="Close">&times;</button>
            <div style="display:inline-flex;align-items:center;justify-content:center;width:54px;height:54px;border-radius:50%;background:rgba(247,228,182,0.18);border:1.5px solid rgba(247,228,182,0.6);color:#f7e4b6;margin:0 auto 10px;">
              ${ICONS.gift}
            </div>
            <h2 style="margin:0 0 4px;font-size:18px;color:#fff8ea;">${esc(t('giftModalTitle'))}</h2>
            <div style="font-size:12.5px;color:#f7e4b6;">SERENITY BLISS · HOLIDAY VIP PASS</div>
          </div>
          <div class="sb-modal-body" style="text-align:center;">
            <p style="margin:0;font-size:13px;color:var(--sb-muted);">${esc(t('giftModalSub'))}</p>
            <div class="sb-perk-list">
              <div class="sb-perk-item">
                <div class="sb-perk-icon">${ICONS.pin}</div>
                <div>
                  <div style="font-size:13.5px;font-weight:700;color:var(--sb-forest-dark);">${esc(t('perk1Title'))}</div>
                  <div style="font-size:12px;color:var(--sb-muted);">${esc(t('perk1Sub'))}</div>
                </div>
              </div>
              <div class="sb-perk-item">
                <div class="sb-perk-icon">${ICONS.video}</div>
                <div>
                  <div style="font-size:13.5px;font-weight:700;color:var(--sb-forest-dark);">${esc(t('perk2Title'))}</div>
                  <div style="font-size:12px;color:var(--sb-muted);">${esc(t('perk2Sub'))}</div>
                </div>
              </div>
              <div class="sb-perk-item">
                <div class="sb-perk-icon">${ICONS.sparkle}</div>
                <div>
                  <div style="font-size:13.5px;font-weight:700;color:var(--sb-forest-dark);">${esc(t('perk3Title'))}</div>
                  <div style="font-size:12px;color:var(--sb-muted);">${esc(t('perk3Sub'))}</div>
                </div>
              </div>
            </div>
            <button type="button" class="sb-btn sb-btn-wechat" style="width:100%;" data-action="claim-gift">
              ${ICONS.gift} ${esc(t('giftClaimBtn'))}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderInstallModal() {
    if (!state.showInstallModal) return '';
    const isIosTab = state.installTab === 'ios';
    const steps = isIosTab
      ? [t('pwaIosStep1'), t('pwaIosStep2'), t('pwaIosStep3')]
      : [t('pwaAndStep1'), t('pwaAndStep2'), t('pwaAndStep3')];
    return `
      <div class="sb-modal-backdrop" data-action="close-install-backdrop">
        <div class="sb-modal compact" role="dialog" aria-modal="true" data-stop="1">
          <div class="sb-pwa-modal-head">
            <button class="sb-close-btn" data-action="close-install" aria-label="Close">&times;</button>
            <div class="sb-pwa-icon-showcase">
              <img src="${esc(assetUrl('/images/icon-192.png'))}" alt="Serenity Bliss App Icon" />
            </div>
            <h2 style="margin:0 0 4px;font-size:18px;color:#fff8ea;">${esc(t('pwaModalTitle'))}</h2>
            <div style="font-size:12.2px;color:rgba(247,228,182,0.92);">${esc(t('pwaModalSub'))}</div>
          </div>
          <div class="sb-modal-body" style="text-align:center;">
            ${isInAppBrowser ? `<div class="sb-pwa-warn">${esc(t('pwaInAppWarn'))}</div>` : ''}
            ${deferredInstallPrompt ? `
              <button type="button" class="sb-btn sb-btn-wechat" style="width:100%;margin-bottom:10px;" data-action="trigger-native-install">
                ${ICONS.phoneDown} ${esc(t('pwaNativeBtn'))}
              </button>
            ` : ''}
            <div class="sb-pwa-tabs" role="tablist">
              <button type="button" class="sb-pwa-tab ${isIosTab ? 'active' : ''}" data-action="set-install-tab" data-tab="ios">${esc(t('pwaTabIos'))}</button>
              <button type="button" class="sb-pwa-tab ${!isIosTab ? 'active' : ''}" data-action="set-install-tab" data-tab="android">${esc(t('pwaTabAndroid'))}</button>
            </div>
            <div class="sb-pwa-steps">
              ${steps.map((s, idx) => `
                <div class="sb-pwa-step">
                  <span class="sb-pwa-step-num">${idx + 1}</span>
                  <span>${esc(s)}</span>
                </div>
              `).join('')}
            </div>
            <button type="button" class="sb-btn sb-btn-outline" style="width:100%;" data-action="copy-app-link">
              ${ICONS.copy} ${esc(t('pwaCopyLinkBtn'))}
            </button>
          </div>
        </div>
      </div>
    `;
  }



  /* iOS/WeChat-Safe Polyphonic HTML5 <audio> Christmas Music Box (In-Memory 16-bit WAV, Zero External Files) */
  let xmasAudioEl = null;
  let xmasAudioUrl = '';

  function buildChristmasWavUrl() {
    if (xmasAudioUrl) return xmasAudioUrl;
    const sampleRate = 22050;
    const bpm = 128;
    const beatSec = 60 / bpm;

    const N = {
      C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
      C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00
    };

    const events = [];
    let tBeat = 0;
    const addMel = (melody) => {
      for (const [note, dur, chord] of melody) {
        if (note) events.push([tBeat, Math.max(dur * 1.3, 0.8), note, 0.42]);
        if (chord) {
          for (const cn of chord) events.push([tBeat, Math.max(dur * 1.8, 1.5), cn, 0.14]);
        }
        tBeat += dur;
      }
    };

    // Part 1: We Wish You a Merry Christmas
    addMel([
      [N.G4, 1],
      [N.C5, 1, [N.C4, N.E4]], [N.C5, 0.5], [N.D5, 0.5], [N.C5, 0.5], [N.B4, 0.5],
      [N.A4, 1, [N.F4, N.A4]], [N.A4, 1], [N.A4, 1],
      [N.D5, 1, [N.D4, N.G4]], [N.D5, 0.5], [N.E5, 0.5], [N.D5, 0.5], [N.C5, 0.5],
      [N.B4, 1, [N.G4, N.B4]], [N.G4, 1], [N.G4, 1],
      [N.E5, 1, [N.C4, N.G4]], [N.E5, 0.5], [N.F5, 0.5], [N.E5, 0.5], [N.D5, 0.5],
      [N.C5, 1, [N.F4, N.A4]], [N.A4, 1], [N.G4, 0.5], [N.G4, 0.5],
      [N.A4, 1, [N.D4, N.F4]], [N.D5, 1, [N.G4, N.B4]], [N.B4, 1],
      [N.C5, 2.5, [N.C4, N.E4, N.G4]], [0, 0.5]
    ]);

    // Part 2: Jingle Bells Chorus
    addMel([
      [N.E5, 1, [N.C4, N.G4]], [N.E5, 1], [N.E5, 2],
      [N.E5, 1, [N.C4, N.G4]], [N.E5, 1], [N.E5, 2],
      [N.E5, 1, [N.C4, N.E4]], [N.G5, 1], [N.C5, 1.5], [N.D5, 0.5],
      [N.E5, 3, [N.C4, N.E4, N.G4]], [0, 1],
      [N.F5, 1, [N.F4, N.A4]], [N.F5, 1], [N.F5, 1.5], [N.F5, 0.5],
      [N.F5, 1, [N.C4, N.G4]], [N.E5, 1], [N.E5, 1], [N.E5, 0.5], [N.E5, 0.5],
      [N.G5, 1, [N.G4, N.B4]], [N.G5, 1], [N.F5, 1], [N.D5, 1],
      [N.C5, 3, [N.C4, N.E4, N.G4]], [0, 1]
    ]);

    const totalSec = tBeat * beatSec + 1.2;
    const numSamples = Math.floor(totalSec * sampleRate);
    const mix = new Float32Array(numSamples);

    for (const [startB, durB, freq, amp] of events) {
      const startSample = Math.floor(startB * beatSec * sampleRate);
      const lenSamples = Math.min(Math.floor((durB * beatSec + 0.9) * sampleRate), numSamples - startSample);
      const w1 = 2 * Math.PI * freq / sampleRate;
      const w2 = 2 * Math.PI * (freq * 2) / sampleRate;
      const w3 = 2 * Math.PI * (freq * 3) / sampleRate;
      for (let i = 0; i < lenSamples; i++) {
        const tSec = i / sampleRate;
        const attack = tSec < 0.008 ? (tSec / 0.008) : 1;
        const decay = Math.exp(-tSec * 3.1);
        const bell = Math.sin(w1 * i) * 0.72 + Math.sin(w2 * i) * 0.22 * Math.exp(-tSec * 5.5) + Math.sin(w3 * i) * 0.08 * Math.exp(-tSec * 9.0);
        mix[startSample + i] += bell * attack * decay * amp;
      }
    }

    const delaySamples = Math.floor(0.24 * sampleRate);
    for (let i = delaySamples; i < numSamples; i++) {
      mix[i] += mix[i - delaySamples] * 0.22;
    }

    let peak = 0.001;
    for (let i = 0; i < numSamples; i++) {
      const a = Math.abs(mix[i]);
      if (a > peak) peak = a;
    }
    const norm = Math.min(0.88 / peak, 1.35);

    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);
    const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };
    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, numSamples * 2, true);
    let offset = 44;
    for (let i = 0; i < numSamples; i++) {
      const clamped = Math.max(-1, Math.min(1, mix[i] * norm));
      view.setInt16(offset, Math.round(clamped * 32767), true);
      offset += 2;
    }

    const blob = new Blob([buffer], { type: 'audio/wav' });
    xmasAudioUrl = URL.createObjectURL(blob);
    return xmasAudioUrl;
  }

  function stopMusicBox() {
    state.musicPlaying = false;
    if (xmasAudioEl) {
      try { xmasAudioEl.pause(); xmasAudioEl.currentTime = 0; } catch {}
    }
  }

  function toggleMusicBox() {
    if (state.musicPlaying) {
      stopMusicBox();
      showToast(t('musicStopped'));
      render();
      return;
    }
    try {
      const wavUrl = buildChristmasWavUrl();
      if (!xmasAudioEl) {
        xmasAudioEl = new Audio(wavUrl);
        xmasAudioEl.loop = true;
        xmasAudioEl.volume = 0.8;
        xmasAudioEl.setAttribute('playsinline', '');
      }
      const p = xmasAudioEl.play();
      state.musicPlaying = true;
      showToast(t('musicStarted'));
      render();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          state.musicPlaying = false;
          render();
        });
      }
    } catch {
      state.musicPlaying = false;
      render();
    }
  }

  function spawnSparkles(x, y, count = 8) {
    if (!isChristmasMode()) return;
    const glyphs = ['✦', '❄', '✧', '★'];
    const colors = ['#f7e4b6', '#d8ae5d', '#ffffff', '#e46370'];
    for (let i = 0; i < count; i++) {
      const sp = document.createElement('span');
      sp.className = 'sb-pop-spark';
      sp.textContent = glyphs[i % glyphs.length];
      sp.style.left = x + 'px';
      sp.style.top = y + 'px';
      sp.style.color = colors[i % colors.length];
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 26 + Math.random() * 44;
      sp.style.setProperty('--dx', Math.round(Math.cos(angle) * dist) + 'px');
      sp.style.setProperty('--dy', Math.round(Math.sin(angle) * dist - 14) + 'px');
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 760);
    }
  }

  function getDaysToNewYear() {
    const now = new Date();
    const target = new Date(2027, 0, 1);
    const diff = Math.ceil((target.getTime() - now.getTime()) / 86400000);
    return diff > 0 && diff <= 31 ? diff : 0;
  }

  function renderSantaSleigh() {
    if (!isChristmasMode()) return '';
    return `
      <div class="sb-sleigh-track" aria-hidden="true">
        <svg class="sb-sleigh-runner" viewBox="0 0 240 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Sparkle Trail -->
          <circle cx="10" cy="34" r="1.8" fill="#f7e4b6" opacity="0.55"/>
          <circle cx="24" cy="29" r="2.2" fill="#f7e4b6" opacity="0.7"/>
          <circle cx="38" cy="36" r="1.5" fill="#fff7e2" opacity="0.8"/>
          <!-- Sleigh + Santa Silhouette -->
          <path d="M52 38 C56 44 86 44 96 36 L101 27 C95 31 85 33 76 32 L72 22 C66 23 61 28 57 32 Z" fill="#f7e4b6"/>
          <path d="M49 44 C64 47 92 46 105 39" stroke="#f7e4b6" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="71" cy="18" r="4.5" fill="#f7e4b6"/>
          <path d="M67 15 L74 10 L77 15 Z" fill="#d94553"/>
          <circle cx="78" cy="10" r="1.6" fill="#fffaf0"/>
          <!-- Reins -->
          <path d="M98 30 Q126 33 152 27 M98 30 Q148 31 198 25" stroke="#f7e4b6" stroke-width="1" opacity="0.7"/>
          <!-- Reindeer 1 -->
          <g fill="#f7e4b6">
            <ellipse cx="148" cy="31" rx="11" ry="5.5"/>
            <path d="M156 29 L163 20 L169 22 L162 30 Z"/>
            <path d="M162 20 L160 13 M162 16 L165 14 M165 20 L168 14" stroke="#f7e4b6" stroke-width="1.3" stroke-linecap="round"/>
            <path d="M141 35 L136 44 M146 35 L145 45 M153 35 L157 44 M156 34 L163 42" stroke="#f7e4b6" stroke-width="1.7" stroke-linecap="round"/>
          </g>
          <!-- Reindeer 2 (Rudolph with glowing red nose!) -->
          <g fill="#f7e4b6">
            <ellipse cx="198" cy="27" rx="11.5" ry="5.8"/>
            <path d="M206 25 L214 16 L221 18 L212 26 Z"/>
            <path d="M213 16 L211 9 M213 12 L216 10 M216 16 L220 10" stroke="#f7e4b6" stroke-width="1.3" stroke-linecap="round"/>
            <path d="M191 31 L186 40 M196 31 L195 41 M203 31 L208 40 M207 30 L214 38" stroke="#f7e4b6" stroke-width="1.7" stroke-linecap="round"/>
            <circle cx="222" cy="18.5" r="2.4" fill="#ff4d5e"/>
          </g>
        </svg>
      </div>
    `;
  }

  function renderWechatBowSvg() {
    if (!isChristmasMode()) return '';
    return `
      <svg class="sb-wechat-bow" viewBox="0 0 44 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M22 15 C14 5 4 7 6 15 C8 21 16 19 22 16 Z" fill="#a82430" stroke="#f7e4b6" stroke-width="1"/>
        <path d="M22 15 C30 5 40 7 38 15 C36 21 28 19 22 16 Z" fill="#b82936" stroke="#f7e4b6" stroke-width="1"/>
        <path d="M20 17 L11 31 L16 28 L21 20 Z" fill="#8f1e28"/>
        <path d="M24 17 L33 31 L28 28 L23 20 Z" fill="#8f1e28"/>
        <circle cx="22" cy="16" r="4" fill="#d8ae5d" stroke="#fff4d6" stroke-width="1"/>
      </svg>
    `;
  }

  function renderSearchSnowCap() {
    if (!isChristmasMode()) return '';
    return `
      <svg class="sb-search-snowcap" viewBox="0 0 600 18" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M0 10 Q18 2 38 9 T82 8 T126 10 Q144 4 162 11 L162 15 L0 15 Z" fill="#ffffff" opacity="0.96"/>
        <path d="M440 11 Q465 3 492 9 T546 7 T600 11 L600 15 L440 15 Z" fill="#ffffff" opacity="0.96"/>
      </svg>
      <svg class="sb-search-holly" viewBox="0 0 44 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M22 16 C16 8 7 8 4 14 C10 16 14 21 21 18 Z" fill="#2f5a2e" stroke="#f7e4b6" stroke-width="0.8"/>
        <path d="M22 16 C28 8 37 8 40 14 C34 16 30 21 23 18 Z" fill="#3a6b38" stroke="#f7e4b6" stroke-width="0.8"/>
        <circle cx="22" cy="16" r="3.2" fill="#b62b38"/>
        <circle cx="18.5" cy="19.5" r="2.7" fill="#99222d"/>
        <circle cx="25.5" cy="19.5" r="2.7" fill="#c93341"/>
        <circle cx="21" cy="14.8" r="0.9" fill="#ffd8dc"/>
      </svg>
    `;
  }

  function renderCuteSnowman() {
    if (!isChristmasMode()) return '';
    return `
      <button type="button" class="sb-xmas-snowman" data-action="tap-snowman" title="${esc(t('snowmanTooltip'))}" aria-label="${esc(t('snowmanTooltip'))}">
        <svg viewBox="0 0 70 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Bottom Body -->
          <circle cx="35" cy="56" r="19" fill="#fffdf8" stroke="#d8cfc0" stroke-width="1.6"/>
          <!-- Buttons -->
          <circle cx="35" cy="51" r="2" fill="#3a5336"/>
          <circle cx="35" cy="59" r="2" fill="#3a5336"/>
          <!-- Twig Arms -->
          <path d="M18 50 L6 42 M11 45 L9 39" stroke="#7a5436" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M52 50 L63 41 M58 45 L61 38" stroke="#7a5436" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Tiny Golden Star in Hand -->
          <path d="M63 34 l1.6 4 4.2 1.4-4.2 1.4-1.6 4-1.6-4-4.2-1.4 4.2-1.4z" fill="#e5b85c"/>
          <!-- Head -->
          <circle cx="35" cy="30" r="13" fill="#fffdf8" stroke="#d8cfc0" stroke-width="1.6"/>
          <!-- Rosy Cheeks -->
          <circle cx="27.5" cy="32" r="2.3" fill="#f3a8b0" opacity="0.7"/>
          <circle cx="42.5" cy="32" r="2.3" fill="#f3a8b0" opacity="0.7"/>
          <!-- Eyes -->
          <circle cx="30.5" cy="27.5" r="1.7" fill="#1f281e"/>
          <circle cx="39.5" cy="27.5" r="1.7" fill="#1f281e"/>
          <!-- Cute Carrot Nose -->
          <path d="M35 29.5 L42.5 31.5 L35 33 Z" fill="#e67e36"/>
          <!-- Smile -->
          <path d="M31 35 Q35 38 39 35" stroke="#1f281e" stroke-width="1.4" stroke-linecap="round"/>
          <!-- Velvet Burgundy Scarf -->
          <rect x="22" y="39" width="26" height="5.5" rx="2.7" fill="#99222d" stroke="#f7e4b6" stroke-width="0.9"/>
          <path d="M40 43 L45 54 L39 55 L36 44 Z" fill="#b62b38" stroke="#f7e4b6" stroke-width="0.8"/>
          <!-- Luxury Mini Top Hat -->
          <rect x="21" y="17.5" width="28" height="3.5" rx="1.7" fill="#223420"/>
          <rect x="25.5" y="7" width="19" height="11" rx="2" fill="#223420"/>
          <rect x="25.5" y="14.5" width="19" height="3" fill="#99222d"/>
          <circle cx="41" cy="16" r="1.5" fill="#f7e4b6"/>
        </svg>
      </button>
    `;
  }

  function renderHeader() {
    return `
      <header class="sb-header">
        <div class="sb-container sb-header-inner">
          <button class="sb-brand" data-action="go-home" aria-label="Serenity Bliss Home">
            <span class="sb-logo-wrap">${renderSantaHatSvg()}<img class="sb-brand-logo" src="${esc(assetUrl('/images/logo-cream.png'))}" alt="Serenity Bliss" /></span>
            <span class="sb-brand-divider"></span>
            <span class="sb-brand-sub">BANGKOK PRIVATE REALTY</span>
          </button>

          <div class="sb-header-actions">
            ${!state.isStandalone && state.view === 'public' ? `
              <button class="sb-nav-btn sb-pwa-nav-btn" data-action="open-install" title="${esc(t('pwaBtnShort'))}">
                ${ICONS.phoneDown}
                <span class="sb-hide-xs">${esc(t('pwaBtnShort'))}</span>
              </button>
            ` : ''}
            ${window.SB_CHRISTMAS_THEME !== false ? `
              <button class="sb-nav-btn sb-xmas-toggle-nav ${state.xmasUserEnabled ? '' : 'is-off'}" data-action="toggle-xmas-theme" title="${esc(state.xmasUserEnabled ? t('xmasToggleOff') : t('xmasToggleOn'))}">
                ${ICONS.pine}
                <span class="sb-hide-xs">${esc(state.xmasUserEnabled ? t('xmasToggleOn') : t('xmasToggleOff'))}</span>
              </button>
            ` : ''}
            <div class="sb-lang-switch" role="group" aria-label="Language">
              <button class="sb-lang-btn ${state.lang === 'zh' ? 'active' : ''}" data-action="set-lang" data-lang="zh">中文</button>
              <button class="sb-lang-btn ${state.lang === 'th' ? 'active' : ''}" data-action="set-lang" data-lang="th">ไทย</button>
              <button class="sb-lang-btn ${state.lang === 'en' ? 'active' : ''}" data-action="set-lang" data-lang="en">EN</button>
            </div>

            ${state.view === 'public' ? `
              <button class="sb-nav-btn sb-hide-xs ${state.favoritesOnly ? 'active-pill' : ''}" data-action="toggle-fav-view" title="${esc(t('favoritesOnly'))}">
                ${state.favoritesOnly ? ICONS.heartFill : ICONS.heart}
                ${state.favorites.size > 0 ? `<span class="sb-count-dot">${state.favorites.size}</span>` : ''}
              </button>
              <button class="sb-nav-btn wechat sb-hide-xs" data-action="open-wechat">
                ${ICONS.wechat}
                <span>${esc(t('contactWechat'))}</span>
              </button>
              ${window.SB_STATIC_PUBLIC ? '' : `<button class="sb-nav-btn" data-action="go-admin">${ICONS.lock}<span>${esc(t('adminBtn'))}</span></button>`}
            ` : `
              <button class="sb-nav-btn wechat" data-action="go-home">${esc(t('backToSite'))}</button>
            `}
          </div>
        </div>
      </header>
    `;
  }

  function renderHeroMosaic() {
    const visible = getVisibleProperties();
    const picks = [
      visible.find((p) => p.code === 'SB-2606') || visible[0],
      visible.find((p) => p.code === 'SB-2608') || visible[1],
      visible.find((p) => p.code === 'SB-2602') || visible[2]
    ].filter(Boolean);
    if (!picks.length) return '';

    return `
      <div class="sb-hero-mosaic" aria-label="Featured Residences">
        ${picks.map((p, i) => {
          const cover = assetUrl((p.images && p.images[0]) || '/images/prop-condo-rama9.jpg');
          const priceStr = p.rent_price ? formatThbRent(p.rent_price) : formatThbSale(p.sale_price);
          return `
            <div class="sb-mosaic-tile ${i === 0 ? 'wide' : ''}" data-action="open-detail" data-id="${esc(p.id)}">
              <img src="${esc(cover)}" alt="${esc(getPropTitle(p))}" />
              ${i === 0 ? `<span class="sb-mosaic-tag">${esc(t('spotlightTag'))} · ${esc(p.code)}</span>` : `<span class="sb-mosaic-tag">${esc(getZoneLabel(p.zone))}</span>`}
              <div class="sb-mosaic-scrim">
                <div class="sb-mosaic-price">${esc(priceStr)}</div>
                <div class="sb-mosaic-sub">${esc(getPropTitle(p))}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderPriceBlock(p, showUnit = false) {
    const showSalePrimary = state.filters.deal === 'sale' || p.deal_type === 'sale';
    const unitText = showUnit ? formatUnitPrice(p) : '';
    if (showSalePrimary && p.sale_price) {
      return `
        <div class="sb-price-block">
          <div class="sb-price-row">
            <span class="sb-price-main">${esc(formatThbSale(p.sale_price))}</span>
            <span class="sb-price-rmb">${esc(formatRmbSale(p.sale_price))}</span>
          </div>
          ${p.rent_price ? `<div class="sb-price-secondary">${esc(t('rentTag'))}: ${esc(formatThbRent(p.rent_price))} (${esc(formatRmbRent(p.rent_price))})</div>` : ''}
          ${unitText ? `<div class="sb-price-secondary">${esc(t('unitPriceLabel'))}: ${esc(unitText)}</div>` : ''}
        </div>
      `;
    }
    return `
      <div class="sb-price-block">
        ${p.rent_price ? `
          <div class="sb-price-row">
            <span class="sb-price-main">${esc(formatThbRent(p.rent_price))}</span>
            <span class="sb-price-rmb">${esc(formatRmbRent(p.rent_price))}</span>
          </div>
        ` : ''}
        ${p.sale_price ? `
          <div class="${p.rent_price ? 'sb-price-secondary' : 'sb-price-row'}">
            ${p.rent_price
              ? `${esc(t('saleTag'))}: ${esc(formatThbSale(p.sale_price))} (${esc(formatRmbSale(p.sale_price))})`
              : `<span class="sb-price-main">${esc(formatThbSale(p.sale_price))}</span><span class="sb-price-rmb">${esc(formatRmbSale(p.sale_price))}</span>`}
          </div>
        ` : ''}
        ${unitText ? `<div class="sb-price-secondary">${esc(t('unitPriceLabel'))}: ${esc(unitText)}</div>` : ''}
      </div>
    `;
  }

  function renderCard(p) {
    const cover = assetUrl((p.images && p.images[0]) || '/images/prop-condo-rama9.jpg');
    const isFav = state.favorites.has(p.id);
    const isCompared = state.compareIds.includes(p.id);
    const isClosed = p.status === 'rented' || p.status === 'sold';

    const specs = [];
    if (p.property_type === 'condo' || p.property_type === 'house') {
      specs.push(`${ICONS.bed} ${p.bedrooms === 0 ? esc(t('bedsStudio')) : `${p.bedrooms}${esc(t('bedUnit'))}`}`);
      if (p.bathrooms > 0) specs.push(`${ICONS.bath} ${p.bathrooms}${esc(t('bathUnit'))}`);
    } else if (p.property_type === 'office' && p.bathrooms > 0) {
      specs.push(`${ICONS.bath} ${p.bathrooms}${esc(t('bathUnit'))}`);
    }
    if (p.area_sqm > 0) specs.push(`${ICONS.area} ${Number(p.area_sqm).toLocaleString('en-US')}${esc(t('sqmUnit'))}`);
    if (p.land_sqwah > 0) specs.push(`${p.land_sqwah}${esc(t('sqwahUnit'))}`);

    const tags = [];
    if (p.pet_friendly) tags.push(`<span class="sb-micro-tag pet">${ICONS.paw} ${esc(t('petAllowedShort'))}</span>`);
    if (p.smoking_allowed) tags.push(`<span class="sb-micro-tag smoke">${ICONS.smoke} ${esc(t('smokingAllowedShort'))}</span>`);
    if (p.foreign_quota) tags.push(`<span class="sb-micro-tag quota">${ICONS.globe} ${esc(t('foreignQuota'))}</span>`);
    for (const fac of (p.facilities || []).slice(0, 2)) {
      tags.push(`<span class="sb-micro-tag">${esc(getFacilityLabel(fac))}</span>`);
    }

    const showCardUnit = p.deal_type === 'sale' || p.property_type === 'land' || p.property_type === 'office';

    return `
      <article class="sb-card" data-action="open-detail" data-id="${esc(p.id)}">
        <div class="sb-card-media">
          <img class="sb-card-img" src="${esc(cover)}" alt="${esc(getPropTitle(p))}" loading="lazy" />
          <div class="sb-card-top-badges">
            <span class="sb-badge ${p.deal_type === 'sale' ? 'sb-badge-gold' : 'sb-badge-forest'}">${esc(getDealLabel(p.deal_type))}</span>
            <span class="sb-badge sb-badge-cream">${esc(getTypeLabel(p.property_type))}</span>
            ${isClosed ? `<span class="sb-badge sb-badge-closed">${esc(getStatusLabel(p.status))}</span>` : ''}
          </div>
          <div class="sb-card-top-actions">
            <button class="sb-icon-circle ${isCompared ? 'compared' : ''}" data-action="toggle-compare" data-id="${esc(p.id)}" title="${esc(t('compareBtn'))}">
              ${ICONS.scale}
              <span>${esc(isCompared ? t('comparedBtn') : t('compareBtn'))}</span>
            </button>
            <button class="sb-icon-circle ${isFav ? 'saved' : ''}" data-action="toggle-fav" data-id="${esc(p.id)}" aria-label="Save">
              ${isFav ? ICONS.heartFill : ICONS.heart}
            </button>
          </div>
          <div class="sb-card-bottom-meta">
            <span class="sb-code-pill">${esc(p.code)}</span>
            ${p.photo_preview
              ? `<span class="sb-code-pill sb-preview-pill">${esc(t('previewPhotoBadge'))}</span>`
              : (isChristmasMode() && p.featured ? `<span class="sb-xmas-bow-badge">${ICONS.sparkle} ${esc(t('holidayPick'))}</span>` : (p.images.length > 1 ? `<span class="sb-code-pill">${p.images.length} ${state.lang === 'zh' ? '张实拍' : (state.lang === 'th' ? 'รูปจริง' : 'photos')}</span>` : ''))}
          </div>
        </div>
        <div class="sb-card-body">
          ${renderPriceBlock(p, showCardUnit)}
          <h2 class="sb-card-title">${esc(getPropTitle(p))}</h2>
          <div class="sb-card-location">
            <span class="sb-zone-tag">${esc(getZoneLabel(p.zone))}</span>
            ${p.transit ? `<span class="sb-transit-text">${ICONS.train} ${esc(p.transit)}</span>` : ''}
          </div>
          <div class="sb-spec-row">
            ${specs.map((s) => `<span class="sb-spec-item">${s}</span>`).join('')}
          </div>
          <div class="sb-tags-row">${tags.join('')}</div>
          <div class="sb-card-footer">
            <span class="sb-card-link">${esc(t('viewDetails'))} &rarr;</span>
            <button class="sb-card-ask-btn" data-action="open-wechat-card" data-code="${esc(p.code)}">
              ${ICONS.wechat}
              <span>${esc(t('contactWechat'))}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderPublicView() {
    const f = state.filters;
    const priceRanges = getActivePriceRanges();
    const advCount = countAdvancedFilters();
    const visibleAll = getVisibleProperties();
    const items = getFilteredProperties();
    const activePills = buildActiveFilterPills();

    const zoneCounts = {};
    for (const p of visibleAll) zoneCounts[p.zone] = (zoneCounts[p.zone] || 0) + 1;

    return `
      <section class="sb-hero">
        ${renderSantaSleigh()}
        ${renderHangingOrnaments()}
        <div class="sb-container sb-hero-grid">
          <div>
            <p class="sb-hero-kicker">${isChristmasMode() ? `${ICONS.pine} ` : ''}${esc(t('heroKicker'))}</p>
            <h1 class="sb-hero-title">${esc(t('heroTitle'))}</h1>
            <p class="sb-hero-sub">${esc(t('heroSub'))}</p>

            <div class="sb-trust-row">
              <div class="sb-trust-item">
                <div class="sb-trust-title">${esc(t('trust1Title'))}</div>
                <div class="sb-trust-sub">${esc(t('trust1Sub'))}</div>
              </div>
              <div class="sb-trust-item">
                <div class="sb-trust-title">${esc(t('trust2Title'))}</div>
                <div class="sb-trust-sub">${esc(t('trust2Sub'))}</div>
              </div>
              <div class="sb-trust-item">
                <div class="sb-trust-title">${esc(t('trust3Title'))}</div>
                <div class="sb-trust-sub">${esc(t('trust3Sub'))}</div>
              </div>
            </div>

            <div class="sb-hero-wechat-bar">
              ${renderWechatBowSvg()}
              <div class="sb-hero-qr-mini" data-action="open-wechat" title="${esc(t('scanQrShort'))}">
                <img src="${esc(getQrImageUrl())}" alt="WeChat QR" />
              </div>
              <div class="sb-hero-wechat-info">
                <div class="sb-hero-wechat-label"><span class="sb-wechat-live-dot"></span> WeChat Concierge</div>
                <div class="sb-hero-wechat-id">${esc(state.settings.wechat_id)}</div>
              </div>
              <div class="sb-hero-wechat-btns">
                <button class="sb-btn sb-btn-wechat sb-btn-xs" data-action="open-wechat">${ICONS.qr} ${esc(t('scanQrShort'))}</button>
                <button class="sb-btn sb-btn-outline sb-btn-xs" data-action="copy-wechat">${ICONS.copy}</button>
              </div>
            </div>
            ${(isChristmasMode() || !state.isStandalone) ? `
              <div class="sb-hero-action-row">
                ${isChristmasMode() ? `<button type="button" class="sb-hero-gift-pill" data-action="open-gift"><span class="sb-gift-wiggle">${ICONS.gift}</span><span>${esc(t('giftBtnLabel'))}</span><span>&rarr;</span></button>` : ''}
                ${!state.isStandalone ? `<button type="button" class="sb-hero-pwa-pill" data-action="open-install">${ICONS.phoneDown}<span>${esc(t('pwaHeroPill'))}</span></button>` : ''}
              </div>
            ` : ''}
          </div>

          ${renderHeroMosaic()}
        </div>
      </section>

      <main class="sb-container">
        <section id="sb-filter-section" class="sb-filter-shell" aria-label="Property Filters">
          <div class="sb-search-card">
            ${renderSearchSnowCap()}
            <div class="sb-deal-row">
              <div class="sb-segmented" role="tablist">
                <button class="sb-seg-btn ${f.deal === 'all' ? 'active' : ''}" data-action="set-deal" data-val="all">${esc(t('dealAll'))}</button>
                <button class="sb-seg-btn ${f.deal === 'rent' ? 'active' : ''}" data-action="set-deal" data-val="rent">${esc(t('dealRent'))}</button>
                <button class="sb-seg-btn ${f.deal === 'sale' ? 'active' : ''}" data-action="set-deal" data-val="sale">${esc(t('dealSale'))}</button>
              </div>

              <div class="sb-type-strip">
                <button class="sb-pill-btn ${f.type === 'all' ? 'active' : ''}" data-action="set-type" data-val="all">${esc(t('typeAll'))}</button>
                ${PROPERTY_TYPES.map((pt) => `
                  <button class="sb-pill-btn ${f.type === pt.id ? 'active' : ''}" data-action="set-type" data-val="${esc(pt.id)}">${esc(pt[state.lang] || pt.zh)}</button>
                `).join('')}
              </div>
            </div>

            <div class="sb-filter-grid">
              <div class="sb-input-wrap">
                <span class="sb-input-icon">${ICONS.search}</span>
                <input id="sb-search-input" class="sb-input with-icon" type="search" value="${esc(f.q)}" placeholder="${esc(t('searchPlaceholder'))}" />
              </div>

              <select id="sb-zone-select" class="sb-select" aria-label="Bangkok Zone">
                <option value="all">${esc(t('zoneAll'))}</option>
                ${ZONES.map((z) => `<option value="${esc(z.id)}" ${f.zone === z.id ? 'selected' : ''}>${esc(getZoneLabel(z.id, true))}</option>`).join('')}
              </select>

              <select id="sb-price-select" class="sb-select" aria-label="Price Range">
                ${priceRanges.map((pr) => `<option value="${esc(pr.id)}" ${f.priceRangeId === pr.id ? 'selected' : ''}>${esc(pr[state.lang] || pr.zh)}</option>`).join('')}
              </select>

              <select id="sb-beds-select" class="sb-select" aria-label="Bedrooms">
                <option value="all" ${f.beds === 'all' ? 'selected' : ''}>${esc(t('bedsAny'))}</option>
                <option value="studio" ${f.beds === 'studio' ? 'selected' : ''}>${esc(t('bedsStudio'))}</option>
                <option value="1" ${f.beds === '1' ? 'selected' : ''}>${esc(t('bedsN', { n: 1 }))}</option>
                <option value="2" ${f.beds === '2' ? 'selected' : ''}>${esc(t('bedsN', { n: 2 }))}</option>
                <option value="3" ${f.beds === '3' ? 'selected' : ''}>${esc(t('bedsN', { n: 3 }))}</option>
                <option value="4+" ${f.beds === '4+' ? 'selected' : ''}>${esc(t('beds4Plus'))}</option>
              </select>
            </div>

            <div class="sb-quick-toggles">
              <button class="sb-toggle-chip ${f.pet ? 'active' : ''}" data-action="toggle-filter" data-key="pet">
                ${ICONS.paw} ${esc(t('petFriendly'))}
              </button>
              <button class="sb-toggle-chip ${f.smoking ? 'active' : ''}" data-action="toggle-filter" data-key="smoking">
                ${ICONS.smoke} ${esc(t('smokingOk'))}
              </button>
              <button class="sb-toggle-chip ${f.foreignQuota ? 'active' : ''}" data-action="toggle-filter" data-key="foreignQuota">
                ${ICONS.globe} ${esc(t('foreignQuota'))}
              </button>

              <button class="sb-toggle-chip sb-more-btn" data-action="toggle-advanced">
                ${ICONS.sliders}
                <span>${esc(t('moreFilters'))}${advCount > 0 ? ` (${advCount})` : ''}</span>
              </button>
            </div>

            ${state.showAdvanced ? `
              <div class="sb-adv-panel">
                <div>
                  <div class="sb-adv-group-title">${esc(t('areaLabel'))}</div>
                  <div class="sb-chip-wrap">
                    ${AREA_PRESETS.map((ap) => `
                      <button class="sb-pill-btn ${f.areaPresetId === ap.id ? 'active' : ''}" data-action="set-area-preset" data-val="${esc(ap.id)}">${esc(ap[state.lang] || ap.zh)}</button>
                    `).join('')}
                  </div>
                  <div class="sb-mini-inputs">
                    <input id="sb-min-area" class="sb-input" type="number" min="0" placeholder="${esc(t('minSqm'))}" value="${esc(f.minArea)}" />
                    <span>–</span>
                    <input id="sb-max-area" class="sb-input" type="number" min="0" placeholder="${esc(t('maxSqm'))}" value="${esc(f.maxArea)}" />
                  </div>
                </div>

                <div>
                  <div class="sb-adv-group-title">${esc(t('bathsLabel'))}</div>
                  <div class="sb-chip-wrap">
                    ${[0, 1, 2, 3, 4].map((b) => `
                      <button class="sb-pill-btn ${f.baths === b ? 'active' : ''}" data-action="set-baths" data-val="${b}">${b === 0 ? esc(t('bathsAny')) : esc(t('bathsN', { n: b }))}</button>
                    `).join('')}
                  </div>
                </div>

                <div class="span-2">
                  <div class="sb-adv-group-title">${esc(t('facilitiesLabel'))}</div>
                  <div class="sb-chip-wrap">
                    ${FACILITIES.map((fac) => {
                      const active = f.facilities.includes(fac.id);
                      return `<button class="sb-toggle-chip ${active ? 'active' : ''}" data-action="toggle-facility" data-val="${esc(fac.id)}">${active ? ICONS.check : ''} ${esc(fac[state.lang] || fac.zh)}</button>`;
                    }).join('')}
                  </div>
                </div>
              </div>
            ` : ''}
          </div>
        </section>

        <!-- Bangkok Zone Quick Explorer Strip -->
        <nav class="sb-zone-explorer" aria-label="${esc(t('zoneStripLabel'))}">
          <button class="sb-zone-chip ${f.zone === 'all' ? 'active' : ''}" data-action="set-zone-chip" data-val="all">
            ${ICONS.pin} ${esc(t('allBangkok'))} <span class="sb-zone-cnt">(${visibleAll.length})</span>
          </button>
          ${ZONES.map((z) => {
            const cnt = zoneCounts[z.id] || 0;
            return `
              <button class="sb-zone-chip ${f.zone === z.id ? 'active' : ''}" data-action="set-zone-chip" data-val="${esc(z.id)}">
                ${esc(getZoneLabel(z.id))} ${cnt > 0 ? `<span class="sb-zone-cnt">(${cnt})</span>` : ''}
              </button>
            `;
          }).join('')}
        </nav>

        ${activePills.length > 0 ? `
          <div class="sb-active-pills">
            ${activePills.map((pl) => `
              <button class="sb-active-pill" data-action="remove-pill" data-key="${esc(pl.key)}">
                <span>${esc(pl.label)}</span>
                <span aria-hidden="true">&times;</span>
              </button>
            `).join('')}
            <button class="sb-reset-link" data-action="reset-filters">${esc(t('resetFilters'))}</button>
          </div>
        ` : ''}

        <div class="sb-results-bar">
          <div class="sb-results-left">
            <span class="sb-results-count">${esc(t('foundCount', { n: items.length }))}</span>
          </div>
          <select id="sb-sort-select" class="sb-select sb-sort-select" aria-label="Sort">
            <option value="featured" ${f.sort === 'featured' ? 'selected' : ''}>${esc(t('sortFeatured'))}</option>
            <option value="price_asc" ${f.sort === 'price_asc' ? 'selected' : ''}>${esc(t('sortPriceAsc'))}</option>
            <option value="price_desc" ${f.sort === 'price_desc' ? 'selected' : ''}>${esc(t('sortPriceDesc'))}</option>
            <option value="area_desc" ${f.sort === 'area_desc' ? 'selected' : ''}>${esc(t('sortAreaDesc'))}</option>
            <option value="newest" ${f.sort === 'newest' ? 'selected' : ''}>${esc(t('sortNewest'))}</option>
          </select>
        </div>

        ${items.length > 0 ? `
          <section class="sb-grid" aria-label="Property Listings">
            ${items.map(renderCard).join('')}
          </section>
        ` : `
          <section class="sb-empty">
            <h3>${esc(t('noResultsTitle'))}</h3>
            <p>${esc(t('noResultsSub'))}</p>
            <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
              <button class="sb-btn sb-btn-outline" data-action="reset-filters">${esc(t('resetFilters'))}</button>
              <button class="sb-btn sb-btn-wechat" data-action="open-wechat">${ICONS.wechat} ${esc(t('scanQrShort'))}</button>
            </div>
          </section>
        `}
      </main>

      <div class="sb-footer-winter-wrap">${renderWinterFooterSkyline()}<footer class="sb-footer">
        <div class="sb-container sb-footer-inner">
          <div style="display:flex;align-items:center;gap:14px;">
            <img src="${esc(assetUrl('/images/logo-cream.png'))}" alt="Serenity Bliss" style="height:40px;width:auto;" />
            <div>
              ${isChristmasMode() ? `<div class="sb-xmas-footer-greeting">${ICONS.sparkle} ${esc(t('xmasFooter'))}</div>` : ''}
              <div style="color:#fdfcf7;font-weight:600;">Serenity Bliss Bangkok</div>
              <div style="font-size:12px;opacity:0.82;">${esc(t('footerNote'))}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
            <span>WeChat: <strong style="color:#fdfcf7;">${esc(state.settings.wechat_id)}</strong></span>
            ${!state.isStandalone ? `<button class="sb-nav-btn sb-pwa-nav-btn" data-action="open-install">${ICONS.phoneDown} ${esc(t('pwaBtnShort'))}</button>` : ''}
            <button class="sb-nav-btn wechat" data-action="open-wechat">${ICONS.qr} ${esc(t('scanQrShort'))}</button>
          </div>
        </div>
      </footer></div>

      ${state.compareIds.length > 0 ? renderCompareDock() : ''}

      ${renderCuteSnowman()}
      <button class="sb-fab-wechat" data-action="open-wechat">
        ${ICONS.wechat}
        <span>${esc(t('scanQrShort'))}</span>
      </button>

      <nav class="sb-mobile-dock" aria-label="Quick Navigation">
        <button class="sb-dock-item ${!state.favoritesOnly ? 'active' : ''}" data-action="dock-browse">${ICONS.home}<span>${esc(t('dockBrowse'))}</span></button>
        <button class="sb-dock-item" data-action="dock-filter">${ICONS.sliders}<span>${esc(t('dockFilter'))}</span></button>
        <button class="sb-dock-item" data-action="open-compare">
          ${ICONS.scale}
          ${state.compareIds.length > 0 ? `<span class="sb-dock-badge">${state.compareIds.length}</span>` : ''}
          <span>${esc(t('dockCompare'))}</span>
        </button>
        <button class="sb-dock-item ${state.favoritesOnly ? 'active' : ''}" data-action="toggle-fav-view">
          ${state.favoritesOnly ? ICONS.heartFill : ICONS.heart}
          ${state.favorites.size > 0 ? `<span class="sb-dock-badge">${state.favorites.size}</span>` : ''}
          <span>${esc(t('dockSaved'))}</span>
        </button>
        <button class="sb-dock-item wechat" data-action="open-wechat">${ICONS.wechat}<span>${esc(t('dockWechat'))}</span></button>
      </nav>
    `;
  }

  function renderCompareDock() {
    const selected = state.compareIds.map((id) => state.properties.find((p) => p.id === id)).filter(Boolean);
    return `
      <div class="sb-compare-dock">
        <div class="sb-compare-thumbs">
          ${selected.map((p) => `<img class="sb-compare-thumb" src="${esc(assetUrl((p.images && p.images[0]) || '/images/prop-condo-rama9.jpg'))}" alt="${esc(p.code)}" />`).join('')}
        </div>
        <span style="font-size:12.5px;font-weight:600;white-space:nowrap;">${esc(t('compareDockTitle', { n: selected.length }))}</span>
        <button class="sb-btn sb-btn-wechat sb-btn-xs" data-action="open-compare">${esc(t('compareStart'))}</button>
        <button class="sb-btn sb-btn-xs" style="background:rgba(255,255,255,0.12);color:#fff;" data-action="clear-compare">${esc(t('compareClear'))}</button>
      </div>
    `;
  }

  function renderCompareModal() {
    if (!state.showCompareModal) return '';
    const selected = state.compareIds.map((id) => state.properties.find((p) => p.id === id)).filter(Boolean);
    if (!selected.length) return '';

    return `
      <div class="sb-modal-backdrop" data-action="close-compare-backdrop">
        <div class="sb-modal wide" role="dialog" aria-modal="true" data-stop="1">
          <div class="sb-modal-head">
            <h2>${esc(t('compareModalTitle'))} (${selected.length})</h2>
            <button class="sb-close-btn" data-action="close-compare">&times;</button>
          </div>
          <div class="sb-modal-body sb-compare-scroll">
            <table class="sb-compare-table">
              <thead>
                <tr>
                  <th></th>
                  ${selected.map((p) => `
                    <td class="sb-compare-card-head">
                      <img src="${esc(assetUrl((p.images && p.images[0]) || '/images/prop-condo-rama9.jpg'))}" alt="${esc(p.code)}" />
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                        <span class="sb-badge sb-badge-forest">${esc(p.code)}</span>
                        <button class="sb-btn sb-btn-outline sb-btn-xs" data-action="toggle-compare" data-id="${esc(p.id)}">&times;</button>
                      </div>
                      <div style="font-weight:700;color:var(--sb-ink);font-size:13.5px;cursor:pointer;" data-action="open-detail" data-id="${esc(p.id)}">${esc(getPropTitle(p))}</div>
                    </td>
                  `).join('')}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>${esc(t('dealRent'))} / ${esc(t('dealSale'))}</th>
                  ${selected.map((p) => `<td>${renderPriceBlock(p, true)}</td>`).join('')}
                </tr>
                <tr>
                  <th>${esc(t('specZone'))}</th>
                  ${selected.map((p) => `<td><strong>${esc(getZoneLabel(p.zone))}</strong><div style="font-size:12px;color:var(--sb-muted);">${esc(p.transit || '-')}</div></td>`).join('')}
                </tr>
                <tr>
                  <th>${esc(t('specArea'))}</th>
                  ${selected.map((p) => `<td>${esc(formatAreaText(p))}</td>`).join('')}
                </tr>
                <tr>
                  <th>${esc(t('specRooms'))}</th>
                  ${selected.map((p) => `<td>${(p.property_type === 'condo' || p.property_type === 'house') ? `${p.bedrooms === 0 ? esc(t('bedsStudio')) : `${p.bedrooms} ${esc(t('bedUnit'))}`} / ${p.bathrooms} ${esc(t('bathUnit'))}` : (p.bathrooms > 0 ? `${p.bathrooms} ${esc(t('bathUnit'))}` : '-')}</td>`).join('')}
                </tr>
                <tr>
                  <th>${esc(t('specFloor'))}</th>
                  ${selected.map((p) => `<td>${esc(p.floor || '-')}</td>`).join('')}
                </tr>
                <tr>
                  <th>${esc(t('specPet'))}</th>
                  ${selected.map((p) => `<td style="font-weight:600;color:${p.pet_friendly ? '#26592e' : 'var(--sb-muted)'};">${esc(p.pet_friendly ? t('petAllowedShort') : t('petNotAllowed'))}</td>`).join('')}
                </tr>
                <tr>
                  <th>${esc(t('specSmoking'))}</th>
                  ${selected.map((p) => `<td style="font-weight:600;color:${p.smoking_allowed ? '#7c602b' : 'var(--sb-muted)'};">${esc(p.smoking_allowed ? t('smokingAllowedShort') : t('smokingNotAllowed'))}</td>`).join('')}
                </tr>
                <tr>
                  <th>${esc(t('specQuota'))}</th>
                  ${selected.map((p) => `<td>${esc(p.foreign_quota ? t('yesText') : t('noText'))}</td>`).join('')}
                </tr>
                <tr>
                  <th>${esc(t('specTerm'))}</th>
                  ${selected.map((p) => `<td>${esc(p.lease_term || '-')}</td>`).join('')}
                </tr>
                <tr>
                  <th>${esc(t('detailFacilities'))}</th>
                  ${selected.map((p) => `<td><div class="sb-chip-wrap">${p.facilities.map((fac) => `<span class="sb-micro-tag">${esc(getFacilityLabel(fac))}</span>`).join('')}</div></td>`).join('')}
                </tr>
              </tbody>
            </table>
          </div>
          <div class="sb-modal-foot">
            <button class="sb-btn sb-btn-outline sb-btn-sm" data-action="clear-compare">${esc(t('compareClear'))}</button>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="sb-btn sb-btn-wechat" data-action="copy-compare-booking">${ICONS.wechat} ${esc(t('compareCopyAll'))}</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderDetailModal() {
    if (!state.detailId) return '';
    const p = state.properties.find((x) => x.id === state.detailId);
    if (!p) return '';

    const imgs = ((p.images && p.images.length > 0) ? p.images : ['/images/prop-condo-rama9.jpg']).map(assetUrl);
    const idx = Math.max(0, Math.min(state.detailImgIdx, imgs.length - 1));
    const roomsText = (p.property_type === 'condo' || p.property_type === 'house')
      ? `${p.bedrooms === 0 ? t('bedsStudio') : `${p.bedrooms} ${t('bedUnit')}`} / ${p.bathrooms} ${t('bathUnit')}`
      : (p.bathrooms > 0 ? `${p.bathrooms} ${t('bathUnit')}` : '-');

    return `
      <div class="sb-modal-backdrop" data-action="close-modal">
        <div class="sb-modal" role="dialog" aria-modal="true" data-stop="1">
          <div class="sb-modal-head">
            <div style="display:flex;align-items:center;gap:8px;min-width:0;">
              <span class="sb-badge sb-badge-forest">${esc(p.code)}</span>
              <h2 style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(getPropTitle(p))}</h2>
            </div>
            <button class="sb-close-btn" data-action="close-detail" aria-label="Close">&times;</button>
          </div>

          <div class="sb-modal-body">
            <div class="sb-gallery-main" data-action="open-lightbox" data-src="${esc(imgs[idx])}" title="${esc(t('zoomHint'))}">
              <img src="${esc(imgs[idx])}" alt="${esc(getPropTitle(p))}" />
              ${imgs.length > 1 ? `
                <button class="sb-gallery-arrow prev" data-action="gallery-step" data-step="-1" aria-label="Previous">&#8249;</button>
                <button class="sb-gallery-arrow next" data-action="gallery-step" data-step="1" aria-label="Next">&#8250;</button>
              ` : ''}
              <span class="sb-code-pill" style="position:absolute;left:12px;bottom:12px;display:inline-flex;align-items:center;gap:5px;">${ICONS.zoom} ${esc(t('zoomHint'))}</span>
              ${imgs.length > 1 ? `<span class="sb-code-pill" style="position:absolute;right:12px;bottom:12px;">${idx + 1} / ${imgs.length}</span>` : ''}
            </div>

            ${imgs.length > 1 ? `
              <div class="sb-gallery-thumbs">
                ${imgs.map((imgUrl, i) => `
                  <button class="sb-thumb ${i === idx ? 'active' : ''}" data-action="gallery-jump" data-idx="${i}">
                    <img src="${esc(imgUrl)}" alt="Thumbnail ${i + 1}" />
                  </button>
                `).join('')}
              </div>
            ` : ''}

            ${p.photo_preview ? `
              <div class="sb-preview-note">
                <span>${esc(t('previewPhotoNote'))}</span>
              </div>
            ` : ''}

            <div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:12px;">
              <div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
                  <span class="sb-badge sb-badge-forest">${esc(getDealLabel(p.deal_type))}</span>
                  <span class="sb-badge sb-badge-gold">${esc(getTypeLabel(p.property_type))}</span>
                  <span class="sb-badge sb-badge-cream">${esc(getStatusLabel(p.status))}</span>
                </div>
                ${renderPriceBlock(p, true)}
              </div>
              <div style="display:flex;gap:7px;flex-wrap:wrap;">
                <button class="sb-btn sb-btn-outline sb-btn-sm" data-action="toggle-compare" data-id="${esc(p.id)}">
                  ${ICONS.scale} ${esc(state.compareIds.includes(p.id) ? t('comparedBtn') : t('compareBtn'))}
                </button>
                <button class="sb-btn sb-btn-outline sb-btn-sm" data-action="copy-share" data-id="${esc(p.id)}">
                  ${ICONS.copy} ${esc(t('shareSummaryBtn'))}
                </button>
              </div>
            </div>

            <!-- Policy Highlights -->
            <div class="sb-policy-cards">
              <div class="sb-policy-card ${p.pet_friendly ? 'ok' : ''}">
                <div class="sb-policy-k">${ICONS.paw} ${esc(t('specPet'))}</div>
                <div class="sb-policy-v">${esc(p.pet_friendly ? t('petAllowedShort') : t('petNotAllowed'))}</div>
              </div>
              <div class="sb-policy-card ${p.smoking_allowed ? 'warm' : ''}">
                <div class="sb-policy-k">${ICONS.smoke} ${esc(t('specSmoking'))}</div>
                <div class="sb-policy-v">${esc(p.smoking_allowed ? t('smokingAllowedShort') : t('smokingNotAllowed'))}</div>
              </div>
              <div class="sb-policy-card ${p.foreign_quota ? 'ok' : ''}">
                <div class="sb-policy-k">${ICONS.globe} ${esc(p.deal_type === 'rent' ? t('specTerm') : t('specQuota'))}</div>
                <div class="sb-policy-v">${esc(p.deal_type === 'rent' ? (p.lease_term || '1 Year+') : (p.foreign_quota ? t('yesText') : t('noText')))}</div>
              </div>
            </div>

            <div class="sb-detail-specs-grid">
              <div class="sb-spec-box"><div class="sb-spec-box-label">${esc(t('specCode'))}</div><div class="sb-spec-box-val">${esc(p.code)}</div></div>
              <div class="sb-spec-box"><div class="sb-spec-box-label">${esc(t('specZone'))}</div><div class="sb-spec-box-val">${esc(getZoneLabel(p.zone, true))}</div></div>
              <div class="sb-spec-box"><div class="sb-spec-box-label">${esc(t('specTransit'))}</div><div class="sb-spec-box-val">${esc(p.transit || '-')}</div></div>
              <div class="sb-spec-box"><div class="sb-spec-box-label">${esc(t('specArea'))}</div><div class="sb-spec-box-val">${esc(formatAreaText(p))}</div></div>
              <div class="sb-spec-box"><div class="sb-spec-box-label">${esc(t('specRooms'))}</div><div class="sb-spec-box-val">${esc(roomsText)}</div></div>
              <div class="sb-spec-box"><div class="sb-spec-box-label">${esc(t('specFloor'))}</div><div class="sb-spec-box-val">${esc(p.floor || '-')}</div></div>
              ${p.lease_term ? `<div class="sb-spec-box" style="grid-column:1 / -1;"><div class="sb-spec-box-label">${esc(t('specTerm'))}</div><div class="sb-spec-box-val">${esc(p.lease_term)}</div></div>` : ''}
            </div>

            <h3 class="sb-section-h3">${esc(t('detailDesc'))}</h3>
            <p class="sb-desc-text">${esc(getPropDesc(p))}</p>

            ${p.facilities.length > 0 ? `
              <h3 class="sb-section-h3">${esc(t('detailFacilities'))}</h3>
              <div class="sb-fac-grid">
                ${p.facilities.map((fac) => `<span class="sb-fac-pill">${ICONS.check} ${esc(getFacilityLabel(fac))}</span>`).join('')}
              </div>
            ` : ''}

            <!-- Viewing Request Scheduler (In-Person or WeChat Video Tour from China) -->
            <div class="sb-booking-box">
              <div style="font-size:14px;font-weight:700;color:var(--sb-forest-dark);margin-bottom:10px;">${esc(t('bookingTitle'))}</div>
              <div class="sb-booking-modes">
                <button type="button" class="sb-mode-btn ${state.bookingMode === 'video' ? 'active' : ''}" data-action="set-booking-mode" data-val="video">${ICONS.video} ${esc(t('bookingVideo'))}</button>
                <button type="button" class="sb-mode-btn ${state.bookingMode === 'inperson' ? 'active' : ''}" data-action="set-booking-mode" data-val="inperson">${ICONS.pin} ${esc(t('bookingInPerson'))}</button>
              </div>
              <div class="sb-booking-fields">
                <input id="sb-booking-date" type="date" class="sb-input" style="background:#fff;" value="${esc(state.bookingDate)}" aria-label="${esc(t('bookingDateLabel'))}" />
                <input id="sb-booking-note" type="text" class="sb-input" style="background:#fff;" value="${esc(state.bookingNote)}" placeholder="${esc(t('bookingNotePlaceholder'))}" />
              </div>
              <button type="button" class="sb-btn sb-btn-wechat" style="width:100%;" data-action="submit-booking" data-id="${esc(p.id)}">
                ${ICONS.wechat} ${esc(t('bookingSubmit'))}
              </button>
            </div>
          </div>

          <div class="sb-modal-foot">
            <div style="display:flex;align-items:center;gap:10px;">
              <img src="${esc(getQrImageUrl())}" alt="QR" style="width:40px;height:40px;border-radius:7px;background:#fff;padding:2px;border:1px solid var(--sb-border);cursor:pointer;" data-action="open-wechat" data-code="${esc(p.code)}" />
              <div>
                <div style="font-size:12px;color:var(--sb-muted);">Serenity Bliss · WeChat</div>
                <div style="font-weight:700;color:var(--sb-forest-dark);">${esc(state.settings.wechat_id)}</div>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="sb-btn sb-btn-outline" data-action="copy-inquiry" data-id="${esc(p.id)}">${ICONS.copy} ${esc(t('copyInquiry'))}</button>
              <button class="sb-btn sb-btn-wechat" data-action="open-wechat" data-code="${esc(p.code)}">${ICONS.qr} ${esc(t('wechatQrBtn'))}</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderLightbox() {
    if (!state.lightboxSrc) return '';
    return `
      <div class="sb-lightbox" data-action="close-lightbox">
        <button class="sb-close-btn" style="position:fixed;top:18px;right:18px;background:rgba(255,255,255,0.18);border-color:rgba(255,255,255,0.3);color:#fff;" data-action="close-lightbox">&times;</button>
        <img src="${esc(state.lightboxSrc)}" alt="Full view" data-stop="1" />
      </div>
    `;
  }

  function renderWechatModal() {
    if (!state.showWechatModal) return '';
    const wid = state.settings.wechat_id || 'SerenityBliss-46-';
    return `
      <div class="sb-modal-backdrop" data-action="close-wechat-backdrop">
        <div class="sb-modal compact" role="dialog" aria-modal="true" data-stop="1">
          <div class="sb-wechat-banner">
            <button class="sb-close-btn" data-action="close-wechat" aria-label="Close">&times;</button>
            <img src="${esc(assetUrl('/images/logo-cream.png'))}" alt="Serenity Bliss" style="height:44px;margin:0 auto 6px;" />
            <div style="font-size:14px;font-weight:700;color:#fdfcf7;">${esc(t('wechatModalTitle'))}</div>
          </div>
          <div class="sb-modal-body sb-qr-box">
            <p style="margin:0;font-size:13px;color:var(--sb-muted);">${esc(t('wechatModalSub'))}</p>

            <div class="sb-qr-frame">
              <img src="${esc(getQrImageUrl())}" alt="Serenity Bliss WeChat QR Code" />
            </div>

            <div style="font-size:12.5px;color:var(--sb-forest-dark);font-weight:600;">${esc(t('wechatLongPressHint'))}</div>

            <div class="sb-wechat-id-box">
              <div style="text-align:left;">
                <div style="font-size:12px;color:var(--sb-muted);">${esc(t('wechatIdLabel'))}</div>
                <div class="sb-wechat-id-val">${esc(wid)}</div>
              </div>
              <button class="sb-btn sb-btn-wechat sb-btn-sm" data-action="copy-wechat">${ICONS.copy} ${esc(t('copyWechat'))}</button>
            </div>

            ${state.wechatContextCode ? `
              <div style="font-size:12.5px;background:var(--sb-forest-soft);color:var(--sb-forest-dark);padding:8px 12px;border-radius:10px;margin-bottom:8px;">
                ${esc(t('specCode'))}: <strong>${esc(state.wechatContextCode)}</strong>
              </div>
            ` : ''}

            ${state.settings.phone ? `<div style="font-size:12.5px;color:var(--sb-muted);">Tel / WhatsApp: ${esc(state.settings.phone)}</div>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  function renderAdminView() {
    if (!state.isAdmin) {
      return `
        <main class="sb-container sb-admin-wrap">
          <div class="sb-admin-login-card">
            <img src="${esc(assetUrl('/images/logo-forest.png'))}" alt="Serenity Bliss" style="height:54px;margin:0 auto 14px;" />
            <h1 style="margin:0 0 6px;font-size:20px;text-align:center;color:var(--sb-forest-dark);">${esc(t('adminLoginTitle'))}</h1>
            <p style="margin:0 0 20px;font-size:13px;text-align:center;color:var(--sb-muted);">${esc(t('adminLoginSub'))}</p>
            <form id="sb-login-form" style="display:flex;flex-direction:column;gap:14px;">
              <div class="sb-field">
                <label for="sb-login-user">${esc(t('usernameLabel'))}</label>
                <input id="sb-login-user" class="sb-input" type="text" value="admin" required />
              </div>
              <div class="sb-field">
                <label for="sb-login-pass">${esc(t('passwordLabel'))}</label>
                <input id="sb-login-pass" class="sb-input" type="password" placeholder="Serenity2026!" required />
              </div>
              ${state.loginError ? `<div style="font-size:13px;color:var(--sb-danger);">${esc(state.loginError)}</div>` : ''}
              <button class="sb-btn sb-btn-primary" type="submit">${esc(t('loginBtn'))}</button>
            </form>
            <div style="margin-top:16px;padding:10px 12px;background:var(--sb-cream);border-radius:10px;font-size:12px;color:var(--sb-muted);">
              Default initial login: <code>admin</code> / <code>Serenity2026!</code>
            </div>
          </div>
        </main>
      `;
    }

    const total = state.properties.length;
    const avail = state.properties.filter((p) => p.status === 'available').length;
    const closed = state.properties.filter((p) => p.status === 'rented' || p.status === 'sold').length;
    const hidden = state.properties.filter((p) => p.status === 'hidden').length;

    return `
      <main class="sb-container sb-admin-wrap">
        <div class="sb-admin-topbar">
          <div>
            <h1 style="margin:0;font-size:22px;color:var(--sb-forest-dark);">${esc(t('adminLoginTitle'))}</h1>
            <div style="font-size:13px;color:var(--sb-muted);">WeChat: ${esc(state.settings.wechat_id)} · 1 THB ≈ ¥${esc(state.settings.rmb_rate)}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="sb-btn sb-btn-primary sb-btn-sm" data-action="admin-new">${esc(t('addNewListing'))}</button>
            <button class="sb-btn sb-btn-outline sb-btn-sm" data-action="admin-logout">${esc(t('logoutBtn'))}</button>
          </div>
        </div>

        <div class="sb-stats-grid">
          <div class="sb-stat-card"><div class="sb-stat-label">${esc(t('statTotal'))}</div><div class="sb-stat-num">${total}</div></div>
          <div class="sb-stat-card"><div class="sb-stat-label">${esc(t('statAvailable'))}</div><div class="sb-stat-num" style="color:#26592e;">${avail}</div></div>
          <div class="sb-stat-card"><div class="sb-stat-label">${esc(t('statClosed'))}</div><div class="sb-stat-num" style="color:var(--sb-gold);">${closed}</div></div>
          <div class="sb-stat-card"><div class="sb-stat-label">${esc(t('statHidden'))}</div><div class="sb-stat-num" style="color:var(--sb-muted);">${hidden}</div></div>
        </div>

        <div class="sb-admin-tabs">
          <button class="sb-pill-btn ${state.adminTab === 'listings' ? 'active' : ''}" data-action="admin-tab" data-tab="listings">${esc(t('tabListings'))} (${total})</button>
          <button class="sb-pill-btn ${state.adminTab === 'editor' ? 'active' : ''}" data-action="admin-tab" data-tab="editor">${esc(t('tabEditor'))}</button>
          <button class="sb-pill-btn ${state.adminTab === 'settings' ? 'active' : ''}" data-action="admin-tab" data-tab="settings">${esc(t('tabSettings'))}</button>
        </div>

        ${state.adminTab === 'listings' ? renderAdminListings() : ''}
        ${state.adminTab === 'editor' ? renderAdminEditor() : ''}
        ${state.adminTab === 'settings' ? renderAdminSettings() : ''}
      </main>
    `;
  }

  function renderAdminListings() {
    const aq = state.adminQuery.trim().toLowerCase();
    const list = state.properties.filter((p) => {
      if (state.adminStatusFilter !== 'all' && p.status !== state.adminStatusFilter) return false;
      if (aq) {
        const hay = `${p.code} ${p.title_zh} ${p.title_th} ${p.title_en} ${p.zone}`.toLowerCase();
        if (!hay.includes(aq)) return false;
      }
      return true;
    });

    return `
      <div class="sb-admin-filterbar">
        <input id="sb-admin-search" class="sb-input" style="max-width:300px;background:#fff;" type="search" value="${esc(state.adminQuery)}" placeholder="${esc(t('adminSearchPlaceholder'))}" />
        <select id="sb-admin-status-filter" class="sb-select" style="width:auto;background:#fff;">
          <option value="all" ${state.adminStatusFilter === 'all' ? 'selected' : ''}>All Status</option>
          <option value="available" ${state.adminStatusFilter === 'available' ? 'selected' : ''}>${esc(t('statusAvailable'))}</option>
          <option value="rented" ${state.adminStatusFilter === 'rented' ? 'selected' : ''}>${esc(t('statusRented'))}</option>
          <option value="sold" ${state.adminStatusFilter === 'sold' ? 'selected' : ''}>${esc(t('statusSold'))}</option>
          <option value="hidden" ${state.adminStatusFilter === 'hidden' ? 'selected' : ''}>${esc(t('statusHidden'))}</option>
        </select>
      </div>
      <div class="sb-admin-list">
        ${list.map((p) => {
          const thumb = assetUrl((p.images && p.images[0]) || '/images/prop-condo-rama9.jpg');
          return `
            <div class="sb-admin-row">
              <img class="sb-admin-thumb" src="${esc(thumb)}" alt="${esc(p.code)}" />
              <div style="min-width:0;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px;">
                  <span class="sb-badge sb-badge-forest">${esc(p.code)}</span>
                  <span class="sb-micro-tag">${esc(getDealLabel(p.deal_type))} · ${esc(getTypeLabel(p.property_type))}</span>
                  <span class="sb-micro-tag">${esc(getZoneLabel(p.zone))}</span>
                </div>
                <div style="font-weight:600;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(getPropTitle(p))}</div>
                <div style="font-size:12.5px;color:var(--sb-muted);margin-top:2px;">
                  ${p.rent_price ? `${esc(formatThbRent(p.rent_price))} ` : ''}
                  ${p.sale_price ? `${esc(formatThbSale(p.sale_price))}` : ''}
                  · ${esc(formatAreaText(p))}
                </div>
              </div>
              <div class="sb-admin-row-actions">
                <select class="sb-select" style="width:auto;padding:6px 10px;font-size:12.5px;" data-action="quick-status" data-id="${esc(p.id)}">
                  <option value="available" ${p.status === 'available' ? 'selected' : ''}>${esc(t('statusAvailable'))}</option>
                  <option value="rented" ${p.status === 'rented' ? 'selected' : ''}>${esc(t('statusRented'))}</option>
                  <option value="sold" ${p.status === 'sold' ? 'selected' : ''}>${esc(t('statusSold'))}</option>
                  <option value="hidden" ${p.status === 'hidden' ? 'selected' : ''}>${esc(t('statusHidden'))}</option>
                </select>
                <button class="sb-btn sb-btn-outline sb-btn-sm" data-action="admin-edit" data-id="${esc(p.id)}">${esc(t('editBtn'))}</button>
                <button class="sb-btn sb-btn-outline sb-btn-sm" data-action="admin-duplicate" data-id="${esc(p.id)}">${esc(t('duplicateBtn'))}</button>
                <button class="sb-btn sb-btn-danger sb-btn-sm" data-action="admin-delete" data-id="${esc(p.id)}" data-code="${esc(p.code)}">${esc(t('deleteBtn'))}</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderAdminEditor() {
    const editing = state.editingId ? state.properties.find((x) => x.id === state.editingId) : null;
    const p = editing || state.draftClone || {
      code: '', deal_type: 'rent', property_type: 'condo', status: 'available', featured: false, zone: 'rama9', transit: '',
      title_zh: '', title_th: '', title_en: '', desc_zh: '', desc_th: '', desc_en: '',
      rent_price: '', sale_price: '', area_sqm: '', land_sqwah: '', bedrooms: 1, bathrooms: 1, floor: '',
      lease_term: '', pet_friendly: false, smoking_allowed: false, foreign_quota: false, facilities: ['pool', 'gym', 'security']
    };
    const imgs = state.formImages;

    return `
      <form id="sb-property-form" class="sb-form-card">
        <div class="sb-form-grid">
          <div class="sb-field"><label>房源编号 / รหัสทรัพย์ (留空自动生成)</label><input name="code" class="sb-input" value="${esc(p.code)}" placeholder="SB-C05" /></div>
          <div class="sb-field">
            <label>交易类型 / ประเภทดีล</label>
            <select name="deal_type" class="sb-select">
              <option value="rent" ${p.deal_type === 'rent' ? 'selected' : ''}>${esc(t('rentTag'))}</option>
              <option value="sale" ${p.deal_type === 'sale' ? 'selected' : ''}>${esc(t('saleTag'))}</option>
              <option value="both" ${p.deal_type === 'both' ? 'selected' : ''}>${esc(t('bothTag'))}</option>
            </select>
          </div>
          <div class="sb-field">
            <label>物业类型 / ประเภททรัพย์</label>
            <select name="property_type" class="sb-select">
              ${PROPERTY_TYPES.map((pt) => `<option value="${esc(pt.id)}" ${p.property_type === pt.id ? 'selected' : ''}>${esc(pt.zh)} / ${esc(pt.th)}</option>`).join('')}
            </select>
          </div>
          <div class="sb-field">
            <label>状态 / สถานะ</label>
            <select name="status" class="sb-select">
              <option value="available" ${p.status === 'available' ? 'selected' : ''}>${esc(t('statusAvailable'))}</option>
              <option value="rented" ${p.status === 'rented' ? 'selected' : ''}>${esc(t('statusRented'))}</option>
              <option value="sold" ${p.status === 'sold' ? 'selected' : ''}>${esc(t('statusSold'))}</option>
              <option value="hidden" ${p.status === 'hidden' ? 'selected' : ''}>${esc(t('statusHidden'))}</option>
            </select>
          </div>
          <div class="sb-field">
            <label>曼谷区域 / โซนกรุงเทพฯ</label>
            <select name="zone" class="sb-select">
              ${ZONES.map((z) => `<option value="${esc(z.id)}" ${p.zone === z.id ? 'selected' : ''}>${esc(z.zhFull)} · ${esc(z.th)}</option>`).join('')}
            </select>
          </div>
          <div class="sb-field"><label>BTS / MRT 或地标 / สถานีรถไฟฟ้า</label><input name="transit" class="sb-input" value="${esc(p.transit)}" placeholder="MRT Phra Ram 9 · 300m" /></div>
          <div class="sb-field"><label>月租金 (THB 泰铢/เดือน)</label><input name="rent_price" type="number" min="0" class="sb-input" value="${esc(p.rent_price ?? '')}" placeholder="35000" /></div>
          <div class="sb-field"><label>售价 (THB 泰铢/ราคาขาย)</label><input name="sale_price" type="number" min="0" class="sb-input" value="${esc(p.sale_price ?? '')}" placeholder="12500000" /></div>
          <div class="sb-field"><label>室内/土地面积 (㎡ / ตร.ม.)</label><input name="area_sqm" type="number" step="0.1" min="0" class="sb-input" value="${esc(p.area_sqm ?? '')}" placeholder="65" required /></div>
          <div class="sb-field"><label>土地面积 (ตร.วา 平方哇 — บ้าน/ที่ดิน)</label><input name="land_sqwah" type="number" step="0.1" min="0" class="sb-input" value="${esc(p.land_sqwah ?? '')}" placeholder="80" /></div>
          <div class="sb-field"><label>卧室 / ห้องนอน (0 = Studio/Land/Office)</label><input name="bedrooms" type="number" min="0" class="sb-input" value="${esc(p.bedrooms)}" /></div>
          <div class="sb-field"><label>卫生间 / ห้องน้ำ</label><input name="bathrooms" type="number" min="0" class="sb-input" value="${esc(p.bathrooms)}" /></div>
          <div class="sb-field"><label>楼层 / ชั้นหรือลักษณะ</label><input name="floor" class="sb-input" value="${esc(p.floor)}" placeholder="25F / 2F" /></div>
          <div class="sb-field"><label>租期 / 产权说明 (สัญญาเช่า / โฉนด)</label><input name="lease_term" class="sb-input" value="${esc(p.lease_term || '')}" placeholder="1年起租 · 押二付一 / สัญญา 1 ปี" /></div>

          <div class="sb-field span-2">
            <label>政策与标记 / เงื่อนไขพิเศษ</label>
            <div class="sb-check-row">
              <label class="sb-check-label"><input type="checkbox" name="pet_friendly" ${p.pet_friendly ? 'checked' : ''} /> ${esc(t('petFriendly'))}</label>
              <label class="sb-check-label"><input type="checkbox" name="smoking_allowed" ${p.smoking_allowed ? 'checked' : ''} /> ${esc(t('smokingOk'))}</label>
              <label class="sb-check-label"><input type="checkbox" name="foreign_quota" ${p.foreign_quota ? 'checked' : ''} /> ${esc(t('foreignQuota'))}</label>
              <label class="sb-check-label"><input type="checkbox" name="featured" ${p.featured ? 'checked' : ''} /> Featured</label>
            </div>
          </div>

          <div class="sb-field span-2">
            <label>配套设施 / สิ่งอำนวยความสะดวก</label>
            <div class="sb-check-row">
              ${FACILITIES.map((fac) => `
                <label class="sb-check-label">
                  <input type="checkbox" name="facilities" value="${esc(fac.id)}" ${p.facilities.includes(fac.id) ? 'checked' : ''} />
                  ${esc(fac.zh)} (${esc(fac.th)})
                </label>
              `).join('')}
            </div>
          </div>

          <div class="sb-field span-2"><label>中文标题 (หัวข้อภาษาจีน)</label><input name="title_zh" class="sb-input" value="${esc(p.title_zh)}" placeholder="例如：拉玛九核心高层两房，近MRT，可养宠" /></div>
          <div class="sb-field span-2"><label>ชื่อทรัพย์ภาษาไทย</label><input name="title_th" class="sb-input" value="${esc(p.title_th)}" placeholder="เช่น คอนโด 2 ห้องนอน พระราม 9 ใกล้ MRT" /></div>
          <div class="sb-field span-2"><label>English Title (Optional)</label><input name="title_en" class="sb-input" value="${esc(p.title_en)}" /></div>
          <div class="sb-field span-2"><label>中文详情描述</label><textarea name="desc_zh" rows="3" class="sb-textarea">${esc(p.desc_zh)}</textarea></div>
          <div class="sb-field span-2"><label>รายละเอียดภาษาไทย</label><textarea name="desc_th" rows="3" class="sb-textarea">${esc(p.desc_th)}</textarea></div>
          <div class="sb-field span-2"><label>English Description (Optional)</label><textarea name="desc_en" rows="2" class="sb-textarea">${esc(p.desc_en)}</textarea></div>

          <div class="sb-field span-2">
            <label>${esc(t('uploadPhotos'))}</label>
            <input id="sb-photo-upload" type="file" accept="image/jpeg,image/png,image/webp" multiple class="sb-input" />
            <div class="sb-upload-grid">
              ${imgs.map((url, idx) => `
                <div class="sb-upload-item">
                  <img src="${esc(assetUrl(url))}" alt="Photo ${idx + 1}" />
                  <button type="button" class="sb-upload-remove" data-action="remove-form-img" data-idx="${idx}">&times;</button>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:20px;flex-wrap:wrap;">
          <button type="button" class="sb-btn sb-btn-outline" data-action="admin-tab" data-tab="listings">Cancel</button>
          <button type="submit" class="sb-btn sb-btn-primary" ${state.saving ? 'disabled' : ''}>${state.saving ? esc(t('saving')) : esc(t('saveListing'))}</button>
        </div>
      </form>
    `;
  }

  function renderAdminSettings() {
    return `
      <div style="display:grid;gap:18px;">
        <form id="sb-settings-form" class="sb-form-card">
          <h2 style="margin:0 0 14px;font-size:16px;color:var(--sb-forest-dark);">${esc(t('tabSettings'))}</h2>
          <div class="sb-form-grid">
            <div class="sb-field"><label>WeChat ID (微信号)</label><input name="wechat_id" class="sb-input" value="${esc(state.settings.wechat_id)}" required /></div>
            <div class="sb-field"><label>汇率 1 THB = ? RMB (อัตราแลกเปลี่ยน)</label><input name="rmb_rate" type="number" step="0.001" min="0.01" class="sb-input" value="${esc(state.settings.rmb_rate)}" required /></div>
            <div class="sb-field"><label>电话 / WhatsApp</label><input name="phone" class="sb-input" value="${esc(state.settings.phone)}" /></div>
            <div class="sb-field"><label>LINE ID (Optional)</label><input name="line_id" class="sb-input" value="${esc(state.settings.line_id)}" /></div>
            <div class="sb-field span-2">
              <label>${esc(t('uploadQr'))}</label>
              <input id="sb-qr-upload" type="file" accept="image/jpeg,image/png,image/webp" class="sb-input" />
              <div style="margin-top:10px;display:flex;align-items:center;gap:12px;">
                <img src="${esc(getQrImageUrl())}" alt="WeChat QR" style="width:100px;height:100px;object-fit:contain;border:1px solid var(--sb-border);border-radius:10px;padding:4px;background:#fff;" />
                <div style="font-size:12.5px;color:var(--sb-muted);">Active WeChat QR shown in Hero & Concierge Modal</div>
              </div>
            </div>
          </div>
          <div style="margin-top:16px;display:flex;justify-content:flex-end;">
            <button type="submit" class="sb-btn sb-btn-primary">Save Settings</button>
          </div>
        </form>

        <form id="sb-password-form" class="sb-form-card">
          <h2 style="margin:0 0 14px;font-size:16px;color:var(--sb-forest-dark);">修改管理员密码 / เปลี่ยนรหัสผ่านแอดมิน</h2>
          <div class="sb-form-grid">
            <div class="sb-field"><label>当前密码 / รหัสผ่านเดิม</label><input name="currentPassword" type="password" class="sb-input" required /></div>
            <div class="sb-field"><label>新密码 (至少8位) / รหัสผ่านใหม่</label><input name="newPassword" type="password" minlength="8" class="sb-input" required /></div>
          </div>
          <div style="margin-top:16px;display:flex;justify-content:flex-end;">
            <button type="submit" class="sb-btn sb-btn-outline">Update Password</button>
          </div>
        </form>
      </div>
    `;
  }

  function render() {
    const rootEl = document.getElementById('app');
    rootEl.classList.toggle('sb-xmas', isChristmasMode());
    rootEl.innerHTML = `
      ${renderGlobalSnow()}
      ${renderXmasRibbon()}
      ${renderHeader()}
      ${renderFairyLights()}
      ${state.view === 'admin' ? renderAdminView() : renderPublicView()}
      ${renderDetailModal()}
      ${renderCompareModal()}
      ${renderWechatModal()}
      ${renderGiftModal()}
      ${renderInstallModal()}
      ${renderLightbox()}
    `;
    bindDynamicInputs();
  }

  function renderPreserveFocus(id, caret) {
    render();
    const el = document.getElementById(id);
    if (el) {
      el.focus();
      if (typeof caret === 'number' && el.setSelectionRange) {
        try { el.setSelectionRange(caret, caret); } catch {}
      }
    }
  }

  function bindDynamicInputs() {
    const bindText = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', (e) => { fn(e.target.value); renderPreserveFocus(id, e.target.selectionStart); });
    };
    bindText('sb-search-input', (v) => { state.filters.q = v; });
    bindText('sb-min-area', (v) => { state.filters.minArea = v; state.filters.areaPresetId = 'custom'; });
    bindText('sb-max-area', (v) => { state.filters.maxArea = v; state.filters.areaPresetId = 'custom'; });
    bindText('sb-admin-search', (v) => { state.adminQuery = v; });

    const bindCh = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('change', (e) => { fn(e.target.value); render(); }); };
    bindCh('sb-zone-select', (v) => { state.filters.zone = v; });
    bindCh('sb-price-select', (v) => { state.filters.priceRangeId = v; });
    bindCh('sb-beds-select', (v) => { state.filters.beds = v; });
    bindCh('sb-sort-select', (v) => { state.filters.sort = v; });
    bindCh('sb-admin-status-filter', (v) => { state.adminStatusFilter = v; });

    const bDate = document.getElementById('sb-booking-date');
    if (bDate) bDate.addEventListener('change', (e) => { state.bookingDate = e.target.value; });
    const bNote = document.getElementById('sb-booking-note');
    if (bNote) bNote.addEventListener('input', (e) => { state.bookingNote = e.target.value; });

    const loginForm = document.getElementById('sb-login-form');
    if (loginForm) loginForm.addEventListener('submit', handleAdminLogin);

    const propForm = document.getElementById('sb-property-form');
    if (propForm) propForm.addEventListener('submit', handleSaveProperty);

    const photoInput = document.getElementById('sb-photo-upload');
    if (photoInput) photoInput.addEventListener('change', handlePhotoUpload);

    const qrInput = document.getElementById('sb-qr-upload');
    if (qrInput) qrInput.addEventListener('change', handleQrUpload);

    const settingsForm = document.getElementById('sb-settings-form');
    if (settingsForm) settingsForm.addEventListener('submit', handleSaveSettings);

    const pwForm = document.getElementById('sb-password-form');
    if (pwForm) pwForm.addEventListener('submit', handleChangePassword);

    document.querySelectorAll('[data-action="quick-status"]').forEach((sel) => {
      sel.addEventListener('change', async (e) => {
        const id = e.target.dataset.id;
        const status = e.target.value;
        const res = await fetch(`/api/admin/properties/${encodeURIComponent(id)}/status`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status })
        });
        if (res.ok) {
          const data = await res.json();
          state.properties = state.properties.map((x) => (x.id === id ? data.property : x));
          showToast(t('statusUpdated'));
          render();
        }
      });
    });
  }

  async function compressImageToDataUrl(file, maxDim = 1280, quality = 0.84) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const imgEl = new Image();
        imgEl.onerror = reject;
        imgEl.onload = () => {
          let { width, height } = imgEl;
          if (width > maxDim || height > maxDim) {
            if (width >= height) { height = Math.round((height * maxDim) / width); width = maxDim; }
            else { width = Math.round((width * maxDim) / height); height = maxDim; }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width; canvas.height = height;
          canvas.getContext('2d').drawImage(imgEl, 0, 0, width, height);
          const mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
          resolve(canvas.toDataURL(mime, quality));
        };
        imgEl.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function handlePhotoUpload(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    state.uploading = true;
    for (const file of files) {
      try {
        const dataUrl = await compressImageToDataUrl(file);
        const res = await fetch('/api/admin/upload', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dataUrl })
        });
        if (res.ok) { const data = await res.json(); state.formImages.push(data.url); }
      } catch (err) { console.error(err); }
    }
    state.uploading = false;
    render();
  }

  async function handleQrUpload(e) {
    const file = (e.target.files || [])[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file, 720, 0.92);
      const res = await fetch('/api/admin/upload', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dataUrl })
      });
      if (res.ok) {
        const { url } = await res.json();
        const saveRes = await fetch('/api/admin/settings', {
          method: 'PUT', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ wechat_qr_image: url })
        });
        if (saveRes.ok) {
          const data = await saveRes.json();
          state.settings = data.settings;
          showToast(t('settingsSaved'));
          render();
        }
      }
    } catch (err) { console.error(err); }
  }

  async function handleAdminLogin(e) {
    e.preventDefault();
    const username = document.getElementById('sb-login-user').value.trim();
    const password = document.getElementById('sb-login-pass').value;
    state.loginError = '';
    const res = await fetch('/api/admin/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    if (!res.ok) { state.loginError = t('loginError'); render(); return; }
    const data = await res.json();
    state.isAdmin = true; state.settings = data.settings; state.properties = data.properties; state.adminTab = 'listings';
    render();
  }

  async function handleSaveProperty(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = {
      code: fd.get('code'), deal_type: fd.get('deal_type'), property_type: fd.get('property_type'),
      status: fd.get('status'), zone: fd.get('zone'), transit: fd.get('transit'),
      rent_price: fd.get('rent_price'), sale_price: fd.get('sale_price'),
      area_sqm: fd.get('area_sqm'), land_sqwah: fd.get('land_sqwah'),
      bedrooms: fd.get('bedrooms'), bathrooms: fd.get('bathrooms'), floor: fd.get('floor'),
      lease_term: fd.get('lease_term'),
      pet_friendly: fd.get('pet_friendly') === 'on', smoking_allowed: fd.get('smoking_allowed') === 'on',
      foreign_quota: fd.get('foreign_quota') === 'on', featured: fd.get('featured') === 'on',
      facilities: fd.getAll('facilities'),
      title_zh: fd.get('title_zh'), title_th: fd.get('title_th'), title_en: fd.get('title_en'),
      desc_zh: fd.get('desc_zh'), desc_th: fd.get('desc_th'), desc_en: fd.get('desc_en'),
      images: state.formImages
    };
    state.saving = true; render();
    const isEdit = Boolean(state.editingId);
    const url = isEdit ? `/api/admin/properties/${encodeURIComponent(state.editingId)}` : '/api/admin/properties';
    const res = await fetch(url, { method: isEdit ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    state.saving = false;
    if (!res.ok) { showToast('Error saving property (check duplicate code)'); render(); return; }
    const data = await res.json();
    if (isEdit) state.properties = state.properties.map((x) => (x.id === data.property.id ? data.property : x));
    else state.properties = [data.property, ...state.properties];
    state.editingId = null; state.draftClone = null; state.formImages = []; state.adminTab = 'listings';
    showToast(t('savedSuccess')); render();
  }

  async function handleSaveSettings(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const res = await fetch('/api/admin/settings', {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ wechat_id: fd.get('wechat_id'), rmb_rate: fd.get('rmb_rate'), phone: fd.get('phone'), line_id: fd.get('line_id') })
    });
    if (res.ok) { const data = await res.json(); state.settings = data.settings; showToast(t('settingsSaved')); render(); }
  }

  async function handleChangePassword(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const res = await fetch('/api/admin/password', {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword: fd.get('currentPassword'), newPassword: fd.get('newPassword') })
    });
    if (res.ok) { e.target.reset(); showToast(t('passwordChanged')); }
    else showToast(t('loginError'));
  }

  document.addEventListener('click', async (e) => {
    const stopEl = e.target.closest('[data-stop="1"]');
    const actEl = e.target.closest('[data-action]');
    if (!actEl) return;

    const action = actEl.dataset.action;
    if ((action === 'close-modal' || action === 'close-wechat-backdrop' || action === 'close-compare-backdrop' || action === 'close-gift-backdrop') && stopEl) return;

    if (action === 'toggle-fav') {
      e.stopPropagation();
      const id = actEl.dataset.id;
      if (state.favorites.has(id)) state.favorites.delete(id); else state.favorites.add(id);
      localStorage.setItem('sb_favorites', JSON.stringify(Array.from(state.favorites)));
      render(); return;
    }
    if (action === 'toggle-compare') {
      e.stopPropagation();
      const id = actEl.dataset.id;
      const idx = state.compareIds.indexOf(id);
      if (idx >= 0) {
        state.compareIds.splice(idx, 1);
        if (state.compareIds.length === 0) state.showCompareModal = false;
      } else {
        if (state.compareIds.length >= 3) { showToast(t('compareMaxMsg')); return; }
        state.compareIds.push(id);
      }
      render(); return;
    }
    if (action === 'open-wechat-card') {
      e.stopPropagation();
      state.wechatContextCode = actEl.dataset.code || '';
      state.showWechatModal = true;
      render(); return;
    }
    if (action === 'gallery-step') {
      e.stopPropagation();
      const p = state.properties.find((x) => x.id === state.detailId);
      if (!p || !p.images.length) return;
      state.detailImgIdx = (state.detailImgIdx + Number(actEl.dataset.step) + p.images.length) % p.images.length;
      render(); return;
    }

    if (action === 'set-lang') { state.lang = actEl.dataset.lang; localStorage.setItem('sb_lang', state.lang); render(); }
    else if (action === 'go-home') { state.view = 'public'; state.detailId = null; if (!window.SB_PREVIEW_MODE && window.location.pathname !== '/') window.history.pushState({}, '', '/'); render(); }
    else if (action === 'go-admin') { state.view = 'admin'; state.detailId = null; if (!window.SB_PREVIEW_MODE && window.location.pathname !== '/admin') window.history.pushState({}, '', '/admin'); render(); }
    else if (action === 'toggle-fav-view') { state.favoritesOnly = !state.favoritesOnly; render(); }
    else if (action === 'dock-browse') { state.favoritesOnly = false; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    else if (action === 'dock-filter') { state.showAdvanced = true; render(); document.getElementById('sb-filter-section')?.scrollIntoView({ behavior: 'smooth' }); }
    else if (action === 'set-deal') { state.filters.deal = actEl.dataset.val; state.filters.priceRangeId = 'all'; render(); }
    else if (action === 'set-type') { state.filters.type = actEl.dataset.val; render(); }
    else if (action === 'set-zone-chip') { state.filters.zone = actEl.dataset.val; render(); }
    else if (action === 'toggle-filter') { const key = actEl.dataset.key; state.filters[key] = !state.filters[key]; render(); }
    else if (action === 'toggle-advanced') { state.showAdvanced = !state.showAdvanced; render(); }
    else if (action === 'set-area-preset') {
      const preset = AREA_PRESETS.find((x) => x.id === actEl.dataset.val) || AREA_PRESETS[0];
      state.filters.areaPresetId = preset.id;
      state.filters.minArea = preset.min > 0 ? String(preset.min) : '';
      state.filters.maxArea = preset.max > 0 ? String(preset.max) : '';
      render();
    }
    else if (action === 'set-baths') { state.filters.baths = Number(actEl.dataset.val || 0); render(); }
    else if (action === 'toggle-facility') {
      const val = actEl.dataset.val, idx = state.filters.facilities.indexOf(val);
      if (idx >= 0) state.filters.facilities.splice(idx, 1); else state.filters.facilities.push(val);
      render();
    }
    else if (action === 'remove-pill') {
      const key = actEl.dataset.key;
      if (key === 'fav') state.favoritesOnly = false;
      else if (key === 'deal') { state.filters.deal = 'all'; state.filters.priceRangeId = 'all'; }
      else if (key === 'type') state.filters.type = 'all';
      else if (key === 'zone') state.filters.zone = 'all';
      else if (key === 'price') state.filters.priceRangeId = 'all';
      else if (key === 'beds') state.filters.beds = 'all';
      else if (key === 'baths') state.filters.baths = 0;
      else if (key === 'area') { state.filters.minArea = ''; state.filters.maxArea = ''; state.filters.areaPresetId = 'all'; }
      else if (key === 'pet' || key === 'smoking' || key === 'foreignQuota') state.filters[key] = false;
      else if (key === 'q') state.filters.q = '';
      else if (key.startsWith('fac:')) state.filters.facilities = state.filters.facilities.filter((x) => x !== key.slice(4));
      render();
    }
    else if (action === 'reset-filters') { resetAllFilters(); }
    else if (action === 'open-detail') { state.showCompareModal = false; state.detailId = actEl.dataset.id; state.detailImgIdx = 0; render(); }
    else if (action === 'close-detail' || action === 'close-modal') { state.detailId = null; render(); }
    else if (action === 'gallery-jump') { state.detailImgIdx = Number(actEl.dataset.idx); render(); }
    else if (action === 'open-lightbox') { state.lightboxSrc = actEl.dataset.src || ''; render(); }
    else if (action === 'close-lightbox') { state.lightboxSrc = ''; render(); }
    else if (action === 'open-compare') {
      if (state.compareIds.length === 0) { showToast(t('compareMaxMsg')); return; }
      state.showCompareModal = true; render();
    }
    else if (action === 'close-compare' || action === 'close-compare-backdrop') { state.showCompareModal = false; render(); }
    else if (action === 'clear-compare') { state.compareIds = []; state.showCompareModal = false; render(); }
    else if (action === 'copy-compare-booking') {
      const selected = state.compareIds.map((id) => state.properties.find((p) => p.id === id)).filter(Boolean);
      const lines = [
        '您好，我想预约连看以下 Serenity Bliss 对比房源：',
        ...selected.map((p, i) => `${i + 1}. [${p.code}] ${getPropTitle(p)} (${p.rent_price ? formatThbRent(p.rent_price) : formatThbSale(p.sale_price)})`),
        `微信号：${state.settings.wechat_id}`
      ];
      copyText(lines.join('\n'), t('compareCopied'));
      state.showWechatModal = true;
      state.wechatContextCode = selected.map((p) => p.code).join(' / ');
      render();
    }
    else if (action === 'set-booking-mode') { state.bookingMode = actEl.dataset.val; render(); }
    else if (action === 'submit-booking') {
      const p = state.properties.find((x) => x.id === actEl.dataset.id);
      if (!p) return;
      const modeText = state.bookingMode === 'video' ? t('bookingVideo') : t('bookingInPerson');
      const lines = [
        `【预约看房】Serenity Bliss 房源 ${p.code}`,
        `${getPropTitle(p)}`,
        `看房方式：${modeText}`,
        state.bookingDate ? `意向日期：${state.bookingDate}` : '',
        state.bookingNote.trim() ? `备注需求：${state.bookingNote.trim()}` : '',
        `顾问微信：${state.settings.wechat_id}`
      ].filter(Boolean);
      copyText(lines.join('\n'), t('bookingCopied'));
      state.wechatContextCode = p.code;
      state.showWechatModal = true;
      render();
    }
    else if (action === 'open-wechat') { state.wechatContextCode = actEl.dataset.code || ''; state.showWechatModal = true; render(); }
    else if (action === 'close-wechat' || action === 'close-wechat-backdrop') { state.showWechatModal = false; render(); }
    else if (action === 'open-gift') { spawnSparkles(e.clientX, e.clientY, 12); state.showGiftModal = true; render(); }
    else if (action === 'close-gift' || action === 'close-gift-backdrop') { state.showGiftModal = false; render(); }
    else if (action === 'toggle-snow') { state.snowEnabled = !state.snowEnabled; spawnSparkles(e.clientX, e.clientY, 6); render(); }
    else if (action === 'toggle-music') { spawnSparkles(e.clientX, e.clientY, 8); toggleMusicBox(); }
    else if (action === 'toggle-xmas-theme') {
      state.xmasUserEnabled = !state.xmasUserEnabled;
      try { localStorage.setItem('sb_xmas_pref', state.xmasUserEnabled ? '1' : '0'); } catch {}
      if (!state.xmasUserEnabled) {
        stopMusicBox();
        state.showGiftModal = false;
        showToast(t('xmasSwitchedOff'));
      } else {
        showToast(t('xmasSwitchedOn'));
      }
      render();
      if (state.xmasUserEnabled) spawnSparkles(e.clientX, e.clientY, 12);
    }
    else if (action === 'tap-snowman') {
      spawnSparkles(e.clientX, e.clientY, 14);
      const list = t('snowmanBlessings').split('|');
      const msg = list[state.wishIndex % list.length];
      state.wishIndex++;
      showToast(msg);
    }
    else if (action === 'claim-gift') {
      const msg = state.lang === 'th'
        ? `Merry Christmas! ขอรับสิทธิ์บริการพิเศษช่วงคริสต์มาสจาก Serenity Bliss (นัดชมทรัพย์ / วิดีโอคอลดูห้อง) — WeChat: ${state.settings.wechat_id}`
        : `Merry Christmas! 我想领取 Serenity Bliss 圣诞专属 VIP 看房礼遇（专车/视频带看）— 微信号：${state.settings.wechat_id}`;
      copyText(msg, t('giftClaimCopied'));
      state.showGiftModal = false;
      state.wechatContextCode = 'XMAS-VIP';
      state.showWechatModal = true;
      render();
    }
    else if (action === 'copy-wechat') { copyText(state.settings.wechat_id, t('wechatCopied', { id: state.settings.wechat_id })); }
    else if (action === 'copy-inquiry') {
      const p = state.properties.find((x) => x.id === actEl.dataset.id);
      if (!p) return;
      const priceText = p.rent_price ? formatThbRent(p.rent_price) : formatThbSale(p.sale_price);
      copyText(`您好，我想咨询 Serenity Bliss 房源 [${p.code}] ${getPropTitle(p)} (${priceText})，微信号：${state.settings.wechat_id}`, t('inquiryCopied'));
    }
    else if (action === 'copy-share') {
      const p = state.properties.find((x) => x.id === actEl.dataset.id);
      if (!p) return;
      const lines = [
        `【Serenity Bliss 曼谷严选房源】${p.code}`,
        getPropTitle(p),
        `区域：${getZoneLabel(p.zone, true)}${p.transit ? ` (${p.transit})` : ''}`,
        p.rent_price ? `租金：${formatThbRent(p.rent_price)} (${formatRmbRent(p.rent_price)})` : '',
        p.sale_price ? `售价：${formatThbSale(p.sale_price)} (${formatRmbSale(p.sale_price)})` : '',
        `面积：${formatAreaText(p)} | ${p.pet_friendly ? '可养宠物' : '不可养宠物'} | ${p.smoking_allowed ? '可吸烟' : '不可吸烟'}`,
        p.lease_term ? `条件：${p.lease_term}` : '',
        `预约看房请加微信：${state.settings.wechat_id}`
      ].filter(Boolean);
      copyText(lines.join('\n'), t('shareCopied'));
    }
    else if (action === 'admin-tab') {
      state.adminTab = actEl.dataset.tab;
      if (state.adminTab === 'editor' && !state.editingId && !state.draftClone) state.formImages = [];
      render();
    }
    else if (action === 'admin-new') { state.editingId = null; state.draftClone = null; state.formImages = []; state.adminTab = 'editor'; render(); }
    else if (action === 'admin-edit') {
      const p = state.properties.find((x) => x.id === actEl.dataset.id);
      if (!p) return;
      state.editingId = p.id; state.draftClone = null; state.formImages = [...(p.images || [])]; state.adminTab = 'editor'; render();
    }
    else if (action === 'admin-duplicate') {
      const p = state.properties.find((x) => x.id === actEl.dataset.id);
      if (!p) return;
      state.editingId = null;
      state.draftClone = { ...p, code: '' };
      state.formImages = [...(p.images || [])];
      state.adminTab = 'editor';
      showToast(t('duplicatedMsg'));
      render();
    }
    else if (action === 'remove-form-img') { state.formImages.splice(Number(actEl.dataset.idx), 1); render(); }
    else if (action === 'admin-delete') {
      const code = actEl.dataset.code;
      if (!window.confirm(t('confirmDelete', { code }))) return;
      const res = await fetch(`/api/admin/properties/${encodeURIComponent(actEl.dataset.id)}`, { method: 'DELETE' });
      if (res.ok) { state.properties = state.properties.filter((x) => x.id !== actEl.dataset.id); render(); }
    }
    else if (action === 'admin-logout') { await fetch('/api/admin/logout', { method: 'POST' }); state.isAdmin = false; render(); }
    else if (action === 'open-install') {
      if (deferredInstallPrompt) {
        try {
          deferredInstallPrompt.prompt();
          const choice = await deferredInstallPrompt.userChoice;
          if (choice && choice.outcome === 'accepted') {
            deferredInstallPrompt = null;
          }
        } catch {
          state.showInstallModal = true;
        }
        render();
      } else {
        state.showInstallModal = true;
        render();
      }
    }
    else if (action === 'trigger-native-install') {
      if (deferredInstallPrompt) {
        try {
          deferredInstallPrompt.prompt();
          const choice = await deferredInstallPrompt.userChoice;
          if (choice && choice.outcome === 'accepted') {
            deferredInstallPrompt = null;
            state.showInstallModal = false;
          }
        } catch {}
        render();
      }
    }
    else if (action === 'set-install-tab') {
      state.installTab = actEl.dataset.tab === 'android' ? 'android' : 'ios';
      render();
    }
    else if (action === 'copy-app-link') {
      const shareUrl = (window.SB_STATIC_PUBLIC && location.protocol.startsWith('http'))
        ? `${location.origin}${location.pathname}`
        : 'https://serenity-bliss.github.io/';
      copyText(shareUrl, t('pwaLinkCopied'));
    }
    else if (action === 'close-install' || action === 'close-install-backdrop') {
      state.showInstallModal = false;
      render();
    }
  });

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    render();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    state.isStandalone = true;
    state.showInstallModal = false;
    showToast(t('pwaInstalledToast'));
    render();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (state.lightboxSrc) { state.lightboxSrc = ''; render(); }
      else if (state.showInstallModal) { state.showInstallModal = false; render(); }
      else if (state.showGiftModal) { state.showGiftModal = false; render(); }
      else if (state.showWechatModal) { state.showWechatModal = false; render(); }
      else if (state.showCompareModal) { state.showCompareModal = false; render(); }
      else if (state.detailId) { state.detailId = null; render(); }
    }
  });

  async function bootstrap() {
    if (
      window.SB_STATIC_PUBLIC &&
      'serviceWorker' in navigator &&
      (location.protocol === 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost')
    ) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
    try {
      const res = await fetch(
        window.SB_STATIC_PUBLIC ? `./data/listings.json?t=${Date.now()}` : '/api/bootstrap',
        window.SB_STATIC_PUBLIC ? { cache: 'no-store' } : undefined
      );
      const data = await res.json();
      state.settings = { ...state.settings, ...(data.settings || {}) };
      state.properties = Array.isArray(data.properties) ? data.properties : [];
      state.isAdmin = Boolean(data.isAdmin);
    } catch (err) {
      console.error('Bootstrap failed:', err);
    }
    render();
  }

  bootstrap();
})();

