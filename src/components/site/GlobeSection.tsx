import globeDetail from "@/assets/globe-detail.jpg";

const questions = [
  "When did your family first become involved with the Globe?",
  "Do you know when the original motel opened?",
  "Has the property always been called Globe Motel?",
  "Do you have old photographs of the property or the sign?",
];

export function GlobeSection() {
  return (
    <section id="globe" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid items-center gap-14 md:grid-cols-2 md:gap-20">
        <figure className="order-2 md:order-1">
          <img
            src={globeDetail}
            width={1200}
            height={1200}
            loading="lazy"
            alt="Close-up of the weathered metal globe mounted above the motel sign, paint chipped and catching evening light"
            className="w-full border border-border object-cover"
          />
          <figcaption className="mt-3 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted-foreground">
            The globe above the lettering — stand-in image
          </figcaption>
        </figure>

        <div className="order-1 md:order-2">
          <p className="eyebrow">Section 04 — The Name</p>
          <h2 className="mt-4 text-[clamp(2.5rem,6.5vw,5rem)]">Why the globe?</h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              Somebody, sometime, decided this motel should have a world on top of it. Not a star,
              not a palm tree, not a cowboy — a globe.
            </p>
            <p>
              It makes a kind of sense. A globe means travel, highways, journeys, the places people
              are headed and the places they stop along the way. Which is the whole reason a motel
              exists.
            </p>
            <p className="font-display text-2xl font-extrabold uppercase leading-tight text-foreground">
              Every motel has a story.
              <br />
              Ask us how ours began.
            </p>
          </div>

          <div className="mt-10 border-l-2 border-rust bg-secondary/60 p-6">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-rust">
              Owner's section — to be filled in
            </p>
            <ul className="mt-4 space-y-2 text-[0.95rem] text-muted-foreground">
              {questions.map((q) => (
                <li key={q} className="flex gap-3">
                  <span aria-hidden className="text-rust">
                    →
                  </span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}