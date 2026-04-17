export interface ToolPage {
  slug: string;
  title: string;
  h1: string;
  description: string;
  format: string;
  useCase: string;
  intro: string;
  steps: string[];
  tips: string[];
  faq: { question: string; answer: string }[];
}

const formats = [
  { id: 'mp4', name: 'MP4', desc: 'El formato de video mas universal y compatible.' },
  { id: 'mov', name: 'MOV', desc: 'Formato nativo de Apple, ideal para edicion profesional.' },
  { id: 'avi', name: 'AVI', desc: 'Formato clasico de Windows con alta compatibilidad.' },
  { id: 'webm', name: 'WebM', desc: 'Formato optimizado para la web, ligero y eficiente.' },
  { id: 'mkv', name: 'MKV', desc: 'Contenedor versatil que soporta multiples pistas.' },
  { id: 'gif', name: 'GIF', desc: 'Formato de imagen animada, ideal para secuencias cortas.' },
];

const useCases = [
  { id: 'fotogramas', name: 'fotogramas', action: 'extraer fotogramas', desc: 'Extrae imagenes individuales cuadro a cuadro de tu video.' },
  { id: 'capturas', name: 'capturas de pantalla', action: 'capturar pantallas', desc: 'Obtiene capturas de alta calidad de cualquier momento del video.' },
  { id: 'thumbnails', name: 'thumbnails', action: 'crear thumbnails', desc: 'Genera miniaturas profesionales para tus videos de YouTube o redes sociales.' },
  { id: 'storyboard', name: 'storyboard', action: 'crear storyboard', desc: 'Crea secuencias visuales para planificar y revisar tu contenido audiovisual.' },
  { id: 'analisis', name: 'analisis de video', action: 'analizar video', desc: 'Examina cada cuadro para analisis de movimiento, deportes o investigacion.' },
  { id: 'timelapse', name: 'timelapse', action: 'crear timelapse', desc: 'Extrae fotogramas a intervalos regulares para composiciones timelapse.' },
];

export function getAllToolPages(): ToolPage[] {
  const pages: ToolPage[] = [];

  for (const format of formats) {
    for (const useCase of useCases) {
      const slug = `${format.id}-${useCase.id}-extractor`;
      pages.push({
        slug,
        title: `Extractor de ${useCase.name} de ${format.name} Online Gratis`,
        h1: `Extrae ${useCase.name} de ${format.name}`,
        description: `${useCase.desc} Herramienta online gratuita para ${useCase.action} de archivos ${format.name}. Sin instalacion, 100% en tu navegador.`,
        format: format.name,
        useCase: useCase.name,
        intro: `¿Necesitas ${useCase.action} de un archivo ${format.name}? Video to Frame te permite hacerlo gratis, directamente en tu navegador. ${format.desc} ${useCase.desc}`,
        steps: [
          `Abre la herramienta de Video to Frame`,
          `Sube tu archivo ${format.name} arrastrando o seleccionando`,
          `Configura los FPS, rango temporal y formato de salida`,
          `Haz clic en "Extraer Fotogramas"`,
          `Selecciona y descarga los ${useCase.name} que necesites`,
        ],
        tips: [
          `Usa 1 FPS para un resumen general de tu video ${format.name}`,
          `Selecciona PNG para maxima calidad de los ${useCase.name}`,
          `Usa la seleccion de rango para enfocarte en la parte importante`,
          `Descarga en ZIP para obtener todos los ${useCase.name} de una vez`,
        ],
        faq: [
          {
            question: `¿Puedo ${useCase.action} de un archivo ${format.name} gratis?`,
            answer: `Si, Video to Frame es completamente gratuito y sin limites para ${useCase.action} de archivos ${format.name}.`,
          },
          {
            question: `¿Mis archivos ${format.name} son privados?`,
            answer: `Si. Todo el procesamiento ocurre en tu navegador. Tu archivo ${format.name} nunca se sube a ningun servidor.`,
          },
          {
            question: `¿Que calidad tienen los ${useCase.name} extraidos?`,
            answer: `Los ${useCase.name} mantienen la resolucion original de tu video ${format.name}. Puedes elegir PNG (sin perdida) o JPEG (comprimido).`,
          },
        ],
      });
    }
  }

  return pages;
}

export function getToolPageBySlug(slug: string): ToolPage | undefined {
  return getAllToolPages().find((p) => p.slug === slug);
}
