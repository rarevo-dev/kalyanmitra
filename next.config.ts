import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // WebP only: AVIF encoding is very slow and made photos appear late.
  images: { formats: ["image/webp"], qualities: [40, 75, 85, 90], minimumCacheTTL: 2678400, deviceSizes: [640, 828, 1080, 1440, 1920, 2560, 3200] },
  // Let phones/tablets on ANY local WiFi (home, office, hotspot) load the dev server
  // and its live-reload: every private IP range + this computer's network name.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*", "desktop-9krige4", "desktop-9krige4.local"],
};

export default nextConfig;
