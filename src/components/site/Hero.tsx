import { Button } from "@/components/ui/button";
import signDusk from "@/assets/globe-sign-dusk.jpg";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden night-panel">
      <img
        src={signDusk}
        width={1600}
        height={1104}
        alt="The vintage Globe Motel roadside sign at dusk, its bulb arrow and VACANCY panel lit against a deep blue Bakersfield sky"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-80"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,oklch(0.198_0.048_264/0.72)_0%,oklch(0.198_0.048_264/0.35)_38%,oklch(0.198_0.048_264/0.92)_100%)]" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-14 pt-32 sm:px-8 sm:pb-20">
        <p className="eyebrow text-amber-sign">1701 South Union Avenue · Bakersfield, CA</p>
        <h1 className="mt-4 text-[clamp(3.5rem,15vw,11rem)] font-black text-night-foreground sign-glow">
          Globe Motel
        </h1>
        <div className="mt-6 flex flex-col gap-8 border-t border-night-foreground/20 pt-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-lg leading-relaxed text-night-foreground/80">
            A Bakersfield original. A classic roadside stop for travelers on the way somewhere
            — still lit, still independent, still on Union Avenue.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="sign" size="xl" asChild>
              <a href="#rooms">
                Check Availability
                <span aria-hidden className="animate-arrow">
                  →
                </span>
              </a>
            </Button>
            <Button variant="marquee" size="xl" asChild>
              <a href="tel:+16613270981">Call the Motel</a>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-2 pb-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <span
            key={i}
            className="animate-bulb h-1.5 w-1.5 rounded-full bg-amber-sign"
            style={{ animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </div>
    </section>
  );
}