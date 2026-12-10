import type { Metadata } from "next";
import Link from "next/link";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedLook } from "@/components/home/FeaturedLook";
import { Hero } from "@/components/home/Hero";
import { Newsletter } from "@/components/home/Newsletter";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductRail, RAIL_ITEM_CLASS, RAIL_SIZES } from "@/components/product/ProductRail";
// import { ReviewsSection } from "@/components/reviews/ReviewsSection";
import { getBestSellers, getCategories, getProductsBySlugs } from "@/lib/products";

/** Pieces worn in the featured look, in caption order. */
const FEATURED_LOOK_SLUGS = ["bankroll-club-long-sleeve", "barbed-wire-denim-coal-1"];

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [categories, bestSellers, featuredLook] = await Promise.all([
    getCategories(),
    getBestSellers({ hoodies: 10, "pants-jeans": 10 }),
    getProductsBySlugs(FEATURED_LOOK_SLUGS),
  ]);

  return (
    <>
      <Hero />
      <FeaturedLook products={featuredLook} />
      <CategoryGrid categories={categories} />
      <ProductRail
        eyebrow="Moving fast"
        title="Best sellers"
        action={
          <Link href="/shop" className="type-label border-b border-ink/40 pb-1 hover:border-ink">
            View all
          </Link>
        }
      >
        {bestSellers.map((product) => (
          <li key={product.id} className={RAIL_ITEM_CLASS}>
            <ProductCard product={product} sizes={RAIL_SIZES} />
          </li>
        ))}
      </ProductRail>
      {/* Reviews section hidden for now; uncomment to bring it back. */}
      {/* <ReviewsSection variant="home" /> */}
      <Newsletter />
    </>
  );
}
