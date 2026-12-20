/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  // Chemins relatifs : le site fonctionne depuis n'importe quel dossier (GitHub Pages, artifact…)
  assetPrefix: './',
  trailingSlash: true,
};
export default nextConfig;
