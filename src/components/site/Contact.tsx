import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 bg-white section-pad">
      <div className="shell grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="mt-4 text-3xl text-navy md:text-5xl">Get In Touch</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-graphite/85">
            Send the specification, the volume, and the timeline. We will respond with sourcing
            options and sample availability.
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-graphite/75">
            Specialty and smaller-quantity items are welcome — they often form the foundation for
            larger ongoing supply programs.
          </p>

          <dl className="mt-10 space-y-6">
            <div>
              <dt className="mono-label text-steel">Phone</dt>
              <dd className="mt-2 font-mono text-sm text-navy">
                <a href="tel:2393414766" className="hover:text-gold-strong">
                  239-341-4766
                </a>
              </dd>
            </div>
            <div>
              <dt className="mono-label text-steel">Email</dt>
              <dd className="mt-2 font-mono text-sm break-all text-navy">
                <a href="mailto:Andrew@IronRootIngredients.com" className="hover:text-gold-strong">
                  Andrew@IronRootIngredients.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="mono-label text-steel">Address</dt>
              <dd className="mt-2 font-mono text-sm leading-relaxed text-navy">
                5052 Pope John Paul II Boulevard, Suite 108-23, Ave Maria, Florida 34142
              </dd>
            </div>
          </dl>
        </div>

        <div className="bg-concrete p-6 md:p-10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
