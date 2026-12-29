import { productCategories } from "@/data/products";
import { ProductCategoryRow } from "./ProductCategoryRow";

export function Products() {
  return (
    <section id="products" className="scroll-mt-20 bg-white">
      <div className="shell pt-20 md:pt-28">
        <p className="eyebrow">What We Represent</p>
        <h2 className="mt-4 max-w-3xl text-3xl text-navy md:text-5xl">Two Lines, Built to Spec</h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-graphite/85">
          Tomato products come first, oils second. Spec sheets, samples, and documentation are
          available on request, and pricing is quoted delivered or FOB, so you can run the product
          in your formula before you commit to a program.
        </p>

        <div className="mt-10 border-l-2 border-gold bg-concrete p-6 md:p-8">
          <h3 className="mono-label text-sm text-navy">Formats & Packaging Flexibility</h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-graphite/85">
            Formats vary by item, from drums and totes to pouches. Ask us for pack size, MOQ, and
            lead time on any item.
          </p>
        </div>
      </div>

      <div className="mt-14">
        {productCategories.map((category, index) => (
          <ProductCategoryRow key={category.number} category={category} tinted={index % 2 === 0} />
        ))}
      </div>

      <div className="bg-white pb-20 md:pb-28">
        <div className="shell pt-14">
          <a
            href="#contact"
            data-cta="Request a Quote"
            data-cta-location="products"
            className="mono-label inline-block bg-gold px-8 py-4 text-navy transition-colors hover:bg-gold-strong"
          >
            Request a Quote
          </a>
        </div>
      </div>
    </section>
  );
}
