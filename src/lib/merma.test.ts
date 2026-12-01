import { describe, expect, it } from "vitest";
import { calcularMerma, normalizarCodigo, totalPorEstacion } from "./merma";

describe("calcularMerma", () => {
  it("calcula litros y porcentaje de una estacion con merma baja", () => {
    const r = calcularMerma({
      fecha: "2026-11-27",
      estacion: "EST-01",
      inventarioInicial: 42000,
      entregas: 0,
      ventas: 15200,
      inventarioFinal: 26785,
    });
    expect(r.litros).toBe(15);
    expect(r.pct).toBe(0.1);
  });

  it("calcula litros y porcentaje de una estacion sobre el umbral", () => {
    const r = calcularMerma({
      fecha: "2026-11-27",
      estacion: "EST-03",
      inventarioInicial: 45000,
      entregas: 0,
      ventas: 11900,
      inventarioFinal: 33026,
    });
    expect(r.litros).toBe(74);
    expect(r.pct).toBe(0.62);
  });
});

describe("normalizarCodigo", () => {
  it("quita espacios y pasa a mayusculas", () => {
    expect(normalizarCodigo("est-05 ")).toBe("EST-05");
  });
});

describe("totalPorEstacion", () => {
  it("suma la merma de cada estacion en orden de aparicion", () => {
    const registros = [
      { fecha: "2026-11-27", estacion: "EST-01", inventarioInicial: 1000, entregas: 0, ventas: 500, inventarioFinal: 490 },
      { fecha: "2026-11-27", estacion: "EST-02", inventarioInicial: 2000, entregas: 0, ventas: 800, inventarioFinal: 1180 },
      { fecha: "2026-11-28", estacion: "EST-01", inventarioInicial: 490, entregas: 100, ventas: 300, inventarioFinal: 280 },
      { fecha: "2026-11-28", estacion: "EST-02", inventarioInicial: 1180, entregas: 0, ventas: 400, inventarioFinal: 770 },
    ];
    expect(totalPorEstacion(registros)).toEqual([
      { estacion: "EST-01", litros: 20 },
      { estacion: "EST-02", litros: 30 },
    ]);
  });
});
