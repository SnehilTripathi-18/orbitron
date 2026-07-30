/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [{ source: "/tracker", destination: "/tracker.html" }];
  },
  // async rewrites() {
  // 	return [
  // 		{
  // 			source: "/api/celestrak/:path*",
  // 			destination: "https://celestrak.org/:path*",
  // 		},
  // 	];
  // },
};

module.exports = nextConfig;
