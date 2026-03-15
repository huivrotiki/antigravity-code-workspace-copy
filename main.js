import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fetchWorks, insertWork, updateWork, deleteWork, fetchSettings, saveSettings } from './supabase.js';
gsap.registerPlugin(ScrollTrigger);

window.W = [];
window.vIdx = 0;
window.vBusy = false;
let W = window.W, vIdx = window.vIdx, vBusy = window.vBusy;

async function loadWorks() {
  try {
    const data = await fetchWorks();
    window.W = data;
    W = window.W;
    renderAll();
    renderAW();
  } catch (err) {
    console.error("Failed to load works:", err);
  }
}

const DEFAULT_COLORS = { bg: '#060606', fg: '#e8e4df', accent: '#c4b5a4', orb: '#e8e4df' };
const DEFAULT_NOISE = 0.18;

async function loadSettings() {
  try {
    const s = await fetchSettings();
    if (s) {
      document.getElementById('sN').value = s.artistName || '';
      document.getElementById('sS').value = s.subtitle || '';
      document.getElementById('sAH').value = s.aboutHeading || '';
      document.getElementById('sAT').value = s.aboutText || '';
      document.getElementById('sI').value = s.instagramUrl || '';
      // Merge with defaults so missing colors don't leave orb colored
      s.colors = { ...DEFAULT_COLORS, ...(s.colors || {}) };
      if (s.noise === undefined) s.noise = DEFAULT_NOISE;
      ['B', 'F', 'A', 'O'].forEach(k => {
        const map = { B: 'bg', F: 'fg', A: 'accent', O: 'orb' };
        const val = s.colors[map[k]];
        if (val) {
          const p = document.getElementById('c' + k);
          const t = document.getElementById('c' + k + 't');
          if (p) p.value = val;
          if (t) t.value = val;
        }
      });
      document.getElementById('cN').value = s.noise;
      document.getElementById('cNt').textContent = s.noise;
      applySettings(s);
    }
  } catch (err) {
    console.error('Failed to load settings:', err);
    // Apply default B&W even on error
    applySettings({ colors: DEFAULT_COLORS, noise: DEFAULT_NOISE });
  }
}

function applySettings(s) {
  if (s.artistName) {
    document.getElementById('hT').textContent = s.artistName;
    document.getElementById('nLogo').textContent = s.artistName;
    document.getElementById('ftC').textContent = `\u00A9 ${s.artistName} ${new Date().getFullYear()}`;
  }
  if (s.subtitle) document.getElementById('hS').innerHTML = s.subtitle.replace(/·/g, '&middot;');
  if (s.aboutHeading) document.getElementById('aH').innerHTML = s.aboutHeading.replace(/\n/g, '<br>');
  if (s.aboutText) document.getElementById('aT').textContent = s.aboutText;
  if (s.instagramUrl) document.getElementById('cL').href = s.instagramUrl;
  if (s.colors) {
    const { bg, fg, accent, orb } = s.colors;
    if (bg) { document.documentElement.style.setProperty('--bg', bg); document.querySelector('html').style.background = bg; }
    if (fg) {
      document.documentElement.style.setProperty('--fg', fg);
      // Apply fg to hero title and nav (they use mix-blend-mode: difference with white)
      document.querySelectorAll('.hero h1, .n-logo').forEach(el => el.style.color = fg);
    }
    if (accent) document.documentElement.style.setProperty('--accent', accent);
    const applyShader = () => {
      if (!window.shaderMat) return false;
      if (s.noise !== undefined) window.shaderMat.uniforms.uNoiseVal.value = s.noise;
      if (bg) window.shaderMat.uniforms.uBgColor.value.set(bg);
      if (orb) window.shaderMat.uniforms.uLightColor.value.set(orb);
      return true;
    };
    if (!applyShader()) setTimeout(applyShader, 500);
  }
}

loadWorks();
loadSettings();



/* ═══ LOADER ═══ */
addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('out'), 400);

  // Delay hero stagger animations to let the loader fade out first
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 700);
});
// fallback if load event takes too long
setTimeout(() => {
  document.getElementById('loader').classList.add('out');
  document.body.classList.add('loaded');
}, 4000);

