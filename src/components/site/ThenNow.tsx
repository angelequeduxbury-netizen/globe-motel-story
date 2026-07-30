import archival from "@/assets/archival-then.jpg";
import now from "@/assets/motel-now.jpg";

export function ThenNow() {
  return (
    <section className="night-panel">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <h2 className="max-w-4xl text-[clamp(2.5rem,7vw,5.5rem)] text-night-foreground">
          The road has changed.
          <br />
          <span className="text-amber-sign sign-glow">The Globe is still here.</span>
        </h2>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {[
            {
              img: archival,
              label: "Then",
              caption: "Union Avenue when it was the highway.",
              cls: "grayscale",
            },
            {
              img: now,
              label: "Now",
              caption: "Same lot. Same doors. Same job.",
              cls: "",
            },
          ].map((p) => (
            <figure key={p.label}>
              <div className="relative overflow-hidden border border-night-foreground/15">
                <img
                  src={p.img}
                  width={1200}
                  height={912}
                  loading="lazy"
                  alt={`Globe Motel ${p.label.toLowerCase()} — ${p.caption}`}
                  className={`aspect-[4/3] w-full object-cover ${p.cls}`}
                />
                <span className="absolute left-0 top-0 bg-amber-sign px-4 py-1 font-display text-lg font-extrabold uppercase tracking-[0.2em] text-night">
                  {p.label}
                </span>
              </div>
              <figcaption className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-night-foreground/60">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}