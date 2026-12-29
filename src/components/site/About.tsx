const capabilities = [
  "Specification-matched sourcing across tomato products and oils",
  "Sample coordination and documentation support (Certificates of Analysis, allergen statements, traceability)",
  "Supply forecasting and inventory guidance",
  "Format flexibility — totes, drums, bag-in-box, bulk tanker, bottles and cans",
  "One point of contact from first sample to standing purchase order",
];

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-concrete section-pad">
      <div className="shell grid gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="eyebrow">Who We Are</p>
          <h2 className="mt-4 text-3xl text-navy md:text-5xl">Why IronRoot Ingredients Exists</h2>

          <div className="mt-8 space-y-6 text-base leading-relaxed text-graphite/85">
            <p>
              IronRoot Ingredients is an independent manufacturer representative and a DBA of
              IronRoot Consulting LLC, based in Ave Maria, Florida. We represent two lines: tomato
              products, including vegetable and fruit powders, and oils, including industrial oils,
              soap-making items, and dressings. Our job is to match the right item to your spec,
              then stay with it: samples, spec sheets, COAs, and delivered or FOB pricing, from
              first sample to standing order. You work with one accountable contact who knows
              production realities, whether you run a processing plant, a co-pack operation, or a
              multi-unit kitchen. If you have a target profile, send it over and we will tell you
              what fits.
            </p>
          </div>
        </div>

        <ul className="space-y-5 border-t border-steel/30 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
          {capabilities.map((item, index) => (
            <li key={item} className="flex gap-4">
              <span className="numeral mt-0.5 text-base">{String(index + 1).padStart(2, "0")}</span>
              <span className="mono-label leading-relaxed text-graphite">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
