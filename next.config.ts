import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve images straight from /public without the optimizer, so filenames
    // with spaces or parentheses (e.g. WhatsApp/download exports) load reliably.
    unoptimized: true,
  },
};

export default nextConfig;
