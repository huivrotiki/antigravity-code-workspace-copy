"use client";

import type { Work, Settings } from "@/lib/types";
import { Footer } from "./Footer";
import { useAdminOverlay } from "./AdminOverlay";

interface PageShellProps {
  works: Work[];
  settings: Settings;
  artistName?: string;
  instagramUrl?: string;
  emailAddress?: string;
  aboutHeading?: string;
  aboutText?: string;
  children: React.ReactNode;
}

/**
 * Client-side shell that wraps the page content and provides:
 * 1. Footer with triple-click admin trigger
 * 2. Admin overlay (circular reveal)
 */
export function PageShell({
  works,
  settings,
  artistName,
  instagramUrl,
  emailAddress,
  aboutHeading,
  aboutText,
  children,
}: PageShellProps) {
  const { handleOpen, overlay } = useAdminOverlay(works, settings);

  return (
    <>
      {children}

      {/* Contact */}
      <section className="contact" id="contact">
        <div className="contact-links">
          {instagramUrl && (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              INSTAGRAM
            </a>
          )}
          {emailAddress && (
            <a href={`mailto:${emailAddress}`}>
              EMAIL
            </a>
          )}
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <div className="divider" />
        <h2>{aboutHeading || "About"}</h2>
        <p>{aboutText || ""}</p>
      </section>

      {/* Footer with admin entry */}
      <Footer artistName={artistName} onAdminOpen={handleOpen} />

      {/* Admin overlay */}
      {overlay}

      {/* Grain overlays */}
      <div className="grain" />
      <div className="g-grain" />
    </>
  );
}