/* ═══ CURSOR ═══ */
const cd = document.getElementById('cd'), cr_ = document.getElementById('cr');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cd.style.left = mx - 2.5 + 'px'; cd.style.top = my - 2.5 + 'px'
});
!function a() {
  rx += (mx - rx) * .1; ry += (my - ry) * .1;
  cr_.style.left = rx - 20 + 'px'; cr_.style.top = ry - 20 + 'px'; requestAnimationFrame(a)
}();
function bindC() {
  document.querySelectorAll('.g-item,a,button').forEach(el => {
    el.addEventListener('mouseenter', () => cr_.classList.add('big'));
    el.addEventListener('mouseleave', () => cr_.classList.remove('big'))
  })
}

/* ═══ SERIES FILTER ═══ */
let activeSeries = 'all';
document.getElementById('seriesBar').addEventListener('click', e => {
  const btn = e.target.closest('.sb-btn');
  if (!btn) return;
  activeSeries = btn.dataset.series;
  document.querySelectorAll('.sb-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderAll();
});

/* ═══ GALLERY RENDER — single unified gallery ═══ */
function renderAll() {
  const vis = W.filter(w => w.visible && (activeSeries === 'all' || w.series === activeSeries));
  const block = document.getElementById('galleryBlock');
  block.innerHTML = '';

  vis.forEach((w) => {
    const item = document.createElement('div');
    item.className = `g-item ${w.bentoClass || ''}`.trim();
    item.dataset.id = w.id;
    item.dataset.hires = w.srcHires || '';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'g-item-img';
    const img = document.createElement('img');
    img.src = w.src;
    img.alt = w.title;
    img.loading = 'lazy';
    imgWrap.appendChild(img);

    const info = document.createElement('div');
    info.className = 'g-item-info';
    const title = document.createElement('div');
    title.className = 'g-item-title';
    title.textContent = w.title;
    const desc = document.createElement('div');
    desc.className = 'g-item-desc';
    desc.textContent = [w.medium, w.year].filter(Boolean).join(', ');
    info.appendChild(title);
    info.appendChild(desc);

    item.appendChild(imgWrap);
    item.appendChild(info);
    item.addEventListener('click', () => openV(w.id, item));
    block.appendChild(item);
  });

  bindC();
  initDiagonalScroll();
}

/* ═══ DIAGONAL SCROLL — lerp-based physics with layered parallax ═══ */
let _scrollRAF = null;
const SCROLL_CFG = {
  ease: 0.075,         // Lerp coefficient — lower = heavier/smoother
  diagonalFactor: 0.18, // How much X shifts per Y scroll
  imgSpeed: 0.6,       // Paintings move slower (parallax)
  textSpeed: 1.2,      // Text moves faster (parallax)
  current: { x: 0, y: 0 },
  target: { x: 0, y: 0 },
};

function initDiagonalScroll() {
  ScrollTrigger.getAll().forEach(st => st.kill());
  if (_scrollRAF) { cancelAnimationFrame(_scrollRAF); _scrollRAF = null; }

  const isMobile = window.innerWidth <= 680;
  const block = document.getElementById('galleryBlock');
  const items = document.querySelectorAll('.g-item');

  if (!isMobile && items.length > 0) {
    // Reset lerp state
    SCROLL_CFG.current.x = SCROLL_CFG.current.y = 0;
    SCROLL_CFG.target.x = SCROLL_CFG.target.y = 0;

    // Cache item data for parallax
    const itemData = [];
    items.forEach((item) => {
      const img = item.querySelector('.g-item-img');
      const info = item.querySelector('.g-item-info');
      const baseY = item.offsetTop;
      itemData.push({ el: item, img, info, baseY });
    });

    // Lerp animation loop
    function updateScroll() {
      const scrollY = window.scrollY;
      SCROLL_CFG.target.x = scrollY * -SCROLL_CFG.diagonalFactor;
      SCROLL_CFG.target.y = 0; // Y stays native

      // Lerp: current += (target - current) * ease
      SCROLL_CFG.current.x += (SCROLL_CFG.target.x - SCROLL_CFG.current.x) * SCROLL_CFG.ease;

      // Container diagonal drift (GPU-accelerated)
      block.style.transform = `translate3d(${SCROLL_CFG.current.x}px, 0, 0)`;

      // Per-item parallax: paintings slow, text fast
      const wrapTop = block.getBoundingClientRect().top;
      const vh = window.innerHeight;
      itemData.forEach(({ el, img, info, baseY }) => {
        const elRect = el.getBoundingClientRect();
        // Normalized progress: 0 when entering bottom, 1 when at top
        const progress = 1 - (elRect.top / vh);

        if (img) {
          const imgOffset = progress * 30 * (1 - SCROLL_CFG.imgSpeed);
          img.style.transform = `translate3d(0, ${imgOffset}px, 0)`;
        }
        if (info) {
          const textOffset = progress * 30 * (1 - SCROLL_CFG.textSpeed);
          info.style.transform = `translate3d(0, ${textOffset}px, 0)`;
        }
      });

      _scrollRAF = requestAnimationFrame(updateScroll);
    }
    _scrollRAF = requestAnimationFrame(updateScroll);
  }

  // Fade-in on scroll for each item (with viewport fallback)
  const viewportBottom = window.scrollY + window.innerHeight;
  items.forEach((item, i) => {
    const itemTop = item.getBoundingClientRect().top + window.scrollY;
    const alreadyInView = itemTop < viewportBottom;

    if (alreadyInView) {
      gsap.set(item, { opacity: 1, y: 0 });
    } else {
      gsap.set(item, { opacity: 0, y: 60 });
      gsap.to(item, {
        opacity: 1, y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 92%',
          end: 'top 60%',
          scrub: false,
          toggleActions: 'play none none none'
        },
        delay: (i % 3) * 0.1
      });
    }
  });

  ScrollTrigger.refresh();
}

