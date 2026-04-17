import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Herramienta | Video to Frame - Extractor de Fotogramas',
  description: 'Sube tu video y extrae todos los fotogramas. Descarga en alta calidad PNG, JPEG o como ZIP. 100% en tu navegador, sin subir archivos a ningun servidor.',
  alternates: {
    canonical: '/app',
  },
};

export default function ToolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
