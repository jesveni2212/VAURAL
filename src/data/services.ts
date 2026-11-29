import type { Service } from "@/types/service";

const services: Service[] = [
  {
    id: "web",
    slug: "paginas-web",
    title: "Páginas web",
    shortDescription: "Creamos la web donde tus clientes te encuentran, te conocen y te escriben.",
    description:
      "Webs informativas, interactivas, catálogos y tiendas con pedidos por WhatsApp. Diseño adaptable, rápido y pensado para que cada visita termine en una consulta.",
    disciplines: ["Webs", "Tiendas", "Catálogos"],
    includes: [
      "Diseño adaptable a celulares y computadoras",
      "Secciones de servicios, galerías y formularios",
      "Catálogo o tienda con pedidos por WhatsApp",
      "Configuración SEO básica",
      "Publicación y dominio",
    ],
    deliverables: ["Sitio publicado", "Estructura de contenido", "Guía de actualización"],
    order: 1,
  },
  {
    id: "sistemas",
    slug: "sistemas-de-gestion",
    title: "Sistemas de gestión para negocios",
    shortDescription: "Ordenamos tu stock e inventario para que sepas qué tenés y qué te falta.",
    description:
      "Sistemas de stock e inventario que se ajustan correctamente al negocio, mostrando los productos, los ingresos, egresos y existencias en un solo lugar: fácil, rápido y práctico.",
    disciplines: ["Stock", "Inventario", "Reportes"],
    includes: [
      "Relevamiento de cómo trabaja tu negocio",
      "Registro de productos y categorías",
      "Control de ingresos, egresos y existencias",
      "Avisos de stock bajo",
      "Reportes para decidir qué reponer",
    ],
    deliverables: ["Sistema funcionando", "Capacitación inicial", "Guía de uso básica"],
    order: 2,
  },
  {
    id: "contenido",
    slug: "contenido-para-redes",
    title: "Contenido para redes",
    shortDescription: "Diseñamos piezas que hacen que tu marca se reconozca en cada publicación.",
    description:
      "Dirección visual y piezas para publicaciones, stories y portadas, adaptadas a cada red y organizadas para mantener una imagen coherente en el tiempo.",
    disciplines: ["Diseño", "Posts", "Stories"],
    includes: [
      "Dirección visual para la marca",
      "Piezas para publicaciones y stories",
      "Adaptación a los formatos de cada red",
      "Organización de temas y mensajes",
      "Plantillas reutilizables",
    ],
    deliverables: ["Sistema visual de piezas", "Contenido listo para publicar", "Guía de uso básica"],
    order: 3,
  },
];

export function getServices(): Service[] {
  return [...services].sort((a, b) => a.order - b.order);
}

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
