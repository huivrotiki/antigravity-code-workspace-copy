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
      const titleFade = 1 - Math.min(y / (vh * 0.4), 1);
      if (h1Ref.current) h1Ref.current.style.opacity = titleFade;
      if (pRef.current) pRef.current.style.opacity = titleFade;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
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
