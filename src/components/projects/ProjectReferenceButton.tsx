"use client";

import { useSelection } from "@/components/providers/SelectionProvider";
import { pillarAccent } from "@/components/services/pillar-theme";
import type { Project } from "@/types/project";

export function ProjectReferenceButton({ project }: {
  project: Project;
}) {
  const { addReference } = useSelection();

  function choose() {
    addReference({ name: project.name, serviceId: project.serviceId });
    setTimeout(() => {
      const target = document.getElementById("tu-consulta");
      target?.scrollIntoView?.({ block: "center" });
      target?.focus({ preventScroll: true });
    }, 60);
  }

  return (
    <button
      type="button"
      onClick={choose}
      style={{ backgroundColor: pillarAccent[project.serviceId] }}
      className="rounded-full px-5 py-3 text-sm font-medium text-on-accent focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      Quiero algo así
    </button>
  );
}
