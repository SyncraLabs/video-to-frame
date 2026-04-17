'use client';

import { motion } from 'framer-motion';
import { Video, Brush, GraduationCap, Camera } from 'lucide-react';

const useCases = [
  {
    icon: Video,
    title: 'Editores de Video',
    description:
      'Extrae fotogramas clave para storyboards, thumbnails o referencias visuales de tus proyectos.',
  },
  {
    icon: Camera,
    title: 'Creadores de Contenido',
    description:
      'Captura el momento perfecto de tus videos para publicar en redes sociales como imagen.',
  },
  {
    icon: Brush,
    title: 'Disenadores Graficos',
    description:
      'Obtiene frames de referencia en alta calidad para composiciones y montajes visuales.',
  },
  {
    icon: GraduationCap,
    title: 'Educadores',
    description:
      'Extrae diapositivas o diagramas de presentaciones grabadas en video para material de estudio.',
  },
];

export default function UseCases() {
  return (
    <section className="py-24 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-4">
            Para Quien es Video to Frame
          </h2>
          <p className="text-gray-400 text-lg">
            Profesionales y creadores de todo tipo confian en nuestra
            herramienta.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card glass-card-hover p-6 text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mx-auto mb-5">
                  <Icon size={24} className="text-purple-400" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
