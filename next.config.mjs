/**
 * Security and privacy headers for every route.
 *
 * Referrer-Policy is "same-origin" on purpose: a visitor reading
 * /services/lgbtqia must never leak that URL (or even our domain) to
 * WhatsApp, Wikipedia (the Quick Exit destination) or any other third party.
 */
const securityHeaders = [
  { key: "Referrer-Policy", value: "same-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  typedRoutes: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // 85 for the homepage opening (clarity on large and high-density screens), 60 for faint decoration.
    qualities: [60, 75, 85],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", port: "", pathname: "/**" },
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
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        source: "/therapists/dr-ananya-menon",
        destination: "/therapists/dr-aswathi-usha-raman",
        permanent: true,
      },
      // Divorce support is part of couple and relationship counselling.
      { source: "/services/divorce", destination: "/services/couples#separation", permanent: true },
    ];
  },
};

export default nextConfig;
