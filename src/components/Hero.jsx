import { useEffect, useRef } from 'react';
import { useSettings } from '../contexts/SettingsContext';

export default function Hero() {
  const { settings } = useSettings();
  const h1Ref = useRef(null);
  const pRef = useRef(null);

  useEffect(() => {
    function onScroll() {
      const vh = window.innerHeight;
      const y = window.scrollY;
      const fadeDistance = vh * 0.5;
      const opacity = Math.max(0, 1 - (y / fadeDistance));
      const translateY = -y * 0.2;
      if (h1Ref.current) {
        h1Ref.current.style.opacity = opacity;
        h1Ref.current.style.transform = `translateY(${translateY}px)`;
      }
      if (pRef.current) {
        pRef.current.style.opacity = opacity * 0.8;
        pRef.current.style.transform = `translateY(${translateY * 0.6}px)`;
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Content is admin-only (password-protected), safe for innerHTML
  return (
    <section className="hero">
      <h1 id="hT" ref={h1Ref}>{settings.artistName}</h1>
      <p className="sub" id="hS" ref={pRef}
        dangerouslySetInnerHTML={{ __html: settings.subtitle.replace(/·/g, '&middot;') }}
      />
      <span className="scroll-label">scroll</span>
      <div className="hero-line" />
    </section>
  );
}
