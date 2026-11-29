import type { PillarId } from "@/types/service";

/** Presentation-only colour per pillar. Text on top of these is always #0A0A0A. */
export const pillarAccent: Record<PillarId, string> = {
  web: "#C8F542",
  sistemas: "#FF8A2A",
  contenido: "#FF5FA2",
};

/** One-word label for compact UI (journey steps, band). */
export const pillarShortLabel: Record<PillarId, string> = {
  web: "Web",
  sistemas: "Sistemas",
  contenido: "Contenido",
};
