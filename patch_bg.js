const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
let html7 = fs.readFileSync('index_7_v9.html', 'utf8');

html = html.replace('<canvas id="fog"></canvas>', '<canvas id="bg"></canvas>');

// Replace fog script with bg script
const fogScriptStart = html.indexOf('/* ═══ FOG ═══ */');
const fogScriptEnd = html.indexOf('/* ═══ LOADER ═══ */');
const bgScriptStart = html7.indexOf('/* ═══ BG & ORBS ═══ */');
const bgScriptEnd = html7.indexOf('/* ═══ LOADER ═══ */');

if (fogScriptStart > -1 && fogScriptEnd > -1 && bgScriptStart > -1 && bgScriptEnd > -1) {
    const newScript = html7.slice(bgScriptStart, bgScriptEnd);
    html = html.slice(0, fogScriptStart) + newScript + html.slice(fogScriptEnd);
}

// Replace viewer styles
const viewerStyleStart = html.indexOf('/* ═══ Fullscreen viewer');
const viewerStyleEnd = html.indexOf('/* Viewer series nav');
const viewerStyleStart7 = html7.indexOf('/* ═══ Fullscreen viewer');
const viewerStyleEnd7 = html7.indexOf('/* Viewer series nav');
if (viewerStyleStart > -1 && viewerStyleEnd > -1 && viewerStyleStart7 > -1 && viewerStyleEnd7 > -1) {
    const newStyles = html7.slice(viewerStyleStart7, viewerStyleEnd7);
    html = html.slice(0, viewerStyleStart) + newStyles + html.slice(viewerStyleEnd);
}


// Replace viewer script
const viewerScriptStart = html.indexOf('/* ═══ VIEWER — cinematic slider ═══ */');
const viewerScriptEnd = html.indexOf('/* ═══ TOAST ═══ */');
const viewerScriptStart7 = html7.indexOf('/* ═══ VIEWER — cinematic transitions ═══ */');
const viewerScriptEnd7 = html7.indexOf('/* ═══ TOAST ═══ */');

if (viewerScriptStart > -1 && viewerScriptEnd > -1 && viewerScriptStart7 > -1 && viewerScriptEnd7 > -1) {
    const newScript = html7.slice(viewerScriptStart7, viewerScriptEnd7);
    html = html.slice(0, viewerScriptStart) + newScript + html.slice(viewerScriptEnd);
}


// Replace Asymmetric Scroll Script
const scrollScriptStart = html.indexOf('function updateAsymmetricScroll(){');
const scrollScriptEnd = html.indexOf('function observeRv(){');
const scrollScriptStart7 = html7.indexOf('function updateAsymmetricScroll(){');
const scrollScriptEnd7 = html7.indexOf('function observeReveal(){');

if (scrollScriptStart > -1 && scrollScriptEnd > -1 && scrollScriptStart7 > -1 && scrollScriptEnd7 > -1) {
    const newScript = html7.slice(scrollScriptStart7, scrollScriptEnd7);
    html = html.slice(0, scrollScriptStart) + newScript + html.slice(scrollScriptEnd);
}

// Ensure .ns-reveal styles exist
const revealStyleStart7 = html7.indexOf('/* ── Neverland-style scroll reveal ── */');
const revealStyleEnd7 = html7.indexOf('/* ── Asymmetric scroll motion ── */');
const revealMotionEnd7 = html7.indexOf('/* Admin panel */');
if(html.indexOf('/* ── Neverland-style scroll reveal ── */') === -1) {
    const endAdminStyle = html.indexOf('/* Admin panel */');
    if (endAdminStyle > -1 && revealStyleStart7 > -1) {
        const revealStyles = html7.slice(revealStyleStart7, revealMotionEnd7);
        html = html.slice(0, endAdminStyle) + revealStyles + '\n' + html.slice(endAdminStyle);
    }
}


fs.writeFileSync('index.html', html);
console.log('Patch complete.');
