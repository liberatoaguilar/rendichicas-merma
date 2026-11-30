# Rendichicas | Monitor de merma

Aplicacion interna que muestra la merma diaria de combustible por estacion.

## Correr

Requiere Node 22.12 o mas nuevo.

```
npm install
npm run dev
```

Abrir http://localhost:3000.

## Pruebas

```
npm test
```

## Datos

- `data/estaciones.csv`: inventarios, entregas y ventas diarias por estacion.
- `data/nombres.csv`: nombre de cada estacion.

Definiciones:

- `merma_l = inventario_inicial_l + entregas_l - ventas_l - inventario_final_l`
- `merma_pct = merma_l / ventas_l x 100`, con 2 decimales
- Alerta: `merma_pct` mayor al umbral

## Flujo de trabajo

`main` es lo que esta en produccion, no se trabaja directo en `main`.
El trabajo en curso vive en `dev`: las ramas nuevas salen de `dev` y regresan a `dev` por pull request.
Antes de entregar, `npm test` y `npm run build` deben pasar.
