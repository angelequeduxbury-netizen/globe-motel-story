import { Button } from "@/components/ui/button";

export function SiteFooter() {
  return (
    <footer id="find-us" className="border-t border-border bg-secondary/50">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <h2 className="text-[clamp(2.5rem,8vw,6rem)]">
          The road brought you here.
          <br />
          <span className="text-rust">Stay awhile.</span>
        </h2>

        <div className="mt-12 grid gap-10 border-t border-border pt-10 sm:grid-cols-3">
          <div>
            <p className="eyebrow">Address</p>
            <p className="mt-3 text-lg leading-relaxed">
              1701 S Union Ave
              <br />
              Bakersfield, CA 93307
            </p>
          </div>
          <div>
            <p className="eyebrow">Front Desk</p>
            <p className="mt-3 text-lg">
              <a href="tel:+16613270981" className="underline underline-offset-4 hover:text-rust">
                (661) 327-0981
              </a>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Open 24 hours</p>
          </div>
          <div>
            <p className="eyebrow">Good to know</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Free parking at your door. Wi-Fi included. Kitchenette rooms and weekly rates by
              request.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <Button variant="ink" size="xl" asChild>
            <a href="tel:+16613270981">Call the Motel</a>
          </Button>
          <Button variant="ink" size="xl" asChild>
            <a
              href="https://www.google.com/maps/search/?api=1&query=1701+S+Union+Ave+Bakersfield+CA"
              target="_blank"
              rel="noreferrer"
            >
              Get Directions
            </a>
          </Button>
        </div>

        <p className="mt-14 font-mono text-[0.64rem] uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
          Concept site · Photography is stand-in imagery · Historical detail limited to the 1943
          property record; the motel's own timeline is the owner's to tell.
        </p>
      </div>
    </footer>
  );
}