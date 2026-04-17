'use client';

import type { VideoInfo, OutputFormat } from '@/app/app/page';

interface ExtractionControlsProps {
  videoInfo: VideoInfo;
  extractionFps: number;
  setExtractionFps: (fps: number) => void;
  outputFormat: OutputFormat;
  setOutputFormat: (format: OutputFormat) => void;
  jpegQuality: number;
  setJpegQuality: (q: number) => void;
  rangeStart: number;
  setRangeStart: (t: number) => void;
  rangeEnd: number;
  setRangeEnd: (t: number) => void;
  onExtract: () => void;
  extracting: boolean;
}

const FPS_PRESETS = [
  { label: '1 FPS', value: 1 },
  { label: '2 FPS', value: 2 },
  { label: '5 FPS', value: 5 },
  { label: '10 FPS', value: 10 },
  { label: '15 FPS', value: 15 },
  { label: '24 FPS', value: 24 },
  { label: '30 FPS', value: 30 },
];

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 10);
  return `${m}:${String(s).padStart(2, '0')}.${ms}`;
}

export default function ExtractionControls({
  videoInfo,
  extractionFps,
  setExtractionFps,
  outputFormat,
  setOutputFormat,
  jpegQuality,
  setJpegQuality,
  rangeStart,
  setRangeStart,
  rangeEnd,
  setRangeEnd,
  onExtract,
  extracting,
}: ExtractionControlsProps) {
  const rangeDuration = rangeEnd - rangeStart;
  const estimatedFrames = Math.max(1, Math.round(rangeDuration * extractionFps));

  return (
    <div className="glass-card p-5 space-y-5">
      <h2 className="text-lg font-semibold text-gray-200">Opciones de Extraccion</h2>

      {/* Time range */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-gray-400">
          Rango del video
        </label>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-purple-400 font-mono text-xs bg-purple-500/10 px-2 py-1 rounded">
            {formatTime(rangeStart)}
          </span>
          <span className="text-gray-600">hasta</span>
          <span className="text-purple-400 font-mono text-xs bg-purple-500/10 px-2 py-1 rounded">
            {formatTime(rangeEnd)}
          </span>
          <span className="text-gray-600 text-xs">
            ({formatTime(rangeDuration)})
          </span>
        </div>

        {/* Dual range - start */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-gray-500">
            <span>Inicio</span>
            <span>{formatTime(rangeStart)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={videoInfo.duration}
            step={0.1}
            value={rangeStart}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (v < rangeEnd - 0.1) setRangeStart(v);
            }}
            className="w-full"
            disabled={extracting}
          />
        </div>

        {/* Dual range - end */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-gray-500">
            <span>Fin</span>
            <span>{formatTime(rangeEnd)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={videoInfo.duration}
            step={0.1}
            value={rangeEnd}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (v > rangeStart + 0.1) setRangeEnd(v);
            }}
            className="w-full"
            disabled={extracting}
          />
        </div>

        {/* Quick buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => { setRangeStart(0); setRangeEnd(videoInfo.duration); }}
            className="text-xs px-2 py-1 rounded bg-white/5 text-gray-400 hover:bg-white/10 transition-colors"
            disabled={extracting}
          >
            Todo el video
          </button>
          <button
            onClick={() => { setRangeStart(0); setRangeEnd(Math.min(10, videoInfo.duration)); }}
            className="text-xs px-2 py-1 rounded bg-white/5 text-gray-400 hover:bg-white/10 transition-colors"
            disabled={extracting}
          >
            Primeros 10s
          </button>
          <button
            onClick={() => { setRangeStart(Math.max(0, videoInfo.duration - 10)); setRangeEnd(videoInfo.duration); }}
            className="text-xs px-2 py-1 rounded bg-white/5 text-gray-400 hover:bg-white/10 transition-colors"
            disabled={extracting}
          >
            Ultimos 10s
          </button>
        </div>
      </div>

      {/* FPS selection */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400">
          Fotogramas por segundo (FPS)
        </label>
        <div className="flex flex-wrap gap-2">
          {FPS_PRESETS.map((preset) => (
            <button
              key={preset.value}
              onClick={() => setExtractionFps(preset.value)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                extractionFps === preset.value
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-gray-200'
              }`}
              disabled={extracting}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Output format */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-400">Formato de salida</label>
        <div className="flex gap-3">
          <button
            onClick={() => setOutputFormat('png')}
            className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
              outputFormat === 'png'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
            disabled={extracting}
          >
            PNG (Alta calidad)
          </button>
          <button
            onClick={() => setOutputFormat('jpeg')}
            className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
              outputFormat === 'jpeg'
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20'
                : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
            disabled={extracting}
          >
            JPEG (Menor tamano)
          </button>
        </div>
      </div>

      {/* JPEG quality slider */}
      {outputFormat === 'jpeg' && (
        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-gray-400">Calidad JPEG</label>
            <span className="text-sm font-semibold text-purple-400">{jpegQuality}%</span>
          </div>
          <input
            type="range"
            min={10}
            max={100}
            step={5}
            value={jpegQuality}
            onChange={(e) => setJpegQuality(Number(e.target.value))}
            className="w-full"
            disabled={extracting}
          />
        </div>
      )}

      {/* Estimated frames */}
      <div className="rounded-lg bg-purple-500/10 border border-purple-500/20 p-3">
        <p className="text-sm text-purple-300">
          <span className="font-semibold">~{estimatedFrames}</span> fotogramas estimados
          <span className="text-xs text-purple-400/70 ml-2">
            ({formatTime(rangeDuration)} a {extractionFps} fps)
          </span>
        </p>
      </div>

      {/* Extract button */}
      <button
        onClick={onExtract}
        disabled={extracting}
        className="glow-btn w-full py-3.5 text-base flex items-center justify-center gap-2"
      >
        {extracting ? (
          <>
            <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            Extrayendo fotogramas...
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Extraer Fotogramas
          </>
        )}
      </button>
    </div>
  );
}
