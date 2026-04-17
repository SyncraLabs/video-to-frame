'use client';

import { useEffect, useCallback, useState, useRef } from 'react';
import type { FrameData } from '@/hooks/useFrameExtractor';
import type { OutputFormat } from '@/app/app/page';
import { downloadSingleFrame } from '@/utils/download';

interface FrameViewerProps {
  frameIndex: number;
  frames: FrameData[];
  outputFormat: OutputFormat;
  videoName: string;
  onClose: () => void;
  onNavigate: (index: number) => void;
  onSelect: (index: number) => void;
  selectedFrames: Set<number>;
}

function formatTimestamp(t: number): string {
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  const ms = Math.floor((t % 1) * 10);
  return `${m}:${String(s).padStart(2, '0')}.${ms}`;
}

export default function FrameViewer({
  frameIndex,
  frames,
  outputFormat,
  videoName,
  onClose,
  onNavigate,
  onSelect,
  selectedFrames,
}: FrameViewerProps) {
  const baseName = videoName.replace(/\.[^.]+$/, '');
  const frame = frames[frameIndex];
  const hasPrev = frameIndex > 0;
  const hasNext = frameIndex < frames.length - 1;
  const isSelected = selectedFrames.has(frameIndex);

  // Zoom state
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: '50%', y: '50%' });
  const imgContainerRef = useRef<HTMLDivElement>(null);

  // Slideshow state
  const [slideshowActive, setSlideshowActive] = useState(false);
  const [slideshowSpeed, setSlideshowSpeed] = useState(1000); // ms per frame
  // Toast
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2000);
  };

  const goToPrev = useCallback(() => {
    if (hasPrev) { setZoomed(false); onNavigate(frameIndex - 1); }
  }, [hasPrev, frameIndex, onNavigate]);

  const goToNext = useCallback(() => {
    if (hasNext) { setZoomed(false); onNavigate(frameIndex + 1); }
  }, [hasNext, frameIndex, onNavigate]);

  // Copy to clipboard
  const copyToClipboard = useCallback(async () => {
    if (!frame) return;
    try {
      // Convert to PNG for clipboard (required format)
      let blobToCopy = frame.blob;
      if (frame.blob.type !== 'image/png') {
        const img = new Image();
        img.src = frame.url;
        await new Promise((r) => { img.onload = r; });
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        canvas.getContext('2d')!.drawImage(img, 0, 0);
        blobToCopy = await new Promise<Blob>((r) => canvas.toBlob((b) => r(b!), 'image/png'));
      }
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blobToCopy }),
      ]);
      showToast('Copiado al portapapeles');
    } catch {
      showToast('No se pudo copiar');
    }
  }, [frame]);

  // Slideshow
  useEffect(() => {
    if (!slideshowActive) return;
    const timer = setTimeout(() => {
      if (frameIndex < frames.length - 1) {
        setZoomed(false);
        onNavigate(frameIndex + 1);
      } else {
        setSlideshowActive(false);
      }
    }, slideshowSpeed);
    return () => clearTimeout(timer);
  }, [slideshowActive, frameIndex, frames.length, slideshowSpeed, onNavigate]);

  // Keyboard
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setSlideshowActive(false); onClose(); }
      if (e.key === 'ArrowLeft') { setSlideshowActive(false); goToPrev(); }
      if (e.key === 'ArrowRight') { setSlideshowActive(false); goToNext(); }
      if (e.key === ' ' || e.key === 's') {
        e.preventDefault();
        onSelect(frameIndex);
      }
      if (e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        downloadSingleFrame(frame, outputFormat, `${baseName}_fotograma_${frameIndex + 1}`);
        showToast('Descargando...');
      }
      if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        copyToClipboard();
      }
      if (e.key === 'z' || e.key === 'Z') {
        e.preventDefault();
        setZoomed((z) => !z);
      }
      if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        setSlideshowActive((a) => !a);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, goToPrev, goToNext, onSelect, frameIndex, frame, outputFormat, baseName, copyToClipboard]);

  // Zoom click position
  const handleZoomClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imgContainerRef.current) return;
    const rect = imgContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1) + '%';
    const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1) + '%';
    if (!zoomed) setZoomPos({ x, y });
    setZoomed((z) => !z);
  };

  if (!frame) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => { setSlideshowActive(false); onClose(); }}
    >
      <div
        className="glass-card max-w-6xl w-full max-h-[95vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Toast */}
        {toast && (
          <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 bg-purple-600/90 text-white text-sm font-medium px-4 py-2 rounded-xl toast-enter">
            {toast}
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/5">
          <div className="flex items-center gap-3">
            <h3 className="text-base font-semibold text-gray-200">
              Fotograma #{frameIndex + 1}
            </h3>
            <span className="text-xs text-gray-500">
              {frameIndex + 1} de {frames.length} · {formatTimestamp(frame.timestamp)}
            </span>
            {slideshowActive && (
              <span className="text-xs bg-purple-600/20 text-purple-400 px-2 py-0.5 rounded-full slideshow-active">
                Reproduciendo
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            {/* Slideshow toggle */}
            <div className="tooltip-container">
              <button
                onClick={() => setSlideshowActive((a) => !a)}
                className={`p-2 rounded-lg transition-all ${
                  slideshowActive
                    ? 'bg-purple-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {slideshowActive ? (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
                ) : (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                )}
              </button>
              <span className="tooltip">Slideshow (P)</span>
            </div>

            {/* Speed control (only when slideshow) */}
            {slideshowActive && (
              <select
                value={slideshowSpeed}
                onChange={(e) => setSlideshowSpeed(Number(e.target.value))}
                className="text-xs bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-gray-300 focus:outline-none"
              >
                <option value={250}>0.25s</option>
                <option value={500}>0.5s</option>
                <option value={1000}>1s</option>
                <option value={2000}>2s</option>
                <option value={3000}>3s</option>
              </select>
            )}

            {/* Zoom */}
            <div className="tooltip-container">
              <button
                onClick={() => setZoomed((z) => !z)}
                className={`p-2 rounded-lg transition-all ${
                  zoomed ? 'bg-purple-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </button>
              <span className="tooltip">Zoom (Z)</span>
            </div>

            {/* Copy to clipboard */}
            <div className="tooltip-container">
              <button
                onClick={copyToClipboard}
                className="p-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 transition-all"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
              </button>
              <span className="tooltip">Copiar (C)</span>
            </div>

            {/* Select toggle */}
            <div className="tooltip-container">
              <button
                onClick={() => onSelect(frameIndex)}
                className={`p-2 rounded-lg flex items-center gap-1.5 transition-all ${
                  isSelected
                    ? 'bg-purple-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                <svg className="w-4 h-4" fill={isSelected ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </button>
              <span className="tooltip">{isSelected ? 'Seleccionado' : 'Seleccionar'} (Espacio)</span>
            </div>

            {/* Download */}
            <div className="tooltip-container">
              <button
                onClick={() => {
                  downloadSingleFrame(frame, outputFormat, `${baseName}_fotograma_${frameIndex + 1}`);
                  showToast('Descargando...');
                }}
                className="glow-btn px-3 py-2 text-sm flex items-center gap-1.5"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
              <span className="tooltip">Descargar (D)</span>
            </div>

            {/* Close */}
            <button
              onClick={() => { setSlideshowActive(false); onClose(); }}
              className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Image with zoom */}
        <div className="flex-1 overflow-hidden flex items-center justify-center p-4 min-h-0">
          <div
            ref={imgContainerRef}
            className={`zoom-container max-w-full max-h-[70vh] rounded-lg ${zoomed ? 'zoomed' : ''}`}
            onClick={handleZoomClick}
            style={{ '--zoom-x': zoomPos.x, '--zoom-y': zoomPos.y } as React.CSSProperties}
          >
            <img
              src={frame.url}
              alt={`Fotograma ${frameIndex + 1}`}
              className="max-w-full max-h-[70vh] object-contain rounded-lg"
              draggable={false}
            />
          </div>
        </div>

        {/* Mini filmstrip */}
        <div className="px-4 pb-2">
          <div className="flex gap-1 overflow-x-auto py-2 scrollbar-thin">
            {frames.slice(Math.max(0, frameIndex - 8), Math.min(frames.length, frameIndex + 9)).map((f) => (
              <button
                key={f.index}
                onClick={() => { setZoomed(false); onNavigate(f.index); }}
                className={`flex-shrink-0 w-14 h-10 rounded overflow-hidden border-2 transition-all ${
                  f.index === frameIndex
                    ? 'border-purple-500 scale-110'
                    : selectedFrames.has(f.index)
                      ? 'border-purple-500/40 opacity-80'
                      : 'border-transparent opacity-50 hover:opacity-80'
                }`}
              >
                <img src={f.url} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between p-4 border-t border-white/5">
          <button
            onClick={() => { setSlideshowActive(false); goToPrev(); }}
            disabled={!hasPrev}
            className="glow-btn-outline px-4 py-2 text-sm flex items-center gap-1.5 disabled:opacity-30"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Anterior
          </button>

          <div className="flex items-center gap-2 text-[10px] text-gray-600 flex-wrap justify-center">
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">←→</kbd><span>navegar</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">Espacio</kbd><span>seleccionar</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">D</kbd><span>descargar</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">C</kbd><span>copiar</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">Z</kbd><span>zoom</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">P</kbd><span>play</span>
          </div>

          <button
            onClick={() => { setSlideshowActive(false); goToNext(); }}
            disabled={!hasNext}
            className="glow-btn-outline px-4 py-2 text-sm flex items-center gap-1.5 disabled:opacity-30"
          >
            Siguiente
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