function observeRv() {
  const obs = new IntersectionObserver(en => {
    en.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('vis'); obs.unobserve(e.target) }
    })
  }, { threshold: .1 });
  document.querySelectorAll('.rv:not(.vis)').forEach(el => obs.observe(el));
}
observeRv();

/* ═══ VIEWER — opacity fade + 3D depth transitions ═══ */
const viewer = document.getElementById('viewer'), vS = document.getElementById('vS');
let vFullscreen = false;
function getV() { return W.filter(w => w.visible && (activeSeries === 'all' || w.series === activeSeries)) }

function openV(wid, clickedEl) {
  const vis = getV(); vIdx = vis.findIndex(w => w.id === wid); if (vIdx < 0) return;
  vFullscreen = false; viewer.classList.remove('fullscreen');
  while (vS.firstChild) vS.removeChild(vS.firstChild);

  const w = vis[vIdx];
  const img = document.createElement('img');
  // Progressive render: start with existing src (WebP preview), load hi-res in background
  img.src = w.src;
  img.alt = w.title;
  img.className = 'v-img active';
  vS.appendChild(img);
  viewer.classList.remove('closing'); viewer.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Progressive loading: preload hi-res AVIF and swap seamlessly
  if (w.srcHires && w.srcHires !== w.src) {
    const hiRes = new Image();
    hiRes.onload = () => { img.src = hiRes.src; img.classList.add('hires-loaded'); };
    hiRes.src = w.srcHires;
  }

  // FLIP animation: thumbnail → fullscreen
  const thumbImg = clickedEl?.querySelector('.g-item-img img');
  if (thumbImg) {
    const from = thumbImg.getBoundingClientRect();
    const toW = window.innerWidth * 0.85;
    const toH = window.innerHeight * 0.85;
    const toX = (window.innerWidth - toW) / 2;
    const toY = (window.innerHeight - toH) / 2;
    gsap.set(img, {
      position: 'fixed', left: from.left, top: from.top,
      width: from.width, height: from.height, opacity: 1, z: 0
    });
    gsap.to(img, {
      left: toX, top: toY, width: toW, height: toH,
      duration: 0.55, ease: 'power3.out',
      onComplete: () => { gsap.set(img, { clearProps: 'position,left,top,width,height' }); }
    });
  } else {
    gsap.set(img, { opacity: 0, scale: 0.9, z: -100 });
    gsap.to(img, { opacity: 1, scale: 1, z: 0, duration: 0.6, ease: 'power2.out' });
  }
  updVI();
}

function updVI() {
  const vis = getV(), w = vis[vIdx];
  document.getElementById('vT').textContent = w.title;
  document.getElementById('vC').textContent = String(vIdx + 1).padStart(2, '0') + ' / ' + String(vis.length).padStart(2, '0');
}

