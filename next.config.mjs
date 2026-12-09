/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/case-studies/residential-security-2025-london-homes",
        destination: "/blog/residential-security-2025-london-homes",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
