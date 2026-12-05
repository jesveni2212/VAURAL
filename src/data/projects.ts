import type { Project } from "@/types/project";

const projects: Project[] = [
  {
    id: "01-informatica",
    name: "01 Informática",
    category: "Tienda de tecnología y servicio técnico",
    summary: "Catálogo, carrito y servicio técnico en un mismo sitio.",
    url: "https://www.01-informatica.com",
    linkLabel: "Ver sitio",
    serviceId: "web",
    image: {
      src: "/projects/01-informatica.webp",
      alt: "Portada de 01 Informática"
    },
  },
  {
    id: "shir-beauty",
    name: "SHIR Beauty",
    category: "Catálogo de belleza y moda",
    summary: "Cosméticos, ropa y accesorios ordenados para mirar y elegir.",
    url: "https://shir-beauty-care.vercel.app",
    linkLabel: "Ver sitio",
    serviceId: "web",
    image: {
      src: "/projects/shir-beauty.webp",
      alt: "Vista de SHIR Beauty con datos de ejemplo"
    },
  },
  {
    id: "mis-finanzas",
    name: "Mis Finanzas",
    category: "App de finanzas personales y compartidas",
    summary: "Cuentas, tarjetas y gastos en grupo, en guaraníes y dólares.",
    url: "https://maf.jesusvenialgo.com",
    linkLabel: "Ver aplicación (requiere cuenta)",
    serviceId: "web",
    image: {
      src: "/projects/mis-finanzas.webp",
      alt: "Vista de Mis Finanzas con datos de ejemplo"
    },
  },
];

export function getProjects(): Project[] {
  return projects;
}
