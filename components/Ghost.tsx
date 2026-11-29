"use client";
import type { ReactNode } from "react";

/** Cursor de Nexa (flecha + etiqueta "Nexa"): recorre la demo y "toca".
 *  Se repite en bucle y se esconde mientras la persona usa la demo. */
export default function Ghost({ children, ms = 8000 }: { children: ReactNode; ms?: number }) {
  const st = { animationDuration: `${ms}ms`, animationIterationCount: "infinite" };
  return (
    <div className="svc__ghosted">
      {children}
      <span className="svc__ghost" style={st} aria-hidden>
        <svg className="svc__ghost-arrow" width="16" height="18" viewBox="0 0 16 18"><path d="M1 1l13 7.2-5.6 1.4L5.5 16 1 1z" fill="#4c8dff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" /></svg>
        <em>Nexa</em>
      </span>
    </div>
  );
}
