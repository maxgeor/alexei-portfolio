import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // The stylesheet is small, so ship it in the HTML and save a round trip.
    inlineCss: true,
    // Every page is static: keep prefetched pages for a day instead of 5 minutes.
    staleTimes: { static: 86400 },
  },
  async headers() {
    return [
      {
        // `v` is a hash of the file, so a changed image always gets a new URL.
        source: "/sized/:path*",
        has: [{ type: "query", key: "v" }],
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/bio",
        destination: "/about",
        permanent: true,
      },
    ];
  },
  images: {
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
