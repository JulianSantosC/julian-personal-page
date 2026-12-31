import type { Metadata } from 'next';
import '@fontsource-variable/manrope';
import './globals.css';

export const metadata: Metadata = {
  title: 'Julián Santos — Desarrollador de software',
  description: 'Portafolio de Julián Santos, desarrollador de software full stack en Colombia. Desarrollo web y móvil, mantenimiento de aplicaciones empresariales y soporte en producción.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-CO"><body>{children}</body></html>;
}
