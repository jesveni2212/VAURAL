"use client";

import { useSelection } from "@/components/providers/SelectionProvider";
import { QuoteForm } from "./QuoteForm";

export function QuoteSection() {
  const { selectedServices, references } = useSelection();

  return <QuoteForm selectedServices={selectedServices} references={references.map((reference) => reference.name)} />;
}
