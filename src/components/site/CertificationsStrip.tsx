const badges = ["Kosher (select products)", "USDA Organic (select products)"];

export function CertificationsStrip() {
  return (
    <section id="certifications" className="bg-concrete border-y border-border py-12">
      <div className="shell">
        <p className="mono-label text-steel">Quality Standards</p>
        <div className="mt-6 grid grid-cols-2 gap-4">
          {badges.map((label) => (
            <div
              key={label}
              className="flex min-h-16 items-center justify-center border border-steel/40 px-3 py-2 text-center text-steel"
            >
              <span className="mono-label">{label}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-graphite/80">
          Certificates for each product are available on request.
        </p>
      </div>
    </section>
  );
}
