/** @type {import('next').NextConfig} */
const nextConfig = {
  // Supabase images if needed
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
    ],
  },
};

export default nextConfig;
