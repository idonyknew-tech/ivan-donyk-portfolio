import type { NextConfig } from "next";

// Якщо сайт публікується на GitHub Pages як project site (https://<user>.github.io/ivan-donyk-portfolio/),
// без власного домену — вкажіть тут "/ivan-donyk-portfolio". Для власного домену залиште порожнім "".
const BASE_PATH = "/ivan-donyk-portfolio";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  ...(BASE_PATH ? { basePath: BASE_PATH, assetPrefix: BASE_PATH } : {}),
};

export default nextConfig;
