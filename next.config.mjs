/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // the in-browser search never needs the Node builds of these two
  webpack: (config) => {
    config.resolve.alias = { ...config.resolve.alias, sharp$: false, 'onnxruntime-node$': false }
    return config
  },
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
