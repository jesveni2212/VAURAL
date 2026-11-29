import type { CSSProperties, ReactNode } from "react";
import type { PillarId } from "@/types/service";

/** Items animate in (staggered) only while their slide is active — see `.journey-screen` in globals.css. */
const stagger = (index: number) => ({ "--i": index }) as CSSProperties;

function WebScreen() {
  return (
    <div className="h-full overflow-hidden rounded-2xl bg-white text-[#0A0A0A]">
      <div className="flex h-6 items-center gap-1 border-b border-black/10 px-3" aria-hidden="true">
        {[0, 1, 2].map((dot) => <span key={dot} className="size-1.5 rounded-full bg-black/30" />)}
      </div>
      <div className="flex justify-between px-4 py-3 font-mono text-[11px]">
        <span>TU MARCA</span>
        <span className="text-black/50">Inicio · Servicios · Contacto</span>
      </div>
      <div data-stagger style={stagger(0)} className="mx-4 rounded-xl bg-[#0A0A0A] p-5 text-[#FAFAFA]">
        <p className="font-serif text-2xl leading-none sm:text-3xl">Tu marca,<br />en línea.</p>
        <span className="mt-3 mb-2 block h-[3px] w-9 bg-accent" />
        <span className="inline-block rounded-full bg-[#FAFAFA] px-3 py-1 text-[11px] text-[#0A0A0A]">Escribinos</span>
      </div>
      <div className="mx-4 mt-3 grid grid-cols-3 gap-2">
        {[1, 2, 3].map((card) => <span key={card} data-stagger style={stagger(card)} className="h-14 rounded-lg bg-[#EFEFEF]" />)}
      </div>
    </div>
  );
}

function SystemsScreen() {
  const products = [
    { name: "Producto A", units: 48, low: false },
    { name: "Producto B", units: 3, low: true },
    { name: "Producto C", units: 25, low: false },
    { name: "Producto D", units: 12, low: false },
  ];
  return (
    <div className="flex h-full flex-col rounded-2xl bg-[#1A1A1A] p-4 text-[#FAFAFA] sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="font-serif text-2xl sm:text-3xl">Inventario</p>
        <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px]">1 por reponer</span>
      </div>
      {/* Rows share the remaining height so the list always fits the device. */}
      <ul className="mt-3 flex min-h-0 flex-1 flex-col">
        {products.map((product, index) => (
          <li key={product.name} data-stagger style={stagger(index)} className="flex flex-1 items-center gap-3 border-t border-white/10 text-sm">
            <span className="flex-1">{product.name}</span>
            {product.low ? <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] text-on-accent">Stock bajo</span> : null}
            <span className="w-8 text-right font-mono">{product.units}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContentScreen() {
  const tiles = ["#EFEFEF", "#3A3A3A", "#FAFAFA", "#2A2A2A", "var(--accent)", "#BDBDBD", "#FAFAFA", "#3A3A3A", "transparent"];
  return (
    <div className="flex h-full flex-col rounded-2xl bg-[#1A1A1A] p-4 text-[#FAFAFA] sm:p-5">
      <div className="mb-3 flex items-center gap-2">
        <span className="size-7 rounded-full bg-accent" />
        <span className="flex-1 font-mono text-[11px]">@tumarca</span>
        <span className="rounded-full bg-[#FAFAFA] px-3 py-1 text-[11px] text-[#0A0A0A]">Seguir</span>
      </div>
      {/* Rows share the remaining height so the 3×3 feed always fits the device. */}
      <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-3 gap-1.5">
        {tiles.map((color, index) => (
          <span key={index} data-stagger style={{ ...stagger(index), background: color }} className="rounded-md border border-white/10" />
        ))}
      </div>
    </div>
  );
}

const screens: Record<PillarId, () => ReactNode> = {
  web: WebScreen,
  sistemas: SystemsScreen,
  contenido: ContentScreen,
};

export function JourneyScreen({ id }: { id: PillarId }) {
  const Screen = screens[id];
  return (
    <div className="journey-screen h-full p-3 sm:p-4">
      <Screen />
    </div>
  );
}
