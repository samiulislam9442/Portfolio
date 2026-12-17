/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Images are served from IndexedDB blobs (admin preview) or /public/images (published snapshot),
  // so the optimizer is bypassed with plain <img> where needed.
  images: { unoptimized: true },
  transpilePackages: ["three"],
};
export default nextConfig;
