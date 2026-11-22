import Link from "next/link";
import { getContent } from "@/src/lib/db";
import { discordConfigured, getSession } from "@/src/lib/auth";
import CursorFX from "@/components/CursorFX";
import Spotlight from "@/components/Spotlight";
import ScrollProgress from "@/components/ScrollProgress";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Tabs from "@/components/Tabs";
import Reveal from "@/components/Reveal";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const content = await getContent();
  const { theme, nav, hero, tabs, sections, footer } = content;
  const { isOwner } = getSession();

  return (
    <>
      <div className="bg-layer" aria-hidden="true">
        {theme.aurora && (
          <>
            <div className="aurora aurora-1" />
            <div className="aurora aurora-2" />
            <div className="aurora aurora-3" />
          </>
        )}
        <div className="grid-lines" />
      </div>
      {theme.grain && <div className="grain" aria-hidden="true" />}
      <Spotlight />
      <CursorFX style={theme.cursor} />
      <ScrollProgress />
      <Nav nav={nav} discordConfigured={discordConfigured()} isOwner={isOwner} />

      <main className="relative z-[2]">
        <Hero hero={hero} />

        <div className="section-shell">
          <div className="divider-glow" />
        </div>

        <section id="sections" className="section-shell scroll-mt-24 py-24 sm:py-28">
          <Reveal>
            <Tabs sections={sections} config={tabs} />
          </Reveal>
        </section>

        <section id="contact" className="section-shell scroll-mt-24 pb-28">
          <Reveal blur>
            <div className="contact-shell">
              <p className="eyebrow justify-center">
                <span className="h-px w-7" style={{ background: "var(--accent)" }} />
                Contact
              </p>
              <h2 className="display mx-auto mt-5 max-w-2xl text-[clamp(1.9rem,4.6vw,3.2rem)]">
                Une idée, un projet, <span className="grad-text">une envie&nbsp;?</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[14.5px] leading-relaxed" style={{ color: "var(--muted)" }}>
                Discutons-en. Je réponds vite, surtout sur Discord.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#sections"
                  className="btn btn-primary"
                  data-cursor
                  data-cursor-label="Explorer"
                >
                  Voir mon univers
                </a>
                {nav.showDiscord && (
                  <Link href={isOwner ? "/admin" : "/login"} className="btn btn-ghost" data-cursor>
                    Espace propriétaire
                  </Link>
                )}
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer footer={footer} nav={nav} />

      {isOwner && (
        <Link href="/admin" className="admin-launcher" data-cursor data-cursor-label="Éditer">
          <span className="live-dot" style={{ background: "#fff", boxShadow: "0 0 10px #fff" }} />
          Studio
        </Link>
      )}
    </>
  );
}
