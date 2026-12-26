/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // films and their posters are kept by the browser: a second visit downloads nothing (a changed film needs a new name)
  headers: async () => [{ source: '/:path*(-480.mp4|-480-av1.mp4|-720.mp4|-720-av1.mp4)', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] }],
  images: {
    // LiteYouTube renders the poster frame from YouTube's image CDN.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
        pathname: '/vi/**',
      },
    ],
  },
}

export default nextConfig
