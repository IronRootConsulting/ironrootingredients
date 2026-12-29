const capabilities = [
  {
    number: "01",
    title: "Strict Specification Control",
    body: "Brix, moisture, free fatty acid, and particle-size tolerances held on every batch",
  },
  {
    number: "02",
    title: "Industrial Formats",
    body: "Totes, drums, bag-in-box, bulk tanker, bottles and cans sized for your receiving deck",
  },
  {
    number: "03",
    title: "Supply Resilience",
    body: "Deep inventory positions and forecasting that protect your production calendar",
  },
  {
    number: "04",
    title: "Documentation Ready",
    body: "Certificates of Analysis, allergen statements, and traceability records issued ahead of shipment",
  },
];

export function CapabilityStrip() {
  return (
    <section id="capabilities" className="bg-white section-pad">
      <div className="shell grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((item) => (
          <div key={item.number} className="border-t border-border pt-6">
            <span className="numeral text-3xl">{item.number}</span>
            <h3 className="mono-label mt-4 text-navy">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-graphite/80">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
