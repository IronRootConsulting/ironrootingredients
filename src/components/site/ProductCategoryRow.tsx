import type { ProductCategory } from "@/data/products";
import { productLineFromCategory, trackProductGroupOpen } from "@/lib/analytics";

export function ProductCategoryRow({
  category,
  tinted,
}: {
  category: ProductCategory;
  tinted: boolean;
}) {
  return (
    <div className={tinted ? "bg-concrete" : "bg-white"}>
      <div className="shell py-14 md:py-20">
        <div className="flex items-baseline gap-5">
          <span className="numeral text-4xl md:text-5xl">{category.number}</span>
          <h3 className="text-2xl text-navy md:text-3xl">{category.name}</h3>
        </div>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-graphite/85">
          {category.description}
        </p>

        <div className="mt-8 space-y-3">
          {category.groups.map((group) => (
            <details
              key={group.name}
              className="border border-border bg-white"
              onToggle={(event) => {
                if (event.currentTarget.open) {
                  trackProductGroupOpen(productLineFromCategory(category.name), group.name);
                }
              }}
            >
              <summary className="cursor-pointer px-5 py-5 font-serif text-xl text-navy marker:text-gold-strong md:px-6 md:text-2xl">
                {group.name}
              </summary>
              <div className="border-t border-border">
                {group.items.map((item) => (
                  <article
                    key={item.name}
                    className="border-b border-border px-5 py-6 last:border-b-0 md:px-6"
                  >
                    <h4 className="font-serif text-xl text-navy">{item.name}</h4>
                    <p className="mt-3 text-sm leading-relaxed text-graphite/85">
                      {item.description}
                    </p>
                    <dl className="mt-5 grid gap-4 md:grid-cols-2">
                      <div>
                        <dt className="mono-label text-steel">Specifications</dt>
                        <dd className="mt-2 text-sm leading-relaxed text-graphite/85">
                          {item.specs}
                        </dd>
                      </div>
                      <div>
                        <dt className="mono-label text-steel">Packaging</dt>
                        <dd className="mt-2 text-sm leading-relaxed text-graphite/85">
                          {item.packaging}
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
