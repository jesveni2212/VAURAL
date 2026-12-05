import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SelectionProvider, useSelection } from "./SelectionProvider";

afterEach(cleanup);

function SelectionConsumer() {
  const { selectedIds, toggleService, clearSelection, addReference, removeService, references } = useSelection();

  return (
    <div>
      <output data-testid="references">{references.map((r) => r.name).join(",")}</output>
      <button onClick={() => addReference({ name: "SHIR Beauty", serviceId: "web" })}>referencia</button>
      <button onClick={() => removeService("web")}>quitar web</button>
      <button onClick={() => toggleService("web")}>alternar web</button>
      <output data-testid="selected">{selectedIds.join(",")}</output>
      <button onClick={() => toggleService("web-informativa")}>web</button>
      <button onClick={() => toggleService("catalogo-digital")}>catalogo</button>
      <button onClick={clearSelection}>limpiar</button>
    </div>
  );
}

describe("SelectionProvider", () => {
  it("adds, removes, and clears services", () => {
    render(
      <SelectionProvider>
        <SelectionConsumer />
      </SelectionProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "web" }));
    fireEvent.click(screen.getByRole("button", { name: "catalogo" }));
    expect(screen.getByTestId("selected").textContent).toBe("web-informativa,catalogo-digital");

    fireEvent.click(screen.getByRole("button", { name: "web" }));
    expect(screen.getByTestId("selected").textContent).toBe("catalogo-digital");

    fireEvent.click(screen.getByRole("button", { name: "limpiar" }));
    expect(screen.getByTestId("selected").textContent).toBe("");
  });

  it("keeps the service on repeat and drops references when removed or cleared", () => {
    render(<SelectionProvider><SelectionConsumer /></SelectionProvider>);
    const add = () => fireEvent.click(screen.getByRole("button", { name: "referencia" }));
    add();
    add();
    expect(screen.getByTestId("selected").textContent).toBe("web");
    expect(screen.getByTestId("references").textContent).toBe("SHIR Beauty");
    for (const action of ["quitar web", "alternar web", "limpiar"]) {
      fireEvent.click(screen.getByRole("button", { name: action }));
      expect(screen.getByTestId("references").textContent).toBe("");
      add();
    }
  });
});
