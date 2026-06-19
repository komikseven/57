import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  // Redirect route lama /[slug]/[chapter] → /komik/[slug]/[chapter]
  // Permanent (308) supaya search engine update indexnya
  async redirects() {
    return [
      {
        source: "/:slug([^/]+)/:chapter([^/]+)",
        destination: "/komik/:slug/:chapter",
        permanent: true,
      },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
}

export default nextConfig
