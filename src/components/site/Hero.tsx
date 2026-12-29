export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[92vh] items-center overflow-hidden">
      <img
        src={`${import.meta.env.BASE_URL}hero-production.jpg`}
        alt="Bulk olive oil being poured inside a food production facility beside stacked ingredient totes and drums"
        width={1920}
        height={1280}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{ backgroundImage: "var(--hero-overlay)" }}
        aria-hidden="true"
      />

      <div className="shell pt-32 pb-20 md:pt-40 md:pb-28">
        <span className="eyebrow-light inline-block border border-gold px-4 py-2">
          Independent Manufacturer Representative
        </span>

        <h1 className="mt-8 max-w-4xl text-4xl leading-[1.1] text-white md:text-6xl">
          Your Direct Line to Specification-Grade Food Ingredients
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
          IronRoot Ingredients represents two specification-grade lines for manufacturers,
          co-packers, and foodservice: tomato products, including vegetable and fruit powders, and a
          full oils program spanning industrial oils, soap-making items, and dressings.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="#contact"
            data-cta="Request a Quote"
            data-cta-location="hero"
            className="mono-label bg-gold px-8 py-4 text-center text-navy transition-colors hover:bg-gold-strong"
          >
            Request a Quote
          </a>
          <a
            href="#products"
            data-cta="See What We Represent"
            data-cta-location="hero"
            className="mono-label border border-white/60 px-8 py-4 text-center text-white transition-colors hover:border-gold hover:text-gold"
          >
            See What We Represent
          </a>
        </div>
      </div>
    </section>
  );
}
