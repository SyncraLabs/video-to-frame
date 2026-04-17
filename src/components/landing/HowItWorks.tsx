'use client';

import { motion } from 'framer-motion';
import { Upload, Settings, Download } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    step: '01',
    title: 'Sube tu Video',
    description:
      'Arrastra y suelta o selecciona un archivo. Soporta MP4, MOV, AVI, WebM, MKV y OGG.',
  },
  {
    icon: Settings,
    step: '02',
    title: 'Configura la Extraccion',
    description:
      'Elige los FPS, el formato de salida (PNG/JPEG), la calidad y el rango temporal.',
  },
  {
    icon: Download,
    step: '03',
    title: 'Descarga tus Fotogramas',
    description:
      'Previsualiza, selecciona y descarga los fotogramas individualmente o como ZIP.',
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24 px-4 relative z-10">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-4">
            Como Funciona
          </h2>
          <p className="text-gray-400 text-lg">
            Tres pasos simples. Sin registro. Sin esperas.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative text-center"
              >
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-purple-500/30 to-transparent" />
                )}

                {/* Step number + icon */}
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="w-24 h-24 rounded-2xl bg-purple-500/5 border border-purple-500/20 flex items-center justify-center">
                    <Icon size={32} className="text-purple-400" />
                  </div>
                  <span className="absolute -top-3 -right-3 w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
