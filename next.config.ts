import type { NextConfig } from "next";

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
  images: {
    unoptimized: true,
  },
  // Dev assets (JS chunks, HMR socket) are blocked for any Origin not listed here.
  // Without LAN entries, a preview at http://192.168.0.10:3000 gets 403s, so client JS never hydrates
  // and every button, menu and slider stays dead. Entries are bare hostnames, no scheme or port.
  allowedDevOrigins: ["192.168.0.10", "localhost", "127.0.0.1", "*.local"],
};

export default nextConfig;