function navV(d) {
  if (vBusy) return; vBusy = true;
  const vis = getV();
  vIdx = (vIdx + d + vis.length) % vis.length;

  const oldImg = vS.querySelector('.v-img.active');
  const newImg = document.createElement('img');
  newImg.src = vis[vIdx].src; newImg.alt = vis[vIdx].title;
  newImg.className = 'v-img incoming';

  // 3D depth: new slides from side with Z-depth
  const dir = d > 0 ? 1 : -1;
  gsap.set(newImg, { x: dir * 300, opacity: 0, scale: 0.8, z: -200 });
  vS.appendChild(newImg);

  const tl = gsap.timeline({
    onComplete() {
      if (oldImg) oldImg.remove();
      newImg.classList.remove('incoming');
      newImg.classList.add('active');
      vBusy = false;
    }
  });

  if (oldImg) {
    tl.to(oldImg, {
      x: -dir * 200, opacity: 0, scale: 0.85, z: -150,
      duration: 0.45, ease: 'power3.in'
    }, 0);
  }
  tl.to(newImg, {
    x: 0, opacity: 1, scale: 1, z: 0,
    duration: 0.55, ease: 'power2.out'
  }, 0.2);

  updVI();
}

/* Mouse parallax in viewer */
viewer.addEventListener('mousemove', e => {
  const img = vS.querySelector('.v-img.active');
  if (!img || vFullscreen) return;
  const cx = (e.clientX / innerWidth - 0.5) * 20;
  const cy = (e.clientY / innerHeight - 0.5) * 12;
  gsap.to(img, { x: cx, y: cy, rotateY: cx * 0.3, rotateX: -cy * 0.3, duration: 0.6, ease: 'power2.out' });
});

/* Double-click / double-tap → fullscreen */
vS.addEventListener('dblclick', () => {
  vFullscreen = !vFullscreen;
  viewer.classList.toggle('fullscreen', vFullscreen);
  const img = vS.querySelector('.v-img.active');
  if (img) gsap.to(img, { x: 0, y: 0, rotateX: 0, rotateY: 0, duration: 0.4 });
});

function closeV() {
  vFullscreen = false; viewer.classList.remove('fullscreen');
  const img = vS.querySelector('.v-img');
  if (img) {
    gsap.to(img, { scale: 0.85, opacity: 0, z: -100, duration: 0.35, ease: 'power2.in' });
  }
  setTimeout(() => {
    viewer.classList.add('closing'); viewer.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { while (vS.firstChild) vS.removeChild(vS.firstChild) }, 500);
  }, 250);
}

document.getElementById('vX').addEventListener('click', closeV);
viewer.addEventListener('click', e => { if (e.target === viewer || e.target === vS) closeV() });
document.getElementById('vP').addEventListener('click', e => { e.stopPropagation(); navV(-1) });
document.getElementById('vN').addEventListener('click', e => { e.stopPropagation(); navV(1) });
document.addEventListener('keydown', e => {
  if (!viewer.classList.contains('open')) return;
  if (e.key === 'Escape') closeV(); if (e.key === 'ArrowLeft') navV(-1); if (e.key === 'ArrowRight') navV(1)
});
/* Swipe support */
let tx = 0, ty = 0;
viewer.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY }, { passive: true });
viewer.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - tx;
  const dy = e.changedTouches[0].clientY - ty;
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) navV(dx > 0 ? -1 : 1);
});

/* ═══ TOAST ═══ */
function toast(m) {
  const t = document.getElementById('toast'); t.textContent = m;
  t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2200)
}

/* ═══════════════════════════════════════════════
   ADMIN — SECRET ENTRY
   
   How to enter admin panel:
   1) Add #secret-admin to URL → site.com/#secret-admin
   2) Triple-click the © copyright text in footer
   
   No visible buttons or links for visitors.
   ═══════════════════════════════════════════════ */
const adm = document.getElementById('adm');
const ADM_PASS = 'cryngelove';
let admAuthed = false;

function tryOpenAdmin() {
  if (admAuthed) { adm.classList.add('open'); renderAW(); return; }
  const pw = prompt('Password:');
  if (pw === ADM_PASS) { admAuthed = true; adm.classList.add('open'); renderAW(); }
  else if (pw !== null) toast('Wrong password');
}

// Entry method 1: hash in URL
function checkAdmHash() {
  if (location.hash === '#secret-admin') {
    tryOpenAdmin();
    history.replaceState(null, '', location.pathname);
  }
}
checkAdmHash();
addEventListener('hashchange', checkAdmHash);

