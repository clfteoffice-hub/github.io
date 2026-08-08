/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for GitHub Pages
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  }
  // basePath/assetPrefix are only needed for project sites (<user>.github.io/<repo>).
  // For a user site (<user>.github.io) the site is served from the root, so they can stay unset.
};

export default nextConfig;
