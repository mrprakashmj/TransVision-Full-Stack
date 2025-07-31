import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  devServer: {
    allowedDevOrigins: [
      'https://6000-firebase-studio-1753972444209.cluster-cd3bsnf6r5bemwki2bxljme5as.cloudworkstations.dev',
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      }
    ],
  },
};

export default nextConfig;
