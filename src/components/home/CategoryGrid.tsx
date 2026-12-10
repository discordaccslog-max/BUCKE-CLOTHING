import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { servesUnoptimized } from "@/lib/format";
import type { Category } from "@/types/product";

export const CATEGORIES_ID = "categories";

/**
 * Announced restock date for sold-out sizes. A fixed date, not a calculation:
 * it is a promise the shop has made, so it changes only when the shop says so.
 * Update both halves together once this date has passed.
 */
const RESTOCK_ISO = "2027-01-03";
const RESTOCK_LABEL = "January 3, 2027";

/** A tile links to its category, unless the whole category is sold out. */
function CategoryTile({ category, children }: { category: Category; children: React.ReactNode }) {
  if (category.soldOut) {
    return <div className="group block opacity-60">{children}</div>;
  }
  return (
    <Link
      href={`/shop/${category.slug}`}
      className="group block transition-transform duration-300 ease-out pointer-fine:hover:-translate-y-1"
    >
      {children}
    </Link>
  );
}

/** Editorial four-up of the categories, one row at a time as the viewport allows. */
export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section
      id={CATEGORIES_ID}
      aria-labelledby="categories-title"
      className="container-page scroll-mt-(--header-h) pt-24 pb-8 md:pt-36"
    >
      <Reveal className="grid gap-3 md:grid-cols-12 md:items-end md:gap-6">
        <div className="md:col-span-7">
          <p className="type-label text-grey-600">The categories</p>
          <h2 id="categories-title" className="type-display mt-3 text-display-xl">
            Shop by
            <br /> category.
          </h2>
        </div>
        {/* Set as type, not a panel: the date carries the emphasis. */}
        <div className="md:col-span-5 md:col-start-8">
          <p className="max-w-md text-base leading-relaxed text-pretty text-ink md:text-lg">
            We&rsquo;re currently experiencing a high volume of orders &mdash; we apologize for stock
            being limited.
          </p>
          <div className="mt-5 border-t border-ink/15 pt-5">
            <p className="text-sm text-grey-600">Next restock on current sold-out items</p>
            <time
              dateTime={RESTOCK_ISO}
              className="type-display mt-1.5 block text-2xl leading-none md:text-3xl"
            >
              {RESTOCK_LABEL}
            </time>
          </div>
        </div>
      </Reveal>

      <ul className="mt-14 grid grid-cols-1 gap-x-5 gap-y-12 md:mt-20 md:grid-cols-2 md:gap-y-16 xl:grid-cols-4">
        {categories.map((category, i) => (
          <Reveal as="li" key={category.slug} delay={i * 0.08}>
            <CategoryTile category={category}>
              {/* Product photos are white-background flat lays: fit, don't crop. */}
              <div className="relative aspect-[4/5] overflow-hidden bg-white">
                <Image
                  src={category.image.src}
                  unoptimized={servesUnoptimized(category.image.src)}
                  alt={category.image.alt}
                  fill
                  sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                  className="object-contain p-2 transition-transform duration-300 ease-out pointer-fine:group-hover:scale-[1.03] md:p-3"
                />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <h3 className="type-display text-display-md">{category.name}</h3>
                {category.soldOut ? (
                  <span className="type-label shrink-0 text-grey-500">Sold out</span>
                ) : (
                  <ArrowRightIcon className="shrink-0 transition-transform duration-300 ease-out pointer-fine:group-hover:translate-x-1" />
                )}
              </div>
              <p className="mt-1 line-clamp-2 text-sm leading-snug text-grey-500">{category.description}</p>
            </CategoryTile>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
