/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" }
        ]
      },
      {
        source: "/images/projects/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }]
      }
    ];
  },
  // The AriLLM route reads its prompt from content/*.md at runtime; make sure
  // those files ship with the serverless function on Vercel.
  outputFileTracingIncludes: {
    "/api/chat": ["./content/**/*.md"]
  },
  images: {
    // Default 75 plus the higher qualities used by the about imagery.
    qualities: [75, 92, 95]
  }
};

export default nextConfig;
