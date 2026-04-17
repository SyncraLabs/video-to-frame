'use client';

import { useState, useCallback, useRef } from 'react';
import Header from '@/components/Header';
import UploadArea from '@/components/UploadArea';
import VideoPreview from '@/components/VideoPreview';
import ExtractionControls from '@/components/ExtractionControls';
import ProgressBar from '@/components/ProgressBar';
import FrameGallery from '@/components/FrameGallery';
import FrameViewer from '@/components/FrameViewer';
import { useFrameExtractor } from '@/hooks/useFrameExtractor';
import type { FrameData } from '@/hooks/useFrameExtractor';

export type OutputFormat = 'png' | 'jpeg';

export interface VideoInfo {
  name: string;
  duration: number;
  width: number;
  height: number;
  fps: number;
  totalFrames: number;
  size: number;
  url: string;
  file: File;
}

export default function ToolPage() {
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [frames, setFrames] = useState<FrameData[]>([]);
  const [selectedFrames, setSelectedFrames] = useState<Set<number>>(new Set());
  const [extractionFps, setExtractionFps] = useState<number>(1);
  const [outputFormat, setOutputFormat] = useState<OutputFormat>('png');
  const [jpegQuality, setJpegQuality] = useState<number>(95);
  const [viewerFrame, setViewerFrame] = useState<number | null>(null);
  const [rangeStart, setRangeStart] = useState<number>(0);
  const [rangeEnd, setRangeEnd] = useState<number>(0);
  const previewVideoRef = useRef<HTMLVideoElement>(null);

  const { extracting, progress, backend, extractFrames, abort } = useFrameExtractor();

  const handleVideoUpload = useCallback(async (file: File) => {
    frames.forEach((f) => URL.revokeObjectURL(f.url));
    setFrames([]);
    setSelectedFrames(new Set());
    setViewerFrame(null);

    const url = URL.createObjectURL(file);

    const info = await new Promise<VideoInfo>((resolve, reject) => {
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.onloadedmetadata = () => {
        const duration = video.duration;
        const width = video.videoWidth;
        const height = video.videoHeight;
        const fps = 30;
        resolve({
          name: file.name,
          duration,
          width,
          height,
          fps,
          totalFrames: Math.floor(duration * fps),
          size: file.size,
          url,
          file,
        });
      };
      video.onerror = () => reject(new Error('No se pudo cargar el video'));
      video.src = url;
    });

    setVideoInfo(info);
    setRangeStart(0);
    setRangeEnd(info.duration);
  }, [frames]);

  const handleExtract = useCallback(async () => {
    if (!videoInfo) return;

    frames.forEach((f) => URL.revokeObjectURL(f.url));
    setFrames([]);
    setSelectedFrames(new Set());
    setViewerFrame(null);

    const source = previewVideoRef.current ?? videoInfo.url;
    const result = await extractFrames(
      source,
      {
        fps: extractionFps,
        format: outputFormat,
        jpegQuality: jpegQuality / 100,
        startTime: rangeStart,
        endTime: rangeEnd,
      },
      videoInfo.file
    );

    if (result && result.length > 0) {
      setFrames(result);
    }
  }, [videoInfo, frames, extractionFps, outputFormat, jpegQuality, rangeStart, rangeEnd, extractFrames]);

  const handleSelectFrame = useCallback((index: number) => {
    setSelectedFrames((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }, []);

  const handleSelectAll = useCallback(() => {
    if (selectedFrames.size === frames.length) {
      setSelectedFrames(new Set());
    } else {
      setSelectedFrames(new Set(frames.map((_, i) => i)));
    }
  }, [frames, selectedFrames.size]);

  const handleSelectRange = useCallback((from: number, to: number) => {
    const newSet = new Set<number>();
    for (let i = from; i <= to; i++) {
      newSet.add(i);
    }
    setSelectedFrames(newSet);
  }, []);

  const handleTranscoded = useCallback(
    (newFile: File, newUrl: string) => {
      setVideoInfo((prev) => {
        if (!prev) return prev;
        URL.revokeObjectURL(prev.url);
        return { ...prev, file: newFile, url: newUrl };
      });
    },
    []
  );

  const handleReset = useCallback(() => {
    frames.forEach((f) => URL.revokeObjectURL(f.url));
    if (videoInfo) URL.revokeObjectURL(videoInfo.url);
    setVideoInfo(null);
    setFrames([]);
    setSelectedFrames(new Set());
    setViewerFrame(null);
  }, [frames, videoInfo]);

  return (
    <main className="min-h-screen pb-12">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {!videoInfo ? (
          <UploadArea onUpload={handleVideoUpload} />
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
              <VideoPreview
                videoInfo={videoInfo}
                onReset={handleReset}
                onTranscoded={handleTranscoded}
                videoRef={previewVideoRef}
              />
              <ExtractionControls
                videoInfo={videoInfo}
                extractionFps={extractionFps}
                setExtractionFps={setExtractionFps}
                outputFormat={outputFormat}
                setOutputFormat={setOutputFormat}
                jpegQuality={jpegQuality}
                setJpegQuality={setJpegQuality}
                rangeStart={rangeStart}
                setRangeStart={setRangeStart}
                rangeEnd={rangeEnd}
                setRangeEnd={setRangeEnd}
                onExtract={handleExtract}
                extracting={extracting}
              />
            </div>

            {extracting && (
              <ProgressBar
                progress={progress}
                onCancel={abort}
                note={
                  backend === 'ffmpeg'
                    ? 'Usando ffmpeg.wasm (compatible con cualquier codec) — puede tardar un poco más'
                    : undefined
                }
              />
            )}

            {frames.length > 0 && !extracting && (
              <FrameGallery
                frames={frames}
                selectedFrames={selectedFrames}
                onSelectFrame={handleSelectFrame}
                onSelectAll={handleSelectAll}
                onSelectRange={handleSelectRange}
                onViewFrame={(i) => setViewerFrame(i)}
                outputFormat={outputFormat}
                videoName={videoInfo.name}
              />
            )}
          </>
        )}
      </div>

      {viewerFrame !== null && frames[viewerFrame] && (
        <FrameViewer
          frameIndex={viewerFrame}
          frames={frames}
          outputFormat={outputFormat}
          videoName={videoInfo?.name || 'video'}
          onClose={() => setViewerFrame(null)}
          onNavigate={setViewerFrame}
          onSelect={handleSelectFrame}
          selectedFrames={selectedFrames}
        />
      )}
    </main>
  );
}
