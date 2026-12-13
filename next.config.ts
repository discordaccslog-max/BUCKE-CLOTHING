import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "Referrer-Policy", value: "no-referrer" },
      ],
    },
  ],
  images: {
    formats: ["image/avif", "image/webp"],
    // Product photos are served from the store's Shopify CDN (see scripts/import-products.ts).
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
        pathname: "/s/files/1/0773/2369/8223/files/**",
        search: "",
      },
      // Ditch denim (ditch.la CDN), for the 46 products imported from
      // data/21-ditch-denim.csv.
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
        pathname: "/s/files/1/0604/4536/0290/files/**",
      },
      // Stocka Unit (stockaunit.com CDN), for the 6 products imported from
      // data/0-stocka.csv.
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
        pathname: "/s/files/1/0952/8662/4585/files/**",
      },
      // 2K WRLD, for the hoodie imported from data/25-2kwrld.csv.
      { protocol: "https", hostname: "2kwrld.com", pathname: "/cdn/shop/files/**" },
      // Fyredwrld (fyredwrld.com CDN), for the 7 jeans imported from
      // data/23-fyredwrld-jeans.csv.
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
        pathname: "/s/files/1/0997/3157/0820/files/**",
      },
      // Starred denim, for the 15 jeans imported from
      // data/26-starred-denim.csv.
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
        pathname: "/s/files/1/0663/6555/4856/files/**",
        search: "",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
