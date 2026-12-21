import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Cottage 4 does not exist; keep old links and search results working.
  redirects: async () =>
    Promise.resolve([
      { source: "/cottages/4", destination: "/cottages", permanent: true },
      { source: "/:locale(uk|en)/cottages/4", destination: "/:locale/cottages", permanent: true },
    ]),
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
  },
};

export default nextConfig;
