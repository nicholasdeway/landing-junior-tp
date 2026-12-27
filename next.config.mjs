/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Página inicial nova: public/inicio.html
  // Para voltar ao site antigo (app/page.tsx), apague este bloco rewrites.
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/inicio.html' }],
    }
  },
}

export default nextConfig
