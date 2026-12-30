/** @type {import("next").NextConfig} */
const nextConfig = {
  devIndicators: false,
  // `next dev` only trusts localhost by default; without this the page never
  // hydrates (no animation, no menus) when opened at http://127.0.0.1:3000.
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    // Covers of Medium and DEV articles that are newer than data/articles.ts.
    remotePatterns: [
      { protocol: "https", hostname: "miro.medium.com", pathname: "/v2/**" },
      {
        protocol: "https",
        hostname: "media2.dev.to",
        pathname: "/dynamic/image/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/projects/university-rag-assistant",
        destination: "/projects/unicare-ai",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
