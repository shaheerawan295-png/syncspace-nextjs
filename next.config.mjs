/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
    serverActions: {
      allowedOrigins: ['192.168.18.40:3000', 'localhost:3000'],
    },
  },
  reactCompiler: true,
  
};

export default nextConfig;
