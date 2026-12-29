/** @type {import('next').NextConfig} */

// Older design drafts still carry out-of-date claims, so they point to the current homepage.
const oldDesigns = [
  "aurora", "bold", "classic", "crt", "editorial", "flow", "minimal",
  "mono", "os", "press", "spotlight", "studio", "terminal",
];

const nextConfig = {
  async redirects() {
    return oldDesigns.map((name) => ({ source: `/${name}`, destination: "/", permanent: false }));
  },
};

export default nextConfig;
