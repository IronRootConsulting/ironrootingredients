export function CallToActionSection() {
  return (
    <section id="cta" className="relative isolate overflow-hidden bg-navy">
      <img
        src={`${import.meta.env.BASE_URL}warehouse-band.jpg`}
        alt="Ingredient drums, totes, and pallets stacked in a distribution warehouse aisle"
        width={1600}
        height={1104}
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{ backgroundImage: "var(--band-overlay)" }}
        aria-hidden="true"
      />

      <div className="shell py-20 md:py-28">
        <p className="eyebrow-light">Next Step</p>
        <h2 className="mt-4 max-w-3xl text-3xl text-white md:text-5xl">
          Let's Talk Specifications, Volumes, and Timelines.
        </h2>
        <a
          href="#contact"
          data-cta="Request a Quote"
          data-cta-location="cta"
          className="mono-label mt-9 inline-block bg-gold px-8 py-4 text-navy transition-colors hover:bg-gold-strong"
        >
          Request a Quote
        </a>
      </div>
    </section>
  );
}
