import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  // De Engelse routes zijn Nederlands geworden; oude links en indexering blijven werken.
  async redirects() {
    return [
      { source: "/services", destination: "/diensten", permanent: true },
      { source: "/use-cases", destination: "/toepassingen", permanent: true },
      { source: "/use-cases/:branche", destination: "/toepassingen/:branche", permanent: true },
    ];
  },
};

export default nextConfig;