// Entry method 2: triple-click on copyright
let ftClk = 0, ftTm = null;
document.getElementById('ftC').addEventListener('click', () => {
  ftClk++;
  if (ftClk >= 3) { ftClk = 0; clearTimeout(ftTm); tryOpenAdmin(); return }
  clearTimeout(ftTm); ftTm = setTimeout(() => { ftClk = 0 }, 700);
});

document.getElementById('admX').addEventListener('click', () => adm.classList.remove('open'));

function renderAW() {
  const g = document.getElementById('awG'); g.innerHTML = '';
  W.forEach(w => {
    const c = document.createElement('div'); c.className = 'awc' + (w.visible ? '' : ' hid');
    c.innerHTML = `<img src="${w.src}" alt="${w.title}"><div class="awc-b"><div class="awc-t">${w.title}</div><div class="awc-i">${w.idx}</div><div class="awc-btns">
      <button class="btn btn-g we" data-id="${w.id}">Edit</button>
      <button class="btn btn-g wt" data-id="${w.id}">${w.visible ? 'Hide' : 'Show'}</button>
      <button class="btn btn-d wd" data-id="${w.id}">Del</button></div></div>`;
    g.appendChild(c)
  });
  const a = document.createElement('div'); a.className = 'awa';
  a.innerHTML = '<span class="pl">+</span><span>Add Work</span>';
  a.addEventListener('click', addW); g.appendChild(a);
  g.querySelectorAll('.we').forEach(b => b.addEventListener('click', () => openE(b.dataset.id)));
  g.querySelectorAll('.wt').forEach(b => b.addEventListener('click', async () => {
    const w = W.find(x => x.id === b.dataset.id);
    if (w) {
      w.visible = !w.visible;
      renderAW(); renderAll(); toast(w.visible ? 'Shown' : 'Hidden');
    }
  }));
  g.querySelectorAll('.wd').forEach(b => b.addEventListener('click', async () => {
    if (confirm('Delete?')) {
      const wid = b.dataset.id;
      try { await deleteWork(wid); } catch (e) { console.error(e); }
      W = W.filter(x => x.id !== wid);
      window.W = W;
      renderAW(); renderAll(); toast('Deleted');
    }
  }));
}
let eId = null; const emB = document.getElementById('emB');
function openE(id) {
  eId = id; const w = W.find(x => x.id === id); if (!w) return;
  document.getElementById('eT').value = w.title; document.getElementById('eI').value = w.idx;
  document.getElementById('eSr').value = w.series || '';
  emB.classList.add('open')
}
document.getElementById('eC').addEventListener('click', () => emB.classList.remove('open'));
document.getElementById('eS').addEventListener('click', async () => {
  const w = W.find(x => x.id === eId);
  if (w) {
    w.title = document.getElementById('eT').value;
    w.idx = document.getElementById('eI').value;
    w.series = document.getElementById('eSr').value;
    await updateWork(eId, { title: w.title, idx: w.idx, series: w.series });
    renderAW(); renderAll(); toast('Updated');
  }
  emB.classList.remove('open');
});
function compressImage(file, maxW = 1600, quality = 0.82) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      const ratio = Math.min(maxW / img.width, maxW / img.height, 1);
      const w = Math.round(img.width * ratio);
      const h = Math.round(img.height * ratio);
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      c.getContext('2d').drawImage(img, 0, 0, w, h);
      resolve(c.toDataURL('image/webp', quality));
    };
    img.src = URL.createObjectURL(file);
  });
}

function addW() {
  const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*';
  i.addEventListener('change', async e => {
    const f = e.target.files[0]; if (!f) return;
    toast('Compressing...');
    const compressed = await compressImage(f);
    const num = String(W.length + 1).padStart(3, '0');
    const newWork = { src: compressed, title: `artwork ${num}`, idx: num, series: '' };
    const saved = await insertWork(newWork);
    W.push({ ...saved, visible: true });
    window.W = W;
    renderAW(); renderAll(); toast('Added');
  });
  i.click();
}

