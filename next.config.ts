import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Three.js requires transpiling
  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei'],
  images: {
    // Allow Supabase storage images if we migrate later
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
    ],
  },
};

export default nextConfig;
