import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { SelectionProvider, useSelection } from "@/components/providers/SelectionProvider";
import { ProjectsSection } from "./ProjectsSection";

afterEach(cleanup);

function Selected() {
  const { selectedIds } = useSelection();
  return <output>{selectedIds.join(",")}</output>;
}

it("shows projects and selects the web service", () => {
  render(<SelectionProvider><ProjectsSection /><Selected /></SelectionProvider>);
  const section = screen.getByRole("region", { name: /lo que ya construimos/i });
  for (const [name, url] of [
    ["01 Informática", "https://www.01-informatica.com"],
    ["SHIR Beauty", "https://shir-beauty-care.vercel.app"],
    ["Mis Finanzas", "https://maf.jesusvenialgo.com"],
  ]) {
    expect(within(section).getByRole("heading", { name })).toBeTruthy();
    const link = within(section).getByRole("link", { name: `Ver sitio: ${name}` });
    expect(link.getAttribute("href")).toBe(url);
    expect(link.textContent).toBe("Ver sitio ↗");
    expect(
      within(section).getByAltText(name === "01 Informática" ? "Portada de 01 Informática" : `Vista de ${name} con datos de ejemplo`),
    ).toBeTruthy();
  }
  expect(within(section).getAllByText("Diseño y desarrollo: VAURAL")).toHaveLength(3);
  expect(section.textContent).not.toMatch(/cliente|testimonio/i);
  expect(within(section).getByText("Las vistas de SHIR Beauty y Mis Finanzas son ilustrativas, con datos de ejemplo.")).toBeTruthy();
  fireEvent.click(within(section).getAllByRole("button", { name: "Quiero algo así" })[1]);
  expect(screen.getByText("web")).toBeTruthy();
  expect(within(section).getAllByRole("button", { name: "Agregado a tu consulta" })).toHaveLength(1);
  expect(within(section).getAllByRole("button", { name: "Quiero algo así" })).toHaveLength(2);
});
