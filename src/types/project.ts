import type { PillarId } from "./service";

export type Project = {
  id: string;
  name: string;
  category: string;
  summary: string;
  url: string;
  linkLabel: string;
  serviceId: PillarId;
  image: {
    src: string;
    alt: string;
  };
};
