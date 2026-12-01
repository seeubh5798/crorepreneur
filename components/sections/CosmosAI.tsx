import type { CSSProperties } from "react";
import { cosmos, site } from "@/content/site";
import { Button, TextLink } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Reveal } from "@/components/ui/Reveal";
import { TypeOnView } from "@/components/ui/TypeOnView";

/** A fixed field of stars (the same on every visit): position, size, brightness and when each twinkles. */
const STARS = Array.from({ length: 70 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    left: `${(r(1) * 100).toFixed(2)}%`,
    top: `${(r(2) * 100).toFixed(2)}%`,
    size: r(3) > 0.88 ? 2.5 : r(3) > 0.55 ? 1.6 : 1,
    opacity: Number((0.25 + r(4) * 0.65).toFixed(2)),
    delay: `${(r(5) * 6).toFixed(2)}s`,
  };
});

/** The pitch with its highlighted words set bold and glowing. */
function Pitch() {
  const [before, after] = cosmos.body.split(cosmos.highlight);
  return (
    <>
      {before}
      <strong className="cosmos-ai-glow">{cosmos.highlight}</strong>
      {after}
    </>
  );
}

/**
 * Our own product, Cosmos AI, as a band of deep space: stars, a violet and pink glow and slow
 * orbits behind it. A glowing Beta tag, a line that types itself out on arrival ("Our own
 * in-house AI, built for brands and creators."), the name in a slow shimmer, what kosmos
 * means and how that is the product, the one orbit from script to sales, and a glass card
 * with the two ways in while it is invite-only.
 */
export function CosmosAI() {
  const { access } = cosmos;
  const request = `mailto:${site.contact.email}?subject=${encodeURIComponent(access.request.subject)}&body=${encodeURIComponent(access.request.body)}`;

  return (
    <section id="cosmos-ai" aria-labelledby="cosmos-ai-title" className="screen scheme-ink cosmos-space relative py-16 lg:py-24">
      <div aria-hidden="true" className="cosmos-sky">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="cosmos-star"
            style={{ left: s.left, top: s.top, width: s.size, height: s.size, opacity: s.opacity, animationDelay: s.delay } as CSSProperties}
          />
        ))}
        <span className="cosmos-nebula" style={{ right: "-12%", top: "-18%", width: "62%", height: "75%", background: "radial-gradient(closest-side, rgba(124, 58, 237, 0.34), transparent 70%)" }} />
        <span className="cosmos-nebula" style={{ left: "-16%", bottom: "-28%", width: "58%", height: "70%", background: "radial-gradient(closest-side, rgba(219, 39, 119, 0.2), transparent 70%)" }} />
        <span className="cosmos-orbit" style={{ right: "-14rem", top: "50%", width: "44rem", height: "44rem", marginTop: "-22rem" }} />
        <span className="cosmos-orbit cosmos-orbit-slow" style={{ right: "-22rem", top: "50%", width: "60rem", height: "60rem", marginTop: "-30rem" }} />
      </div>

      <div className="shell relative">
        <Reveal className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <p className="section-label">{cosmos.label}</p>
          <span className="cosmos-beta">
            <span className="cosmos-beta-dot" aria-hidden="true" />
            {cosmos.badge}
          </span>
          <span className="text-[0.8125rem] text-fg-3">{cosmos.badgeNote}</span>
        </Reveal>

        <div className="mt-8 grid gap-12 lg:mt-[min(2.5rem,3.5svh)] lg:grid-cols-12 lg:items-center lg:gap-x-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="cosmos-typed display text-[clamp(1.375rem,2.6vw,2rem)] leading-[1.15] tracking-[-0.03em] text-fg-2">
                <span className="sr-only">{cosmos.typed.join(" ")}</span>
                <TypeOnView lines={cosmos.typed} highlight={cosmos.typedHighlight} />
              </p>
              <h2
                id="cosmos-ai-title"
                className="cosmos-title display mt-4 text-[clamp(3.75rem,11vw,8.5rem)] leading-[0.9] lg:mt-[min(1.25rem,2svh)] lg:text-[clamp(3.75rem,min(9vw,15svh),8.5rem)]"
              >
                {cosmos.title}
              </h2>
              <p className="mt-6 max-w-2xl text-[clamp(1.25rem,2vw,1.625rem)] leading-[1.3] tracking-[-0.02em] text-fg lg:mt-[min(1.75rem,2.6svh)]">
                <span className="serif text-[1.15em] text-accent-text">{cosmos.meaning.word}</span> {cosmos.meaning.rest}
              </p>
              <p className="mt-4 max-w-[40rem] text-[1rem] leading-[1.7] text-fg-2 lg:text-[clamp(0.9375rem,2.1svh,1.0625rem)]">
                <Pitch />
              </p>
            </Reveal>

            <Reveal delay={60} className="mt-8 lg:mt-[min(2.25rem,3.4svh)]">
              <p className="text-[0.8125rem] text-fg-3">{cosmos.flowLabel}</p>
              <ol className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-2.5">
                {cosmos.flow.map((step, i) => (
                  <li key={step} className="flex items-center gap-1.5">
                    <span className="cosmos-chip">{step}</span>
                    {i < cosmos.flow.length - 1 ? (
                      <span aria-hidden="true" className="text-accent-text">
                        →
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <Reveal delay={100} className="lg:col-span-5">
            <div className="cosmos-glass relative overflow-hidden rounded-[1.5rem] p-7 sm:p-9">
              <p className="display text-[clamp(2rem,4vw,2.75rem)] leading-none text-fg">{access.title}</p>
              <p className="mt-5 text-[0.9375rem] leading-[1.6] text-fg-2">{access.exploreLead}</p>
              <div className="mt-5">
                <Button href={access.explore.href} external>
                  {access.explore.label}
                </Button>
              </div>

              <div className="mt-8 border-t border-line pt-6">
                <p className="text-[0.9375rem] font-medium text-fg">{access.noLogin}</p>
                <p className="mt-1.5 text-[0.9375rem] leading-[1.6] text-fg-2">{access.note}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <TextLink href={request}>{access.request.label}</TextLink>
                  <CopyEmail email={site.contact.email} />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
