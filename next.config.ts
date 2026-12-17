import type { NextConfig } from "next";

// `GITHUB_PAGES=1 npm run build` makes a static copy in /out for GitHub Pages.
const pages = process.env.GITHUB_PAGES === "1";
const base = pages ? "/kalyanmitra" : "";

const nextConfig: NextConfig = {
  ...(pages
    ? {
        output: "export",
        distDir: ".next-pages",
        basePath: base,
        trailingSlash: true,
        env: { NEXT_PUBLIC_BASE_PATH: base },
        images: { loader: "custom", loaderFile: "./image-loader.ts" },
      }
    : {
        // WebP only: AVIF encoding is very slow and made photos appear late.
        images: { formats: ["image/webp"], qualities: [40, 75, 85, 90], minimumCacheTTL: 2678400, deviceSizes: [640, 828, 1080, 1440, 1920, 2560, 3200] },
      }),
  // Let phones/tablets on any local WiFi load the dev server.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*", "desktop-9krige4", "desktop-9krige4.local"],
};

export default nextConfig;