document.getElementById('sSv').addEventListener('click', async () => {
  const settings = {
    artistName: document.getElementById('sN').value,
    subtitle: document.getElementById('sS').value,
    aboutHeading: document.getElementById('sAH').value,
    aboutText: document.getElementById('sAT').value,
    instagramUrl: document.getElementById('sI').value,
    colors: {
      bg: document.getElementById('cBt').value,
      fg: document.getElementById('cFt').value,
      accent: document.getElementById('cAt').value,
      orb: document.getElementById('cOt').value
    },
    noise: parseFloat(document.getElementById('cN').value)
  };
  applySettings(settings);
  try {
    await saveSettings(settings);
    toast('Settings saved');
  } catch (err) {
    console.error('Failed to save settings:', err);
    toast('Save failed — check console');
  }
});
/* Admin: Reset to B&W — also saves immediately */
document.getElementById('resetBW')?.addEventListener('click', async () => {
  const bw = { B: '#060606', F: '#e8e4df', A: '#c4b5a4', O: '#e8e4df' };
  Object.entries(bw).forEach(([k, v]) => {
    document.getElementById('c' + k).value = v;
    document.getElementById('c' + k + 't').value = v;
  });
  // Apply + save immediately
  const settings = {
    colors: DEFAULT_COLORS,
    noise: DEFAULT_NOISE,
    artistName: document.getElementById('sN').value,
    subtitle: document.getElementById('sS').value,
    aboutHeading: document.getElementById('sAH').value,
    aboutText: document.getElementById('sAT').value,
    instagramUrl: document.getElementById('sI').value,
  };
  applySettings(settings);
  try { await saveSettings(settings); toast('Reset to B&W & saved'); }
  catch (e) { toast('Reset applied locally'); }
});

/* Admin: Random complementary colors — applies immediately via CSS vars + shader */
document.getElementById('randomColors')?.addEventListener('click', () => {
  const hue = Math.random() * 360;
  const hsl = (h, s, l) => {
    l /= 100; s /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = n => { const k = (n + h / 30) % 12; return Math.max(0, Math.min(255, Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))))); };
    return '#' + [f(0), f(8), f(4)].map(x => x.toString(16).padStart(2, '0')).join('');
  };
  const map = { B: 'bg', F: 'fg', A: 'accent', O: 'orb' };
  const generated = { B: hsl(hue, 15, 4), F: hsl((hue + 180) % 360, 20, 90), A: hsl((hue + 30) % 360, 40, 65), O: hsl(hue, 25, 85) };

  // Update picker + text inputs
  Object.entries(generated).forEach(([k, v]) => {
    document.getElementById('c' + k).value = v;
    document.getElementById('c' + k + 't').value = v;
  });

  // Build colors object and apply immediately (colors-only, no layout/z-index/filter side effects)
  const colors = {};
  Object.entries(generated).forEach(([k, v]) => { colors[map[k]] = v; });
  applySettings({ colors, noise: parseFloat(document.getElementById('cN').value) });
  toast('Random palette applied');
});

/* Admin: Font selectors */
document.getElementById('fontSelect')?.addEventListener('change', e => {
  document.documentElement.style.setProperty('--font-body', e.target.value);
  document.documentElement.style.setProperty('--font-gallery', e.target.value);
  toast('Body font changed');
});
document.getElementById('headingFontSelect')?.addEventListener('change', e => {
  document.documentElement.style.setProperty('--font-hero', e.target.value);
  document.documentElement.style.setProperty('--font-nav', e.target.value);
  toast('Heading font changed');
});

/* Admin: Upload ambient sound */
document.getElementById('uploadSound')?.addEventListener('click', () => {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*';
  inp.addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { localStorage.setItem('ambientSrc', r.result); if (ambientAudio) { ambientAudio.src = r.result; ambientAudio.play().catch(() => {}); } toast('Sound uploaded'); };
    r.readAsDataURL(f);
  });
  inp.click();
});

['B', 'F', 'A', 'O'].forEach(k => {
  const p = document.getElementById('c' + k), t = document.getElementById('c' + k + 't');
  p.addEventListener('input', () => { t.value = p.value });
  t.addEventListener('input', () => { if (/^#[0-9a-f]{6}$/i.test(t.value)) p.value = t.value })
});
const cN = document.getElementById('cN'), cNt = document.getElementById('cNt');
cN.addEventListener('input', () => cNt.textContent = cN.value);
const cBl = document.getElementById('cBl'), cBlt = document.getElementById('cBlt');
if (cBl && cBlt) {
  cBl.addEventListener('input', () => { cBlt.textContent = cBl.value; window._orbBlurMax = parseFloat(cBl.value); });
}
window._orbBlurMax = 4; // default

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const href = a.getAttribute('href');
    if (href === '#') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const t = document.querySelector(href); if (t) t.scrollIntoView({ behavior: 'smooth' })
  })
});

