/** @type {import('next').NextConfig} */
const nextConfig = {
  // Stops a missing ESLint config from blocking the first deployment.
  eslint: { ignoreDuringBuilds: true },
};
export default nextConfig;
