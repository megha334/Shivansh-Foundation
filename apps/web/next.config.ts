// import type { NextConfig } from "next"

// const nextConfig: NextConfig = {
//   transpilePackages: ["@workspace/ui"],
// }

// export default nextConfig



import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
}

export default nextConfig