/* ═══ AMBIENT SOUND ═══ */
let ambientAudio = null, ambientMuted = false;
const defaultAmbientUrl = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA='; // silent placeholder

function initAmbient() {
  const btn = document.getElementById('soundToggle');
  if (!btn) return;
  ambientAudio = new Audio();
  ambientAudio.loop = true;
  ambientAudio.volume = 0.15;
  // Try to load custom audio from admin or use default silence
  const customSrc = localStorage.getItem('ambientSrc');
  ambientAudio.src = customSrc || defaultAmbientUrl;

  document.addEventListener('click', function startAudio() {
    if (ambientAudio.paused && !ambientMuted) {
      ambientAudio.play().catch(() => {});
    }
    document.removeEventListener('click', startAudio);
  }, { once: false });

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    ambientMuted = !ambientMuted;
    if (ambientMuted) { ambientAudio.pause(); btn.textContent = '♪ OFF'; }
    else { ambientAudio.play().catch(() => {}); btn.textContent = '♪ ON'; }
  });
}
initAmbient();

/* ═══ SCROLL: title fades out → then nav fades in ═══ */
const navEl = document.querySelector('nav');
const heroEl = document.querySelector('.hero');
const heroH1 = document.querySelector('.hero h1');
const heroP = document.querySelector('.hero p');

window.addEventListener('scroll', () => {
  const vh = window.innerHeight;
  const y = window.scrollY;
  // Title fades out over first 40% of viewport
  const titleFade = 1 - Math.min(y / (vh * 0.4), 1);
  if (heroH1) heroH1.style.opacity = titleFade;
  if (heroP) heroP.style.opacity = titleFade;

  // Nav appears only after title is fully gone (scroll > 50% vh)
  if (y > vh * 0.5) {
    navEl.classList.add('scrolled');
  } else {
    navEl.classList.remove('scrolled');
  }
}, { passive: true });



