'use client';

import { useCallback } from 'react';

interface NavBarProps {
  artistName?: string;
}

const NAV_LINKS = [
  { label: 'Works', href: 'works' },
  { label: 'About', href: 'about' },
  { label: 'Contact', href: 'contact' },
];

export default function NavBar({ artistName = 'cyberbabyangll' }: NavBarProps) {
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault();
      const el = document.getElementById(id);
      if (!el) return;
      const lenis = (window as unknown as { lenis?: { scrollTo: (el: HTMLElement) => void } }).lenis;
      if (lenis) {
        lenis.scrollTo(el);
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [],
  );

  return (
    <nav className="nav">
      <a href="#" className="nav-logo">
        {artistName}
      </a>
      <ul className="nav-links">
        {NAV_LINKS.map(({ label, href }) => (
          <li key={href}>
            <a href={`#${href}`} onClick={(e) => handleNavClick(e, href)}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
