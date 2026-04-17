'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Film, Image, Download, Sparkles, ChevronDown } from 'lucide-react';

const floatingIcons = [
  { Icon: Film, x: '10%', y: '20%', delay: 0, size: 28 },
  { Icon: Image, x: '85%', y: '15%', delay: 0.5, size: 24 },
  { Icon: Download, x: '90%', y: '65%', delay: 1, size: 26 },
  { Icon: Film, x: '5%', y: '70%', delay: 1.5, size: 22 },
];

export default function Hero() {
  const headline = 'Extrae Fotogramas de Cualquier Video';
  const words = headline.split(' ');

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Floating icons */}
      {floatingIcons.map(({ Icon, x, y, delay, size }, i) => (
        <motion.div
          key={i}
          className="absolute text-purple-500/20 hidden lg:block"
          style={{ left: x, top: y }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 5, -5, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            delay,
            ease: 'easeInOut',
          }}
        >
          <Icon size={size} />
        </motion.div>
      ))}

      <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/20 bg-purple-500/5 mb-8"
        >
          <Sparkles size={14} className="text-purple-400" />
          <span className="text-sm text-purple-300">
            100% Gratis y Privado
          </span>
        </motion.div>

        {/* Animated headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.1 + i * 0.08,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="inline-block mr-[0.3em] gradient-text"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10"
        >
          Sube tu video, configura los FPS, y descarga los fotogramas en PNG o
          JPEG. Todo el procesamiento ocurre en tu navegador &mdash; tus
          archivos nunca salen de tu ordenador.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/app"
            className="glow-btn px-8 py-4 text-base rounded-xl inline-flex items-center justify-center gap-2"
          >
            <Film size={18} />
            Empezar a Extraer
          </Link>
          <a
            href="#como-funciona"
            className="glow-btn-outline px-8 py-4 text-base rounded-xl inline-flex items-center justify-center gap-2"
          >
            Ver Como Funciona
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { value: '100%', label: 'Privado' },
            { value: '0€', label: 'Siempre Gratis' },
            { value: '6+', label: 'Formatos' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold gradient-text">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown size={24} className="text-gray-600" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
