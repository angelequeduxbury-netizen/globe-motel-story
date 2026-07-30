const places = [
  { name: "Downtown Bakersfield", dist: "2 mi", note: "Restaurants, bars, the old brick blocks" },
  { name: "Buck Owens' Crystal Palace", dist: "5 mi", note: "The Bakersfield Sound, live" },
  { name: "Kern County Museum", dist: "4 mi", note: "Pioneer Village and local history" },
  { name: "Mechanics Bank Arena", dist: "3 mi", note: "Concerts, hockey, events" },
  { name: "Bakersfield Speedway", dist: "9 mi", note: "Dirt track, Saturday nights" },
  { name: "Sequoia National Forest", dist: "55 mi", note: "Up the Kern River canyon" },
  { name: "Highway 99", dist: "1 mi", note: "North to Fresno, south to LA" },
  { name: "Meadows Field Airport", dist: "7 mi", note: "Bakersfield's airport" },
];

export function Bakersfield() {
  return (
    <section id="bakersfield" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <p className="eyebrow">Section 05 — Around Here</p>
      <h2 className="mt-4 max-w-3xl text-[clamp(2.5rem,6.5vw,5rem)]">
        You're here. Where are you going next?
      </h2>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.05fr]">
        <ul className="divide-y divide-border border-y border-border">
          {places.map((p) => (
            <li key={p.name} className="flex items-baseline justify-between gap-6 py-4">
              <div>
                <p className="font-display text-2xl font-extrabold uppercase leading-none">
                  {p.name}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{p.note}</p>
              </div>
              <span className="shrink-0 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-rust">
                {p.dist}
              </span>
            </li>
          ))}
        </ul>

        <div className="border border-border bg-card p-3">
          <iframe
            title="Map showing Globe Motel at 1701 South Union Avenue, Bakersfield, California"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-119.0230%2C35.3480%2C-118.9930%2C35.3660&layer=mapnik&marker=35.3570%2C-119.0080"
            loading="lazy"
            className="h-[420px] w-full grayscale-[0.35] lg:h-full lg:min-h-[520px]"
          />
        </div>
      </div>
    </section>
  );
}