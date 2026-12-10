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
const RESTOCK_LABEL = "Jan 3, 2027";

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
        {/* Ink block: the notice has to hold its own beside display type this
            heavy, so it carries weight rather than sitting in the margin. */}
        <div className="md:col-span-5 md:col-start-8">
          <div className="bg-ink p-6 text-bone md:p-7">
            <p className="text-base leading-relaxed text-pretty md:text-lg">
              Orders came in faster than we can cut them, so stock is thin and a lot of sizes have
              gone. Sorry about that.
            </p>
            <div className="mt-6 border-t border-bone/20 pt-5">
              <p className="type-label text-accent-light">Sold-out sizes return</p>
              <time
                dateTime={RESTOCK_ISO}
                className="type-display mt-2 block text-display-md leading-none uppercase"
              >
                {RESTOCK_LABEL}
              </time>
            </div>
          </div>
        </div>
      </Reveal>

      <ul className="mt-14 grid grid-cols-1 gap-x-5 gap-y-12 md:mt-20 md:grid-cols-2 md:gap-y-16 xl:grid-cols-4">
        {categories.map((category, i) => (
          <Reveal as="li" key={category.slug} delay={i * 0.08}>
            <Link
              href={`/shop/${category.slug}`}
              className="group block transition-transform duration-300 ease-out pointer-fine:hover:-translate-y-1"
            >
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
                <ArrowRightIcon className="shrink-0 transition-transform duration-300 ease-out pointer-fine:group-hover:translate-x-1" />
              </div>
              <p className="mt-1 line-clamp-2 text-sm leading-snug text-grey-500">{category.description}</p>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
