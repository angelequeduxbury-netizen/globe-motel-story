import archival from "@/assets/archival-then.jpg";

export function Story() {
  return (
    <section id="story" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-14 md:grid-cols-[1.1fr_1fr] md:gap-20">
        <div>
          <p className="eyebrow">Section 02 — The Story</p>
          <h2 className="mt-4 text-[clamp(2.5rem,6vw,4.5rem)]">
            A little piece of
            <br />
            old Bakersfield.
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              The Globe has been part of South Union Avenue's roadside landscape for decades.
              County records date the property here to <strong className="text-foreground">1943</strong> —
              wartime Bakersfield, when Union Avenue was the highway and the motels along it were
              built for people who were passing through.
            </p>
            <p>
              Behind the vintage sign is an independent motel built around something simple:
              giving travelers a place to stop, rest, and get back on the road. No chain, no
              corporate lobby, no reinvention.
            </p>
          </div>
          <div className="rule-dashes mt-10" />
          <dl className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-3">
            {[
              ["1943", "Property record date"],
              ["Union Ave", "The old highway"],
              ["Independent", "Never a chain"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-display text-3xl font-extrabold text-rust">{k}</dt>
                <dd className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="self-start">
          <div className="border border-border bg-card p-3 shadow-[0_24px_60px_-38px_oklch(0.235_0.024_60/0.9)]">
            <img
              src={archival}
              width={1200}
              height={912}
              loading="lazy"
              alt="Archival mid-century photograph of a single-story roadside motel with a tall MOTEL pole sign and parked cars"
              className="w-full sepia-[0.25]"
            />
          </div>
          <figcaption className="mt-3 font-mono text-[0.66rem] uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
            Placeholder image — stand-in for the owner's archival photographs of the property and
            sign.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}