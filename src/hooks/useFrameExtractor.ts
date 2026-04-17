'use client';

import { useState, useCallback, useRef } from 'react';
import { useFfmpegExtractor } from './useFfmpegExtractor';

export interface FrameData {
  index: number;
  blob: Blob;
  url: string;
  timestamp: number;
}

export interface ExtractionOptions {
  fps: number;
  format: 'png' | 'jpeg';
  jpegQuality: number;
  startTime?: number;
  endTime?: number;
}

export type ExtractionBackend = 'canvas' | 'ffmpeg';

/**
 * Extracts frames. Tries Canvas API first (fast, native codecs).
 * Falls back to ffmpeg.wasm automatically when the browser can't decode
 * (e.g. HEVC/H.265 iPhone videos on Chrome/Windows).
 */
export function useFrameExtractor() {
  const [extracting, setExtracting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [backend, setBackend] = useState<ExtractionBackend>('canvas');
  const abortRef = useRef(false);
  const ffmpeg = useFfmpegExtractor();

  const abort = useCallback(() => {
    abortRef.current = true;
  }, []);

  const extractFrames = useCallback(
    async (
      source: string | HTMLVideoElement,
      options: ExtractionOptions,
      fileFallback?: File
    ): Promise<FrameData[]> => {
      abortRef.current = false;
      setExtracting(true);
      setProgress(0);
      setBackend('canvas');

      try {
        // --- First attempt: Canvas API ---
        try {
          return await extractViaCanvas(source, options, abortRef, setProgress);
        } catch (err) {
          const needsFallback = shouldFallback(err);
          if (!needsFallback || !fileFallback) throw err;

          console.warn('Canvas decode failed, falling back to ffmpeg.wasm:', err);
          setBackend('ffmpeg');
          setProgress(0);
        }

        // --- Fallback: ffmpeg.wasm ---
        return await ffmpeg.extractFrames(
          fileFallback!,
          options,
          (pct) => setProgress(pct),
          abortRef
        );
      } catch (err) {
        console.error('Error extrayendo fotogramas:', err);
        const msg = err instanceof Error ? err.message : 'Error desconocido';
        if (typeof window !== 'undefined') {
          window.alert(`Error extrayendo fotogramas:\n${msg}`);
        }
        return [];
      } finally {
        setExtracting(false);
        setProgress(100);
      }
    },
    [ffmpeg]
  );

  return {
    extracting,
    progress,
    backend,
    extractFrames,
    abort,
  };
}

function shouldFallback(err: unknown): boolean {
  if (!(err instanceof Error)) return true;
  const m = err.message.toLowerCase();
  return (
    m.includes('timeout') ||
    m.includes('decodificar') ||
    m.includes('codec') ||
    m.includes('dimensiones 0') ||
    m.includes('canvas vacío') ||
    m.includes('no se pudo cargar')
  );
}

async function extractViaCanvas(
  source: string | HTMLVideoElement,
  options: ExtractionOptions,
  abortRef: React.MutableRefObject<boolean>,
  setProgress: (n: number) => void
): Promise<FrameData[]> {
  const frames: FrameData[] = [];
  let ownedVideo: HTMLVideoElement | null = null;
  let video: HTMLVideoElement;

  if (typeof source === 'string') {
    video = document.createElement('video');
    ownedVideo = video;
    video.muted = true;
    video.preload = 'auto';
    video.playsInline = true;

    await new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(
        () => reject(new Error('Timeout cargando el video (15s)')),
        15000
      );
      const done = () => {
        clearTimeout(timeout);
        resolve();
      };
      video.onloadeddata = done;
      video.oncanplay = done;
      video.onerror = () => {
        clearTimeout(timeout);
        reject(new Error(describeMediaError(video)));
      };
      video.src = source;
      video.load();
    });
  } else {
    video = source;
    if (video.readyState < 2) {
      await new Promise<void>((resolve, reject) => {
        const timeout = setTimeout(
          () => reject(new Error('Timeout esperando datos del video (15s)')),
          15000
        );
        const done = () => {
          clearTimeout(timeout);
          video.removeEventListener('loadeddata', done);
          video.removeEventListener('canplay', done);
          video.removeEventListener('error', onErr);
          resolve();
        };
        const onErr = () => {
          clearTimeout(timeout);
          reject(new Error(describeMediaError(video)));
        };
        video.addEventListener('loadeddata', done);
        video.addEventListener('canplay', done);
        video.addEventListener('error', onErr);
      });
    }
    video.pause();
  }

  const duration = video.duration;
  const videoWidth = video.videoWidth;
  const videoHeight = video.videoHeight;

  if (!videoWidth || !videoHeight) {
    throw new Error(
      'El navegador no pudo decodificar este video (dimensiones 0).'
    );
  }

  const startTime = options.startTime ?? 0;
  const endTime = options.endTime ?? duration;
  const interval = options.fps > 0 ? 1 / options.fps : 1 / 30;

  const timestamps: number[] = [];
  for (let t = startTime; t < endTime; t += interval) {
    timestamps.push(t);
  }
  if (
    timestamps.length === 0 ||
    endTime - timestamps[timestamps.length - 1] > interval * 0.5
  ) {
    timestamps.push(Math.min(endTime, duration - 0.01));
  }

  const canvas = document.createElement('canvas');
  canvas.width = videoWidth;
  canvas.height = videoHeight;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;

  const mimeType = options.format === 'png' ? 'image/png' : 'image/jpeg';
  const quality = options.format === 'jpeg' ? options.jpegQuality : undefined;

  for (let i = 0; i < timestamps.length; i++) {
    if (abortRef.current) break;

    const timestamp = timestamps[i];

    await seekTo(video, timestamp);
    ctx.drawImage(video, 0, 0, videoWidth, videoHeight);

    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob((b) => resolve(b), mimeType, quality);
    });

    if (!blob) {
      throw new Error('No se pudo generar el fotograma (canvas vacío).');
    }

    const url = URL.createObjectURL(blob);

    frames.push({ index: i, blob, url, timestamp });

    setProgress(Math.round(((i + 1) / timestamps.length) * 100));
  }

  if (ownedVideo) {
    ownedVideo.src = '';
    ownedVideo.load();
  }

  return frames;
}

function describeMediaError(video: HTMLVideoElement): string {
  const err = video.error;
  if (!err) return 'No se pudo cargar el video (error desconocido)';
  const codes: Record<number, string> = {
    1: 'Carga abortada',
    2: 'Error de red',
    3: 'Error al decodificar (codec no soportado por el navegador)',
    4: 'Formato de video no soportado por el navegador',
  };
  const codeMsg = codes[err.code] ?? `Código ${err.code}`;
  return `No se pudo cargar el video: ${codeMsg}${err.message ? ` — ${err.message}` : ''}`;
}

function seekTo(video: HTMLVideoElement, time: number): Promise<void> {
  return new Promise((resolve, reject) => {
    if (Math.abs(video.currentTime - time) < 0.01) {
      resolve();
      return;
    }
    const timeout = setTimeout(() => {
      video.removeEventListener('seeked', onSeeked);
      reject(new Error(`Timeout al buscar el tiempo ${time.toFixed(2)}s`));
    }, 10000);
    const onSeeked = () => {
      clearTimeout(timeout);
      video.removeEventListener('seeked', onSeeked);
      resolve();
    };
    video.addEventListener('seeked', onSeeked);
    video.currentTime = time;
  });
}
