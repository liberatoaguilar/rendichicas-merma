import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Rendichicas | Monitor de merma",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header>
          <strong>
            Rendi<span>chicas</span>
          </strong>
          <small>Operaciones</small>
        </header>
        {children}
      </body>
    </html>
  );
}
