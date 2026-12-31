import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Pin the workspace root to this repo (a stray lockfile higher up would confuse Next).
  turbopack: { root: fileURLToPath(new URL(".", import.meta.url)) },
  poweredByHeader: false,
  // Keep native/driver packages out of the bundle; they run in the Node.js runtime only.
  serverExternalPackages: ["mongoose", "pino"],
};

export default nextConfig;
