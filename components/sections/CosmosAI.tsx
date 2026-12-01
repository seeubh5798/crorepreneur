import { cosmos, site } from "@/content/site";
import { Button, TextLink } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Our own product, Cosmos AI: what it does on the left, and on a dark card on the
 * right the two ways in while it is invite-only: explore it (its home page, free
 * tools and sign-in), or email us for a login.
 */
export function CosmosAI() {
  const { access } = cosmos;
  const request = `mailto:${site.contact.email}?subject=${encodeURIComponent(access.request.subject)}&body=${encodeURIComponent(access.request.body)}`;

  return (
    <section id="cosmos-ai" aria-labelledby="cosmos-ai-title" className="screen relative py-14 lg:py-20">
      <div className="shell">
        <Reveal>
          <p className="section-label">{cosmos.label}</p>
        </Reveal>

        <div className="mt-6 grid gap-10 lg:mt-[min(1.5rem,2.5svh)] lg:grid-cols-12 lg:items-center lg:gap-x-12">
          <Reveal className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <h2 id="cosmos-ai-title" className="section-title">
                {cosmos.title}
              </h2>
              <span className="rounded-full bg-accent-soft px-3 py-1.5 text-[0.8125rem] font-semibold uppercase leading-none tracking-[0.08em] text-accent-text">
                {cosmos.badge}
              </span>
            </div>
            <p className="display mt-4 text-[clamp(1.375rem,2.4vw,1.875rem)] leading-[1.15] tracking-[-0.03em] text-fg lg:mt-[min(1.25rem,2svh)] lg:text-[clamp(1.25rem,min(2.2vw,3.4svh),1.875rem)]">
              {cosmos.statement}
            </p>
            <p className="mt-4 max-w-xl text-[1rem] leading-[1.6] text-fg-2 lg:mt-[min(1.25rem,2svh)] lg:max-w-[40rem] lg:text-[clamp(0.9375rem,2.1svh,1rem)]">
              {cosmos.body}
            </p>
            <p className="mt-6 text-[0.8125rem] text-fg-3 lg:mt-[min(1.75rem,2.6svh)]">{cosmos.pointsLabel}</p>
            <ul className="hook-list mt-3 flex flex-col gap-2 text-[0.9375rem] text-fg">
              {cosmos.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-5">
            <div className="scheme-ink relative isolate overflow-hidden rounded-[1.25rem] p-7 sm:p-9 lg:rounded-[1.5rem]">
              <div
                aria-hidden="true"
                className="glow -z-10"
                style={{
                  right: "-30%",
                  top: "-40%",
                  width: "90%",
                  height: "90%",
                  background: "radial-gradient(closest-side, var(--glow-a), transparent 72%)",
                }}
              />
              <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-[0.75rem] font-medium text-accent-text">{access.badge}</span>
              <p className="display mt-5 text-[clamp(2rem,4vw,2.75rem)] leading-none text-fg">{access.title}</p>

              <p className="mt-6 text-[0.9375rem] leading-[1.6] text-fg-2">{access.exploreLead}</p>
              <div className="mt-4">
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
