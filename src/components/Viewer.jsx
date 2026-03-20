import { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { useWorks } from '../contexts/WorksContext';

export default function Viewer({ open, initialWorkId, onClose }) {
  const { filteredWorks } = useWorks();
  const [vIdx, setVIdx] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const busyRef = useRef(false);
  const stageRef = useRef(null);
  const viewerRef = useRef(null);

  useEffect(() => {
    if (open && initialWorkId) {
      const idx = filteredWorks.findIndex(w => w.id === initialWorkId);
      if (idx >= 0) setVIdx(idx);
      setFullscreen(false);
      busyRef.current = false;
    }
  }, [open, initialWorkId, filteredWorks]);

  // Open animation — cinematic depth entrance
  useEffect(() => {
    if (!open || !stageRef.current) return;
    const stage = stageRef.current;
    while (stage.firstChild) stage.removeChild(stage.firstChild);

    const work = filteredWorks[vIdx];
    if (!work) return;

    const img = document.createElement('img');
    img.src = work.src;
    img.alt = work.title;
    img.className = 'v-img active';

    // Start far back in z-space, rotated, blurred
    gsap.set(img, {
      opacity: 0,
      scale: 0.6,
      z: -400,
      rotateY: 8,
      rotateX: -4,
      filter: 'blur(12px)',
    });
    stage.appendChild(img);
    document.body.style.overflow = 'hidden';

    // Cinematic entrance timeline
    const tl = gsap.timeline();
    tl.to(img, {
      opacity: 1, scale: 1, z: 0,
      rotateY: 0, rotateX: 0,
      filter: 'blur(0px)',
      duration: 0.9,
      ease: 'power3.out',
    });
  }, [open, initialWorkId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Navigate with cinematic 3D card-flip + depth push
  const navV = useCallback((d) => {
    if (busyRef.current || !stageRef.current) return;
    busyRef.current = true;
    const stage = stageRef.current;
    const newIdx = (vIdx + d + filteredWorks.length) % filteredWorks.length;

    const oldImg = stage.querySelector('.v-img.active');
    const newImg = document.createElement('img');
    newImg.src = filteredWorks[newIdx].src;
    newImg.alt = filteredWorks[newIdx].title;
    newImg.className = 'v-img incoming';

    const dir = d > 0 ? 1 : -1;

    // New image starts from the side with rotation + depth + blur
    gsap.set(newImg, {
      x: dir * 400,
      opacity: 0,
      scale: 0.7,
      z: -300,
      rotateY: dir * 15,
      filter: 'blur(8px)',
    });
    stage.appendChild(newImg);

    const tl = gsap.timeline({
      onComplete() {
        if (oldImg) oldImg.remove();
        newImg.classList.remove('incoming');
        newImg.classList.add('active');
        busyRef.current = false;
      }
    });

    // Old image exits with rotation + depth + fade
    if (oldImg) {
      tl.to(oldImg, {
        x: -dir * 250,
        opacity: 0,
        scale: 0.8,
        z: -200,
        rotateY: -dir * 12,
        filter: 'blur(6px)',
        duration: 0.5,
        ease: 'power3.in',
      }, 0);
    }

    // New image enters with spring-like ease
    tl.to(newImg, {
      x: 0,
      opacity: 1,
      scale: 1,
      z: 0,
      rotateY: 0,
      filter: 'blur(0px)',
      duration: 0.7,
      ease: 'power2.out',
    }, 0.15);

    setVIdx(newIdx);
  }, [vIdx, filteredWorks]);

  // Close with depth recession
  const closeV = useCallback(() => {
    setFullscreen(false);
    const stage = stageRef.current;
    const img = stage?.querySelector('.v-img');
    if (img) {
      gsap.to(img, {
        scale: 0.7,
        opacity: 0,
        z: -300,
        rotateX: 5,
        filter: 'blur(10px)',
        duration: 0.45,
        ease: 'power3.in',
      });
    }
    setTimeout(() => {
      document.body.style.overflow = '';
      onClose();
      setTimeout(() => {
        if (stage) while (stage.firstChild) stage.removeChild(stage.firstChild);
      }, 500);
    }, 350);
  }, [onClose]);

  // Keyboard navigation
  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === 'Escape') closeV();
      if (e.key === 'ArrowLeft') navV(-1);
      if (e.key === 'ArrowRight') navV(1);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, closeV, navV]);

  // Mouse parallax — subtle 3D tilt
  const handleMouseMove = useCallback((e) => {
    const img = stageRef.current?.querySelector('.v-img.active');
    if (!img || fullscreen) return;
    const cx = (e.clientX / innerWidth - 0.5) * 24;
    const cy = (e.clientY / innerHeight - 0.5) * 14;
    gsap.to(img, {
      x: cx * 0.8,
      y: cy * 0.8,
      rotateY: cx * 0.4,
      rotateX: -cy * 0.4,
      duration: 0.8,
      ease: 'power2.out',
    });
  }, [fullscreen]);

  // Touch swipe
  const touchRef = useRef({ x: 0, y: 0 });
  const handleTouchStart = useCallback((e) => {
    touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, []);
  const handleTouchEnd = useCallback((e) => {
    const dx = e.changedTouches[0].clientX - touchRef.current.x;
    const dy = e.changedTouches[0].clientY - touchRef.current.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) navV(dx > 0 ? -1 : 1);
  }, [navV]);

  // Double-click fullscreen toggle
  const handleDblClick = useCallback(() => {
    setFullscreen(prev => {
      const next = !prev;
      const img = stageRef.current?.querySelector('.v-img.active');
      if (img) {
        gsap.to(img, {
          x: 0, y: 0, rotateX: 0, rotateY: 0,
          scale: next ? 1.05 : 1,
          duration: 0.5,
          ease: 'power2.inOut',
        });
      }
      return next;
    });
  }, []);

  const handleBgClick = useCallback((e) => {
    if (e.target === viewerRef.current || e.target === stageRef.current) closeV();
  }, [closeV]);

  const work = filteredWorks[vIdx];
  const counter = work
    ? `${String(vIdx + 1).padStart(2, '0')} / ${String(filteredWorks.length).padStart(2, '0')}`
    : '';

  return (
    <div
      className={`viewer${open ? ' open' : ''}${fullscreen ? ' fullscreen' : ''}`}
      id="viewer"
      ref={viewerRef}
      onClick={handleBgClick}
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <button className="v-ui v-x" id="vX" onClick={closeV}>Close</button>
      <button className="v-ui v-arr v-prv" id="vP" onClick={e => { e.stopPropagation(); navV(-1); }}>←</button>
      <button className="v-ui v-arr v-nxt" id="vN" onClick={e => { e.stopPropagation(); navV(1); }}>→</button>
      <div className="v-stage" id="vS" ref={stageRef} onDoubleClick={handleDblClick} />
      <div className="v-ui v-bot">
        <div className="vt" id="vT">{work?.title || ''}</div>
        <div className="vc" id="vC">{counter}</div>
      </div>
    </div>
  );
}
