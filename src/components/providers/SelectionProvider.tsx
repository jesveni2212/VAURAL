"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { getServices } from "@/data/services";
import type { PillarId, Service } from "@/types/service";

export type ProjectReference = {
  name: string;
  serviceId: PillarId;
};

type SelectionContextValue = {
  references: ProjectReference[];
  addReference: (reference: ProjectReference) => void;
  selectedIds: string[];
  selectedServices: Service[];
  toggleService: (id: string) => void;
  removeService: (id: string) => void;
  clearSelection: () => void;
};

const SelectionContext = createContext<SelectionContextValue | null>(null);

export function SelectionProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const [selection, setSelection] = useState<{
    ids: string[];
    references: ProjectReference[];
  }>({ ids: [], references: [] });
  const { ids: selectedIds, references } = selection;
  const services = useMemo(() => getServices(), []);
  const selectedServices = useMemo(
    () => services.filter((service) => selectedIds.includes(service.id)),
    [selectedIds, services],
  );

  function toggleService(id: string) {
    setSelection((current) => current.ids.includes(id)
      ? {
        ids: current.ids.filter((item) => item !== id),
        references: current.references.filter((reference) => reference.serviceId !== id),
      }
      : { ...current, ids: [...current.ids, id] });
  }

  function removeService(id: string) {
    setSelection((current) => ({
      ids: current.ids.filter((item) => item !== id),
      references: current.references.filter((reference) => reference.serviceId !== id),
    }));
  }

  function clearSelection() {
    setSelection({ ids: [], references: [] });
  }

  function addReference(reference: ProjectReference) {
    setSelection((current) => ({
      ids: current.ids.includes(reference.serviceId) ? current.ids : [...current.ids, reference.serviceId],
      references: current.references.some((item) => item.name === reference.name) ? current.references : [...current.references, reference],
    }));
  }

  return (
    <SelectionContext.Provider
      value={{ selectedIds, selectedServices, references, addReference, toggleService, removeService, clearSelection }}
    >
      {children}
    </SelectionContext.Provider>
  );
}

export function useSelection() {
  const context = useContext(SelectionContext);

  if (!context) {
    throw new Error("useSelection debe utilizarse dentro de SelectionProvider.");
  }

  return context;
}
