import { getWorks, getSettings } from "@/lib/actions";
import type { Work, Settings } from "@/lib/types";
import { Gallery } from "@/components/Gallery";
import { OrbBackground } from "@/components/OrbBackground";

export const dynamic = "force-dynamic";

export default async function Home() {
  let works: Work[] = [];
  let settings: Settings | null = null;

  try {
    [works, settings] = await Promise.all([getWorks(), getSettings()]);
  } catch (error) {
    console.error("Failed to fetch data:", error);
  }

  return (
    <main>
      {/* WebGL Orb — z-index: 0, behind everything */}
      <OrbBackground
        colors={settings?.colors}
        noise={settings?.noise}
      />

      {/* Hero */}
      <section className="hero">
        <h1>{settings?.artistName || "cyberbabyangll"}</h1>
        <p className="sub">
          {settings?.subtitle || "drawings \u00b7 paintings \u00b7 visions"}
        </p>
        <span className="scroll-label">scroll</span>
      </section>

      {/* Gallery (client component: filter + scatter + viewer + physics) */}
      <Gallery works={works} />

      {/* About */}
      <section className="about" id="about">
        <h2>{settings?.aboutHeading || "About"}</h2>
        <p>{settings?.aboutText || ""}</p>
      </section>

      {/* Contact */}
      <section className="contact" id="contact">
        <a
          href={settings?.instagramUrl || "#"}
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram
        </a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <span className="footer-copy">
          &copy; {settings?.artistName || "cyberbabyangll"}{" "}
          {new Date().getFullYear()}
        </span>
      </footer>

      {/* Grain overlay */}
      <div className="g-grain" />
    </main>
  );
}
