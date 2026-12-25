import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — deploys directly to Hostinger public_html/ (zero Node server required)
  output: "export",

  // Static export uses pre-optimized WebP assets in public/media/
  images: {
    unoptimized: true,
  },

  // Maps every route to /<route>/index.html for reliable Apache/LiteSpeed routing on Hostinger
  trailingSlash: true,
};

export default nextConfig;
