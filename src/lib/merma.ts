import fs from "fs";
import path from "path";

export type Registro = {
  fecha: string;
  estacion: string;
  inventarioInicial: number;
  entregas: number;
  ventas: number;
  inventarioFinal: number;
};

export const UMBRAL_PCT = 0.5;

export function calcularMerma(r: Registro): { litros: number; pct: number } {
  const litros =
    r.inventarioInicial + r.entregas - r.ventas - r.inventarioFinal;
  const pct = Math.round((litros / r.ventas) * 100 * 100) / 100;
  return { litros, pct };
}

export function totalPorEstacion(
  registros: Registro[]
): { estacion: string; litros: number }[] {
  const totales = new Map<string, number>();
  for (const r of registros) {
    totales.set(r.estacion, (totales.get(r.estacion) ?? 0) + calcularMerma(r).litros);
  }
  return [...totales].map(([estacion, litros]) => ({ estacion, litros }));
}

export function normalizarCodigo(codigo: string): string {
  return codigo.trim().toUpperCase();
}

export function leerNombres(): Record<string, string> {
  const archivo = path.join(process.cwd(), "data", "nombres.csv");
  const lineas = fs.readFileSync(archivo, "utf-8").split("\n");
  const nombres: Record<string, string> = {};
  for (const linea of lineas.slice(1)) {
    if (linea.trim() === "") continue;
    const campos = linea.split(",");
    nombres[normalizarCodigo(campos[0])] = campos[1].trim();
  }
  return nombres;
}

export function leerRegistros(): Registro[] {
  const archivo = path.join(process.cwd(), "data", "estaciones.csv");
  const lineas = fs.readFileSync(archivo, "utf-8").split("\n");
  const registros: Registro[] = [];
  for (const linea of lineas.slice(1)) {
    if (linea.trim() === "") continue;
    const campos = linea.split(",");
    registros.push({
      fecha: campos[0],
      estacion: normalizarCodigo(campos[1]),
      inventarioInicial: Number(campos[2]),
      entregas: Number(campos[3]),
      ventas: Number(campos[4]),
      inventarioFinal: Number(campos[5]),
    });
  }
  return registros;
}
