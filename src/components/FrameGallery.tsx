'use client';

import { useState, useCallback, useMemo } from 'react';
import type { FrameData } from '@/hooks/useFrameExtractor';
import type { OutputFormat } from '@/app/app/page';
import { downloadSingleFrame, downloadFramesAsZip } from '@/utils/download';

interface FrameGalleryProps {
  frames: FrameData[];
  selectedFrames: Set<number>;
  onSelectFrame: (index: number) => void;
  onSelectAll: () => void;
  onSelectRange: (from: number, to: number) => void;
  onViewFrame: (index: number) => void;
  outputFormat: OutputFormat;
  videoName: string;
}

type GridSize = 'small' | 'medium' | 'large';

const GRID_CLASSES: Record<GridSize, string> = {
  small: 'grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8',
  medium: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5',
  large: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
};

function formatTimestamp(t: number): string {
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  const ms = Math.floor((t % 1) * 10);
  return `${m}:${String(s).padStart(2, '0')}.${ms}`;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function FrameGallery({
  frames,
  selectedFrames,
  onSelectFrame,
  onSelectAll,
  onSelectRange,
  onViewFrame,
  outputFormat,
  videoName,
}: FrameGalleryProps) {
  const [gridSize, setGridSize] = useState<GridSize>('medium');
  const [downloading, setDownloading] = useState(false);
  const [downloadingType, setDownloadingType] = useState<'all' | 'selected' | null>(null);
  const [rangeFrom, setRangeFrom] = useState(0);
  const [rangeTo, setRangeTo] = useState(frames.length - 1);
  const [showRangeSelector, setShowRangeSelector] = useState(false);

  const allSelected = selectedFrames.size === frames.length;
  const someSelected = selectedFrames.size > 0;
  const baseName = videoName.replace(/\.[^.]+$/, '');

  // Stats
  const stats = useMemo(() => {
    const totalSize = frames.reduce((sum, f) => sum + f.blob.size, 0);
    const selectedSize = frames
      .filter((_, i) => selectedFrames.has(i))
      .reduce((sum, f) => sum + f.blob.size, 0);
    const avgSize = frames.length > 0 ? totalSize / frames.length : 0;
    return { totalSize, selectedSize, avgSize };
  }, [frames, selectedFrames]);

  const handleDownloadSelected = useCallback(async () => {
    if (selectedFrames.size === 0) return;
    setDownloading(true);
    setDownloadingType('selected');
    try {
      const selectedList = frames.filter((_, i) => selectedFrames.has(i));
      await downloadFramesAsZip(selectedList, outputFormat, baseName + '_seleccionados');
    } finally {
      setDownloading(false);
      setDownloadingType(null);
    }
  }, [frames, selectedFrames, outputFormat, baseName]);

  const handleDownloadAll = useCallback(async () => {
    setDownloading(true);
    setDownloadingType('all');
    try {
      await downloadFramesAsZip(frames, outputFormat, baseName + '_todos');
    } finally {
      setDownloading(false);
      setDownloadingType(null);
    }
  }, [frames, outputFormat, baseName]);

  const handleApplyRange = () => {
    const from = Math.min(rangeFrom, rangeTo);
    const to = Math.max(rangeFrom, rangeTo);
    onSelectRange(from, to);
    setShowRangeSelector(false);
  };

  return (
    <div className="glass-card p-5 space-y-4 animate-fade-in">
      {/* Top bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-200">
            Fotogramas Extraidos
          </h2>
          <div className="flex items-center gap-3 mt-1">
            <p className="text-sm text-gray-400">
              {frames.length} fotogramas
              {someSelected && (
                <span className="text-purple-400 ml-1">
                  ({selectedFrames.size} seleccionados)
                </span>
              )}
            </p>
            <span className="text-xs text-gray-600">·</span>
            <p className="text-xs text-gray-500">
              Total: {formatSize(stats.totalSize)}
            </p>
            <span className="text-xs text-gray-600">·</span>
            <p className="text-xs text-gray-500">
              ~{formatSize(stats.avgSize)}/frame
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {/* Grid size */}
          <div className="flex rounded-lg overflow-hidden border border-white/10">
            {(['small', 'medium', 'large'] as GridSize[]).map((size) => (
              <button
                key={size}
                onClick={() => setGridSize(size)}
                className={`px-2.5 py-1.5 text-xs transition-all ${
                  gridSize === size
                    ? 'bg-purple-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {size === 'small' ? 'S' : size === 'medium' ? 'M' : 'L'}
              </button>
            ))}
          </div>

          <button onClick={onSelectAll} className="glow-btn-outline px-3 py-1.5 text-xs">
            {allSelected ? 'Deseleccionar todo' : 'Seleccionar todo'}
          </button>

          <button
            onClick={() => setShowRangeSelector(!showRangeSelector)}
            className={`glow-btn-outline px-3 py-1.5 text-xs ${showRangeSelector ? 'bg-purple-600/20 border-purple-500' : ''}`}
          >
            Seleccionar rango
          </button>

          {/* Download all */}
          <button
            onClick={handleDownloadAll}
            disabled={downloading}
            className="glow-btn px-3 py-1.5 text-xs flex items-center gap-1.5"
          >
            {downloadingType === 'all' ? (
              <div className="w-3 h-3 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            ) : (
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            )}
            Todos ZIP
          </button>
        </div>
      </div>

      {/* Range selector */}
      {showRangeSelector && (
        <div className="rounded-xl bg-purple-500/5 border border-purple-500/20 p-4 space-y-3 animate-fade-in">
          <p className="text-sm text-gray-300 font-medium">Seleccionar rango de fotogramas</p>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <label className="text-xs text-gray-500">Desde:</label>
              <input
                type="number"
                min={1}
                max={frames.length}
                value={rangeFrom + 1}
                onChange={(e) => setRangeFrom(Math.max(0, Math.min(frames.length - 1, Number(e.target.value) - 1)))}
                className="w-20 px-2 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-200 text-sm focus:outline-none focus:border-purple-500/50"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs text-gray-500">Hasta:</label>
              <input
                type="number"
                min={1}
                max={frames.length}
                value={rangeTo + 1}
                onChange={(e) => setRangeTo(Math.max(0, Math.min(frames.length - 1, Number(e.target.value) - 1)))}
                className="w-20 px-2 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-200 text-sm focus:outline-none focus:border-purple-500/50"
              />
            </div>
            <button onClick={handleApplyRange} className="glow-btn px-4 py-1.5 text-sm">
              Aplicar
            </button>
            <span className="text-xs text-gray-500">
              {Math.abs(rangeTo - rangeFrom) + 1} fotogramas
            </span>
          </div>

          {/* Visual range slider */}
          <div className="space-y-1">
            <div className="relative h-10 bg-white/5 rounded-lg overflow-hidden">
              <div className="flex h-full">
                {frames.filter((_, i) => i % Math.max(1, Math.floor(frames.length / 50)) === 0).map((frame, i) => (
                  <div
                    key={i}
                    className="h-full flex-1 min-w-0"
                    style={{
                      backgroundImage: `url(${frame.url})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      opacity: 0.4,
                    }}
                  />
                ))}
              </div>
              <div
                className="absolute top-0 bottom-0 bg-purple-500/30 border-l-2 border-r-2 border-purple-400"
                style={{
                  left: `${(Math.min(rangeFrom, rangeTo) / Math.max(1, frames.length - 1)) * 100}%`,
                  right: `${100 - ((Math.max(rangeFrom, rangeTo) / Math.max(1, frames.length - 1)) * 100)}%`,
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Frame grid */}
      <div className={`grid gap-2 ${GRID_CLASSES[gridSize]}`}>
        {frames.map((frame, index) => (
          <div
            key={index}
            className={`frame-item group ${selectedFrames.has(index) ? 'selected' : ''}`}
            style={{ animationDelay: `${Math.min(index * 15, 400)}ms` }}
          >
            <div className="aspect-video bg-black/30">
              <img
                src={frame.url}
                alt={`Fotograma ${index + 1}`}
                loading="lazy"
                onClick={() => onViewFrame(index)}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            {/* Checkbox */}
            <div className="absolute top-1.5 left-1.5 z-10">
              <input
                type="checkbox"
                className="custom-checkbox"
                checked={selectedFrames.has(index)}
                onChange={(e) => {
                  e.stopPropagation();
                  onSelectFrame(index);
                }}
              />
            </div>

            {/* Frame info */}
            <div className="absolute bottom-1 left-1.5 right-1.5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <span className="text-[10px] text-white/80 font-mono bg-black/50 px-1.5 py-0.5 rounded">
                #{index + 1} · {formatTimestamp(frame.timestamp)}
              </span>
              <span className="text-[10px] text-white/60 font-mono bg-black/50 px-1.5 py-0.5 rounded">
                {formatSize(frame.blob.size)}
              </span>
            </div>

            {/* Download button */}
            <button
              className="absolute top-1.5 right-1.5 p-1.5 rounded bg-black/50 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-purple-600/80 z-10"
              onClick={(e) => {
                e.stopPropagation();
                downloadSingleFrame(frame, outputFormat, `${baseName}_fotograma_${index + 1}`);
              }}
              title="Descargar fotograma"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {/* Floating selection bar */}
      {someSelected && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 animate-slide-up">
          <div className="glass-card px-5 py-3 flex items-center gap-4 shadow-2xl shadow-purple-500/10 border-purple-500/30">
            {/* Count badge */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-sm font-bold text-white">
                {selectedFrames.size}
              </div>
              <div className="text-sm">
                <p className="text-gray-300 font-medium leading-tight">seleccionados</p>
                <p className="text-[11px] text-gray-500">{formatSize(stats.selectedSize)}</p>
              </div>
            </div>

            <div className="w-px h-8 bg-white/10" />

            {/* Actions */}
            <button
              onClick={handleDownloadSelected}
              disabled={downloading}
              className="glow-btn px-4 py-2 text-sm flex items-center gap-2"
            >
              {downloadingType === 'selected' ? (
                <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              )}
              Descargar ZIP
            </button>

            <button
              onClick={onSelectAll}
              className="text-xs text-gray-500 hover:text-red-400 transition-colors px-2 py-1 rounded hover:bg-red-500/10"
              title="Limpiar seleccion"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
