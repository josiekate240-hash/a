/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',              // statik dosyalar üret
  images: { unoptimized: true }, // next/image optimizasyonunu kapat
  trailingSlash: true,           // (opsiyonel) URL uyumluluğu için
};

module.exports = nextConfig;
