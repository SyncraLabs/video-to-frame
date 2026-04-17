'use client';

import { motion } from 'framer-motion';
import {
  Monitor,
  FileVideo,
  Archive,
  Gauge,
  Timer,
  Eye,
} from 'lucide-react';

const features = [
  {
    icon: Monitor,
    title: '100% en tu Navegador',
    description:
      'Tu video nunca sale de tu dispositivo. Todo el procesamiento ocurre localmente, garantizando total privacidad.',
    className: 'md:col-span-2 md:row-span-1',
  },
  {
    icon: FileVideo,
    title: 'Multiples Formatos',
    description:
      'Soporta MP4, MOV, AVI, WebM, MKV y OGG. Exporta en PNG o JPEG con control total de calidad.',
    className: 'md:col-span-1 md:row-span-1',
  },
  {
    icon: Archive,
    title: 'Descarga en Lote ZIP',
    description:
      'Descarga todos los fotogramas seleccionados como un archivo ZIP con un solo clic.',
    className: 'md:col-span-1 md:row-span-1',
  },
  {
    icon: Gauge,
    title: 'Control de FPS',
    description:
      'Extrae a 1, 2, 5, 10, 15, 24 o 30 FPS. Elige la frecuencia exacta que necesitas.',
    className: 'md:col-span-1 md:row-span-1',
  },
  {
    icon: Timer,
    title: 'Seleccion por Rango',
    description:
      'Define el segundo exacto de inicio y fin. Extrae solo la porcion del video que te interesa.',
    className: 'md:col-span-1 md:row-span-1',
  },
  {
    icon: Eye,
    title: 'Vista Previa Completa',
    description:
      'Visualiza cada fotograma en tamano completo con navegacion por teclado y zoom.',
    className: 'md:col-span-2 md:row-span-1',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function BentoGrid() {
  return (
    <section className="py-24 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-4">
            Todo lo que Necesitas
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Una herramienta completa para extraer fotogramas de video, sin
            registro, sin limites, sin costes ocultos.
          </p>
        </motion.div>

        {/* Bento grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className={`glass-card glass-card-hover p-6 sm:p-8 ${feature.className}`}
              >
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-5">
                  <Icon size={22} className="text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
