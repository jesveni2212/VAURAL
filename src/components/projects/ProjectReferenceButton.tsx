"use client";

import type { CSSProperties } from "react";
import { useSelection } from "@/components/providers/SelectionProvider";
import { pillarAccent } from "@/components/services/pillar-theme";
import type { Project } from "@/types/project";

export function ProjectReferenceButton({ project }: {
  project: Project;
}) {
  const { addReference, references } = useSelection();
  const added = references.some((reference) => reference.name === project.name);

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
      style={{ "--pillar": pillarAccent[project.serviceId] } as CSSProperties}
      className={`group inline-flex cursor-pointer items-center gap-2 rounded-full border border-fg px-5 py-3 text-sm font-medium shadow-md transition duration-200 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 active:shadow-sm motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-95 ${
        added ? "bg-fg text-bg" : "bg-(--pillar) text-on-accent hover:bg-fg hover:text-bg"
      }`}
    >
      {added ? "Agregado a tu consulta" : "Quiero algo así"}
      <span aria-hidden="true" className="transition-transform duration-200 motion-safe:group-hover:translate-x-1">
        {added ? "✓" : "→"}
      </span>
    </button>
  );
}
