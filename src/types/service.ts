export type PillarId = "web" | "sistemas" | "contenido";

export type Service = {
  id: PillarId;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  disciplines: string[];
  includes: string[];
  deliverables: string[];
  order: number;
};
