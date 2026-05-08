import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdsassets.apple.com",
      },
      {
        protocol: "https",
        hostname: "i5.walmartimages.com",
      },
      {
        protocol: "https",
        hostname: "sony.scene7.com",
      },
      {
        protocol: "https",
        hostname: "www.impulse.bo",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
      {
        protocol: "https",
        hostname: "i.blogs.es",
      },
      {
        protocol: "https",
        hostname: "www.tiendaamiga.com.bo",
      },
      {
        protocol: "https",
        hostname: "sysbol.com",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
    ],
  },
};

export default nextConfig;