(function () {
  /* ─── Renderer ─────────────────────────────────────────── */
  const container = document.getElementById('neon-bg');
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setSize(innerWidth, innerHeight);
  container.appendChild(renderer.domElement);
  Object.assign(renderer.domElement.style, {
    position: 'absolute', inset: '0', width: '100%', height: '100%'
  });

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const geo = new THREE.PlaneGeometry(2, 2);

  /* ─── GLSL Fragment Shader ──────────────────────────────── */
  const vert = `varying vec2 vUv;
  void main(){vUv=uv;gl_Position=vec4(position,1.0);}`;

  const frag = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2  uRes;
  uniform vec2  uMouse;
  uniform float uNoiseVal;
  uniform vec3  uBgColor;
  uniform vec3  uLightColor;

  vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
  vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
  vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
  vec4 taylorInvSqrt(vec4 r){return 1.7928429140016-0.8537347209531*r;}
  float snoise(vec3 v){
    const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
    vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
    vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;
    vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
    vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.xxx*2.;vec3 x3=x0-D.yyy;
    i=mod289(i);
    vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
    float n_=1./7.; vec3 ns=n_*D.wyz-D.xzx;
    vec4 j=p-49.*floor(p*ns.z*ns.z);
    vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.*x_);
    vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy;
    vec4 h=1.-abs(x)-abs(y);
    vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
    vec4 s0=floor(b0)*2.+1.; vec4 s1=floor(b1)*2.+1.;
    vec4 sh=-step(h,vec4(0.));
    vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
    vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
    vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
    vec4 m=max(.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);
    m=m*m; return 105.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }
  float fbm(vec3 p){
    return snoise(p)*.52 + snoise(p*2.03+vec3(3.1,0.4,1.7))*.26 + snoise(p*4.15-vec3(0.3,2.1,0.8))*.13 + snoise(p*8.2+vec3(1.4,3.2,0.5))*.06;
  }

  void main(){
    vec2 uv=vUv;
    vec2 p=uv*2.-1.;
    p.x*=uRes.x/uRes.y;

    vec2 m=uMouse*2.-1.;
    m.x*=uRes.x/uRes.y;
    float md=length(p-m);
    vec2 mdir=md>0.?normalize(p-m):vec2(0.);
    float pull=exp(-md*1.7)*0.30;
    p-=mdir*pull;

    float t=uTime*.10;
    vec2 q=p-vec2(0.02,0.02);
    float a=atan(q.y,q.x);
    float r=length(q);
    float n=fbm(vec3(q*1.15,t));

    float contour = 0.55
      + sin(a+0.55)*0.11
      + cos(a*2.25-0.8)*0.08
      + sin(a*4.8+t*0.35)*0.04
      + n*0.25;

    float mask = smoothstep(contour+0.22, contour-0.015, r);
    float halo = smoothstep(contour+0.52, contour+0.02, r) * 0.45;

    vec3 bg     = uBgColor;
    vec3 light  = uLightColor;
    vec3 silver = light * 1.2;
    vec3 dark   = mix(bg, light, 0.15);
    vec3 shadow = mix(bg, light, 0.1);

    float topGlow = smoothstep(0.72,-0.76,q.y + q.x*0.25 + n*0.35);
    float sideMix = smoothstep(-0.9,0.9,q.x + n*0.22);
    float lowShad = smoothstep(-0.15,1.05,-q.x*0.48 + q.y*0.82 + n*0.25);

    vec3 orb = mix(dark, silver, sideMix);
    orb = mix(orb, light, topGlow*.95);
    orb = mix(orb, shadow, lowShad*.48);
    
    // Add strong bright core
    float core = smoothstep(0.4, 0.0, r);
    orb += vec3(0.5) * core;

    // Add deep vortex at mouse
    float vortex = smoothstep(0.01, 0.25, md);
    orb = mix(vec3(0.0), orb, vortex * 0.9 + 0.1);

    vec3 final = mix(bg, orb, mask);
    final += vec3(0.22) * halo;

    float grain = fract(sin(dot(uv + fract(uTime*.55), vec2(127.1,311.7)))*43758.5453);
    final += (grain-.5)*uNoiseVal;

    gl_FragColor = vec4(clamp(final,0.,1.),1.0);
  }`;

  const mat = new THREE.ShaderMaterial({
    vertexShader: vert, fragmentShader: frag,
    uniforms: {
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(innerWidth, innerHeight) },
      uMouse: { value: new THREE.Vector2(.5, .5) },
      uNoiseVal: { value: parseFloat(document.getElementById('cN') ? document.getElementById('cN').value : 0.18) },
      uBgColor: { value: new THREE.Color(document.getElementById('cBt') ? document.getElementById('cBt').value : 0x060606) },
      uLightColor: { value: new THREE.Color(document.getElementById('cOt') ? document.getElementById('cOt').value : 0xe8e4df) }
    }
  });
  window.shaderMat = mat;

  scene.add(new THREE.Mesh(geo, mat));

  window.addEventListener('resize', () => {
    renderer.setSize(innerWidth, innerHeight);
    mat.uniforms.uRes.value.set(innerWidth, innerHeight);
  });

  /* ─── Smooth mouse ──────────────────────────────────────── */
  const tMouse = new THREE.Vector2(.5, .5);
  window.addEventListener('mousemove', e => {
    tMouse.x = e.clientX / innerWidth;
    tMouse.y = 1 - (e.clientY / innerHeight);
  });
  window.addEventListener('touchmove', e => {
    if (e.touches[0]) {
      tMouse.x = e.touches[0].clientX / innerWidth;
      tMouse.y = 1 - (e.touches[0].clientY / innerHeight);
    }
  }, { passive: true });

  const clock = new THREE.Clock();
  (function frame() {
    requestAnimationFrame(frame);
    mat.uniforms.uTime.value = clock.getElapsedTime();
    mat.uniforms.uMouse.value.lerp(tMouse, .07);
    renderer.render(scene, camera);
  })();

  /* ─── Orb Parallax on scroll — stays visible, subtle blur ──── */
  let rafPending = false;
  function updateOrbParallax() {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const progress = Math.min(scrollY / max, 1);
    // Subtle parallax + very light blur — orb always visible
    const blurAmt = progress * (window._orbBlurMax || 4);
    container.style.transform = `translateY(${scrollY * -0.08}px) scale(${1 + progress * 0.05})`;
    container.style.filter = blurAmt > 0.1 ? `blur(${blurAmt}px)` : 'none';
    rafPending = false;
  }
  window.addEventListener('scroll', () => {
    if (!rafPending) { rafPending = true; requestAnimationFrame(updateOrbParallax); }
  }, { passive: true });
  updateOrbParallax();
})();