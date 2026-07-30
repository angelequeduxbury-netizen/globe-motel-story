const links = [
  { href: "#story", label: "The Story" },
  { href: "#rooms", label: "Rooms" },
  { href: "#globe", label: "The Globe" },
  { href: "#bakersfield", label: "Bakersfield" },
  { href: "#find-us", label: "Find Us" },
];

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-5 sm:px-8"
      >
        <a
          href="#top"
          className="font-display text-xl font-extrabold uppercase tracking-[0.14em] text-night-foreground"
        >
          Globe<span className="text-amber-sign">•</span>Motel
        </a>
        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-night-foreground/70 transition-colors hover:text-amber-sign"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="tel:+16613270981"
          className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-amber-sign"
        >
          (661) 327-0981
        </a>
      </nav>
    </header>
  );
}