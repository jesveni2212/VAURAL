import type { NextConfig } from "next";

/** Service URLs from the first catalogue, folded into the current pillars. */
const legacyServiceRedirects: Record<string, string> = {
  "web-informativa": "paginas-web",
  "web-interactiva": "paginas-web",
  "tienda-pedidos-whatsapp": "paginas-web",
  "catalogo-digital": "paginas-web",
  "contenido-redes": "contenido-para-redes",
};

/** Retired plans have no equivalent page: send visitors to the current plan list. */
const retiredServices = ["asesoria-digital", "marketing-digital"];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  async redirects() {
    const redirects = [
      ...Object.entries(legacyServiceRedirects).map(([from, to]) => [from, `/servicios/${to}`]),
      ...retiredServices.map((slug) => [slug, "/#planes"]),
    ];
    return redirects.map(([slug, destination]) => ({ source: `/servicios/${slug}`, destination, permanent: true }));
  },
};

export default nextConfig;
