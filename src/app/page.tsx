import { calcularMerma, leerNombres, leerRegistros, totalPorEstacion, UMBRAL_PCT } from "@/lib/merma";

export default function Page() {
  const registros = leerRegistros();
  const nombres = leerNombres();
  const fechas = [...new Set(registros.map((r) => r.fecha))];

  return (
    <main>
      <h1>Monitor de merma</h1>
      <p>Umbral de alerta: {UMBRAL_PCT}%</p>
      {fechas.map((fecha) => (
        <section key={fecha}>
          <h2>{fecha}</h2>
          <table>
            <thead>
              <tr>
                <th>Estacion</th>
                <th>Merma (L)</th>
                <th>Merma (%)</th>
              </tr>
            </thead>
            <tbody>
              {registros
                .filter((r) => r.fecha === fecha)
                .map((r, i) => {
                  const m = calcularMerma(r);
                  return (
                    <tr key={i} className={m.pct > UMBRAL_PCT ? "alerta" : ""}>
                      <td>{nombres[r.estacion] ?? r.estacion}</td>
                      <td>{m.litros}</td>
                      <td>{m.pct.toFixed(2)}</td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </section>
      ))}
      <section>
        <h2>Total por estacion</h2>
        <table>
          <thead>
            <tr>
              <th>Estacion</th>
              <th>Merma total (L)</th>
            </tr>
          </thead>
          <tbody>
            {totalPorEstacion(registros).map((t) => (
              <tr key={t.estacion}>
                <td>{nombres[t.estacion] ?? t.estacion}</td>
                <td>{t.litros}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
