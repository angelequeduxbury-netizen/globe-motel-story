import { Button } from "@/components/ui/button";
import roomBed from "@/assets/room-bed.jpg";
import kitchenette from "@/assets/room-kitchenette.jpg";

const rooms = [
  {
    img: roomBed,
    name: "Standard Room",
    line: "One bed, one night, one honest price.",
    detail:
      "A clean room with a bed, a desk, air conditioning and a hot shower. Free parking right outside the door. Front desk staffed around the clock.",
    tags: ["Free parking", "Wi-Fi", "24-hour desk"],
  },
  {
    img: kitchenette,
    name: "Kitchenette Room",
    line: "Stay a night. Stay a little longer.",
    detail:
      "The sign has advertised KITCHENETTES for as long as anyone can remember. A stove, a sink and a fridge for the guests who are here for a week, a job, or a move.",
    tags: ["Stove & fridge", "Weekly rates", "Extended stay"],
  },
];

export function Rooms() {
  return (
    <section id="rooms" className="night-panel">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <p className="eyebrow text-amber-sign">Section 03 — The Rooms</p>
        <h2 className="mt-4 max-w-4xl text-[clamp(2.5rem,6.5vw,5rem)] text-night-foreground">
          A room. A bed. A place to rest.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-night-foreground/70">
          We're not going to call it a boutique experience. It's a good, plain motel room off the
          old highway — and that's exactly what some nights call for.
        </p>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {rooms.map((r) => (
            <article key={r.name} className="group">
              <div className="overflow-hidden border border-night-foreground/15">
                <img
                  src={r.img}
                  width={1200}
                  height={912}
                  loading="lazy"
                  alt={`${r.name} at Globe Motel`}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-6 text-2xl text-night-foreground">{r.name}</h3>
              <p className="mt-1 font-display text-xl font-semibold uppercase tracking-wide text-amber-sign">
                {r.line}
              </p>
              <p className="mt-3 leading-relaxed text-night-foreground/70">{r.detail}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {r.tags.map((t) => (
                  <li
                    key={t}
                    className="border border-night-foreground/25 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-night-foreground/70"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-night-foreground/20 pt-8">
          <Button variant="sign" size="xl" asChild>
            <a href="tel:+16613270981">Call for tonight's rate</a>
          </Button>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-night-foreground/50">
            Rooms shown are stand-in photography for this concept.
          </p>
        </div>
      </div>
    </section>
  );
}