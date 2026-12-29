import type { NextConfig } from "next";

// Every page is static: `next build` writes both sites to out/, and Cloudflare
// serves them from there. Host routing and redirects live in worker.ts,
// response headers in public/_headers.
const nextConfig: NextConfig = { output: "export" };

export default nextConfig;
