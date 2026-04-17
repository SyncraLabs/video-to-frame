'use client';

import { useEffect, useState } from 'react';
import type { VideoInfo } from '@/app/app/page';
import { useFfmpegExtractor } from '@/hooks/useFfmpegExtractor';

interface VideoPreviewProps {
  videoInfo: VideoInfo;
  onReset: () => void;
  onTranscoded?: (file: File, url: string) => void;
  videoRef?: React.RefObject<HTMLVideoElement>;
}

function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export default function VideoPreview({
  videoInfo,
  onReset,
  onTranscoded,
  videoRef,
}: VideoPreviewProps) {
  const [nativeDecodeOk, setNativeDecodeOk] = useState<boolean | null>(null);
  const [transcoding, setTranscoding] = useState(false);
  const [transcodeProgress, setTranscodeProgress] = useState(0);
  const [transcodeTried, setTranscodeTried] = useState(false);
  const { transcodeToH264 } = useFfmpegExtractor();

  // Detect whether the browser can decode this video.
  useEffect(() => {
    setNativeDecodeOk(null);
    setTranscodeTried(false);

    const video = videoRef?.current;
    if (!video) return;

    let cancelled = false;
    const timeout = setTimeout(() => {
      if (cancelled) return;
      if (video.readyState < 2 || !video.videoWidth) {
        setNativeDecodeOk(false);
      } else {
        setNativeDecodeOk(true);
      }
    }, 3000);

    const onLoaded = () => {
      if (cancelled) return;
      if (!video.videoWidth) return;
      clearTimeout(timeout);
      setNativeDecodeOk(true);
    };
    const onErr = () => {
      if (cancelled) return;
      clearTimeout(timeout);
      setNativeDecodeOk(false);
    };
    video.addEventListener('loadeddata', onLoaded);
    video.addEventListener('canplay', onLoaded);
    video.addEventListener('error', onErr);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
      video.removeEventListener('loadeddata', onLoaded);
      video.removeEventListener('canplay', onLoaded);
      video.removeEventListener('error', onErr);
    };
  }, [videoInfo.url, videoRef]);

  // If native decoding fails, transcode to H.264 MP4 once.
  useEffect(() => {
    if (nativeDecodeOk !== false || transcodeTried) return;
    setTranscodeTried(true);
    let cancelled = false;
    (async () => {
      setTranscoding(true);
      setTranscodeProgress(0);
      const outFile = await transcodeToH264(videoInfo.file, (pct) => {
        if (!cancelled) setTranscodeProgress(pct);
      });
      if (cancelled) return;
      setTranscoding(false);
      if (outFile && onTranscoded) {
        const newUrl = URL.createObjectURL(outFile);
        onTranscoded(outFile, newUrl);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [nativeDecodeOk, transcodeTried, videoInfo.file, transcodeToH264, onTranscoded]);

  const showOverlay = nativeDecodeOk === false;

  return (
    <div className="glass-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-200">Vista Previa</h2>
        <button
          onClick={onReset}
          className="glow-btn-outline px-3 py-1.5 text-sm flex items-center gap-1.5"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
          Nuevo Video
        </button>
      </div>

      <div className="rounded-xl overflow-hidden bg-black/50 relative">
        <video
          ref={videoRef}
          src={videoInfo.url}
          controls={!showOverlay}
          muted
          playsInline
          className={`w-full max-h-[300px] object-contain ${
            showOverlay ? 'hidden' : 'block'
          }`}
          preload="auto"
          onLoadedMetadata={(e) => {
            const v = e.currentTarget;
            if (v.currentTime === 0) v.currentTime = 0.05;
          }}
        />

        {showOverlay && (
          <div className="w-full aspect-video flex flex-col items-center justify-center gap-4 p-6 text-center">
            {transcoding ? (
              <>
                <div className="w-8 h-8 rounded-full border-2 border-purple-400/30 border-t-purple-400 animate-spin" />
                <div className="space-y-1">
                  <p className="text-sm text-gray-200 font-medium">
                    Convirtiendo video a formato compatible…
                  </p>
                  <p className="text-xs text-gray-500">
                    Tu navegador no soporta HEVC/H.265 — lo convertimos a H.264 una sola vez.
                  </p>
                </div>
                <div className="w-full max-w-xs">
                  <div className="progress-bar-bg h-2">
                    <div
                      className="progress-bar-fill h-full transition-all"
                      style={{ width: `${transcodeProgress}%` }}
                    />
                  </div>
                  <p className="text-xs text-purple-400 mt-1">{transcodeProgress}%</p>
                </div>
              </>
            ) : (
              <>
                <div className="w-8 h-8 rounded-full border-2 border-purple-400/30 border-t-purple-400 animate-spin" />
                <p className="text-sm text-gray-400">Preparando conversión…</p>
              </>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <InfoCard label="Archivo" value={videoInfo.name} truncate />
        <InfoCard label="Duracion" value={formatDuration(videoInfo.duration)} />
        <InfoCard label="Resolucion" value={`${videoInfo.width}x${videoInfo.height}`} />
        <InfoCard label="Tamano" value={formatSize(videoInfo.size)} />
        <InfoCard label="FPS estimado" value={`~${videoInfo.fps}`} />
        <InfoCard label="Fotogramas est." value={`~${videoInfo.totalFrames}`} />
      </div>
    </div>
  );
}

function InfoCard({ label, value, truncate }: { label: string; value: string; truncate?: boolean }) {
  return (
    <div className="rounded-lg bg-white/5 p-2.5">
      <p className="text-[11px] text-gray-500 uppercase tracking-wider">{label}</p>
      <p className={`text-sm font-medium text-gray-200 mt-0.5 ${truncate ? 'truncate' : ''}`}>
        {value}
      </p>
    </div>
  );
}
