import type { Metadata } from 'next';
import '@fontsource-variable/manrope';
import './globals.css';

export const metadata: Metadata = {
  title: 'Julián Santos — Ingeniero de software',
  description: 'Portafolio de Julián Santos, ingeniero de software full stack en Colombia. Proyectos web, aplicaciones móviles y experiencia en producción.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-CO"><body>{children}</body></html>;
}
