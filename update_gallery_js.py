import re

html_file_path = "index.html"

with open(html_file_path, 'r', encoding='utf-8') as f:
    html_content = f.read()

# Replace the placeholder comments and logic for the Gallery/Viewer
gallery_js = """
// Gallery State
const dGallery = document.getElementById('dGallery');
let activeSeries = 'All';

function renderGallery() {
  dGallery.innerHTML = '';
  const filtered = activeSeries === 'All' ? W : W.filter(w => w.series === activeSeries);
  let side = ['left', 'right', 'center'];
  
  filtered.forEach((w, i) => {
    if(!w.visible) return;
    const item = document.createElement('div');
    item.className = 'dg-item ns-reveal';
    item.setAttribute('data-side', side[i % 3]);
    item.innerHTML = `
      <img src="${w.src}" alt="${w.title}">
      <div class="dg-label">
        <span>${w.title}</span><small>${w.idx}</small>
      </div>
      <div class="dg-line"></div>
    `;
    item.addEventListener('click', () => openViewer(w.id));
    dGallery.appendChild(item);
  });
  
  // Re-observe new elements
  dGallery.querySelectorAll('.ns-reveal').forEach(el => revealObs.observe(el));
}

// Viewer Logic
const viewer = document.getElementById('viewer');
const vS = document.getElementById('vS');
const vT = document.getElementById('vT');
const vC = document.getElementById('vC');
const vDots = document.getElementById('vDots');
let currentW = null;
let viewerArr = [];

function openViewer(id) {
  currentW = W.find(w => w.id === id);
  viewerArr = activeSeries === 'All' ? W.filter(w=>w.visible) : W.filter(w=>w.visible && w.series===activeSeries);
  
  updateViewerContent('init');
  viewer.classList.remove('closing');
  viewer.classList.add('open');
  buildViewerDots();
}

function updateViewerContent(dir) {
  vS.innerHTML = `<img src="${currentW.src}" alt="${currentW.title}" class="vi-${dir}">`;
  vT.innerHTML = currentW.title;
  vC.innerHTML = `${currentW.series} &middot; ${currentW.idx}`;
  
  const img = vS.querySelector('img');
  requestAnimationFrame(()=>{
    requestAnimationFrame(()=>{
      img.className = 'vi-in';
    });
  });
  updateDotsState();
}

function stepViewer(step) {
  const currentIdx = viewerArr.findIndex(w => w.id === currentW.id);
  let nextIdx = currentIdx + step;
  if (nextIdx < 0) nextIdx = viewerArr.length - 1;
  if (nextIdx >= viewerArr.length) nextIdx = 0;
  
  const img = vS.querySelector('img');
  const outClass = step > 0 ? 'vi-out-l' : 'vi-out-r';
  const inClass = step > 0 ? 'in-r' : 'in-l';
  
  img.className = outClass;
  setTimeout(() => {
    currentW = viewerArr[nextIdx];
    updateViewerContent(inClass);
  }, 400); // Wait for out transition
}

document.getElementById('vP').addEventListener('click', () => stepViewer(-1));
document.getElementById('vN').addEventListener('click', () => stepViewer(1));

document.getElementById('vX').addEventListener('click', () => {
  const img = vS.querySelector('img');
  if(img) img.className = 'vi-close';
  viewer.classList.remove('open');
  viewer.classList.add('closing');
});

// Build dots
function buildViewerDots() {
  vDots.innerHTML = '';
  viewerArr.forEach((w, i) => {
    const dot = document.createElement('button');
    dot.className = 'v-dot';
    dot.addEventListener('click', () => {
      const currentIdx = viewerArr.findIndex(x => x.id === currentW.id);
      const step = i > currentIdx ? 1 : -1;
      currentW = w;
      updateViewerContent(step > 0 ? 'in-r' : 'in-l');
    });
    vDots.appendChild(dot);
  });
  updateDotsState();
}

function updateDotsState() {
  const dots = vDots.querySelectorAll('.v-dot');
  const currentIdx = viewerArr.findIndex(w => w.id === currentW.id);
  dots.forEach((d, i) => d.classList.toggle('active', i === currentIdx));
}

// Initial render
document.addEventListener('DOMContentLoaded', () => {
  renderGallery();
});
"""

# Find the end of data section and insert our logic
data_end_marker = "];"
parts = html_content.split(data_end_marker)

if len(parts) >= 2:
    # Insert at the end of the W array definition
    new_html = parts[0] + data_end_marker + "\n\n" + gallery_js + parts[1]
    
    with open(html_file_path, 'w', encoding='utf-8') as f:
        f.write(new_html)
    print("Successfully injected Gallery and Viewer JS logic.")
else:
    print("Could not find the target injection point '];'.")

