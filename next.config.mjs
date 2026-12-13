/** @type {import('next').NextConfig} */
const nextConfig = {
  // Photos are served resized, as AVIF or WebP where the browser supports it.
  images: { formats: ['image/avif', 'image/webp'] },
}

export default nextConfig
