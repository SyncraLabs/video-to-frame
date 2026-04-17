'use client';

import { useCallback } from 'react';
import type { FrameData, ExtractionOptions } from './useFrameExtractor';

type FFmpegInstance = import('@ffmpeg/ffmpeg').FFmpeg;

// Module-level singleton: one ffmpeg instance shared across components/hooks.
let _ffmpeg: FFmpegInstance | null = null;
let _loading: Promise<FFmpegInstance> | null = null;
let _busy: Promise<void> = Promise.resolve();

async function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const prev = _busy;
  let release: () => void = () => {};
  _busy = new Promise<void>((r) => (release = r));
  try {
    await prev;
    return await fn();
  } finally {
    release();
  }
}

async function loadSingleton(): Promise<FFmpegInstance> {
  if (_ffmpeg) return _ffmpeg;
  if (_loading) return _loading;

  _loading = (async () => {
    const { FFmpeg } = await import('@ffmpeg/ffmpeg');
    const { toBlobURL } = await import('@ffmpeg/util');
    const ffmpeg = new FFmpeg();

    const useMT =
      typeof SharedArrayBuffer !== 'undefined' &&
      typeof crossOriginIsolated !== 'undefined' &&
      crossOriginIsolated;

    const baseURL = useMT
      ? 'https://unpkg.com/@ffmpeg/core-mt@0.12.6/dist/umd'
      : 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';

    const config: { coreURL: string; wasmURL: string; workerURL?: string } = {
      coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
    };

    if (useMT) {
      config.workerURL = await toBlobURL(
        `${baseURL}/ffmpeg-core.worker.js`,
        'text/javascript'
      );
    }

    await ffmpeg.load(config);
    _ffmpeg = ffmpeg;
    return ffmpeg;
  })();

  return _loading;
}

/**
 * Frame extraction via ffmpeg.wasm — works with any codec (HEVC, VP9, AV1…).
 */
export function useFfmpegExtractor() {
  const load = useCallback(() => loadSingleton(), []);

  const extractFrames = useCallback(
    async (
      file: File,
      options: ExtractionOptions,
      onProgress?: (pct: number) => void,
      abortRef?: React.MutableRefObject<boolean>
    ): Promise<FrameData[]> => {
      const ffmpeg = await load();
      const { fetchFile } = await import('@ffmpeg/util');
      return withLock(async () => {

      const inputName = 'input' + (file.name.match(/\.[a-z0-9]+$/i)?.[0] ?? '.mp4');
      await ffmpeg.writeFile(inputName, await fetchFile(file));

      const fps = options.fps > 0 ? options.fps : 30;
      const startTime = options.startTime ?? 0;
      const endTime = options.endTime;
      const duration = endTime !== undefined ? endTime - startTime : undefined;

      const ext = options.format === 'png' ? 'png' : 'jpg';
      const outPattern = `frame_%05d.${ext}`;

      const args: string[] = ['-ss', String(startTime), '-i', inputName];
      if (duration !== undefined) args.push('-t', String(duration));
      args.push('-vf', `fps=${fps}`);
      if (options.format === 'jpeg') {
        const q = Math.round(2 + (1 - options.jpegQuality) * 29);
        args.push('-q:v', String(q));
      }
      args.push(outPattern);

      let lastPct = 0;
      const onProgressEvent = ({ progress }: { progress: number }) => {
        if (abortRef?.current) {
          ffmpeg.terminate();
          return;
        }
        const pct = Math.max(0, Math.min(99, Math.round(progress * 100)));
        if (pct !== lastPct) {
          lastPct = pct;
          onProgress?.(pct);
        }
      };
      ffmpeg.on('progress', onProgressEvent);

      try {
        await ffmpeg.exec(args);
      } finally {
        ffmpeg.off('progress', onProgressEvent);
      }

      const files = (await ffmpeg.listDir('/')) as Array<{
        name: string;
        isDir: boolean;
      }>;
      const frameNames = files
        .filter((f) => !f.isDir && f.name.startsWith('frame_') && f.name.endsWith('.' + ext))
        .map((f) => f.name)
        .sort();

      const mime = options.format === 'png' ? 'image/png' : 'image/jpeg';
      const frames: FrameData[] = [];
      for (let i = 0; i < frameNames.length; i++) {
        if (abortRef?.current) break;
        const name = frameNames[i];
        const data = (await ffmpeg.readFile(name)) as Uint8Array;
        const buffer = new Uint8Array(data).buffer;
        const blob = new Blob([buffer], { type: mime });
        frames.push({
          index: i,
          blob,
          url: URL.createObjectURL(blob),
          timestamp: startTime + i / fps,
        });
        await ffmpeg.deleteFile(name);
      }

      try {
        await ffmpeg.deleteFile(inputName);
      } catch {
        // ignore
      }

      onProgress?.(100);
      return frames;
      });
    },
    [load]
  );

  const transcodeToH264 = useCallback(
    async (
      file: File,
      onProgress?: (pct: number) => void
    ): Promise<File | null> => {
      try {
        const ffmpeg = await load();
        const { fetchFile } = await import('@ffmpeg/util');
        return await withLock(async () => {
          const inputName =
            'tc_in' + (file.name.match(/\.[a-z0-9]+$/i)?.[0] ?? '.mp4');
          const outName = 'tc_out.mp4';

          let lastPct = 0;
          const onProgressEvent = ({ progress }: { progress: number }) => {
            const pct = Math.max(0, Math.min(99, Math.round(progress * 100)));
            if (pct !== lastPct) {
              lastPct = pct;
              onProgress?.(pct);
            }
          };
          ffmpeg.on('progress', onProgressEvent);

          try {
            await ffmpeg.writeFile(inputName, await fetchFile(file));
            await ffmpeg.exec([
              '-i',
              inputName,
              '-c:v',
              'libx264',
              '-preset',
              'ultrafast',
              '-crf',
              '23',
              '-pix_fmt',
              'yuv420p',
              '-movflags',
              '+faststart',
              '-an',
              outName,
            ]);
            const data = (await ffmpeg.readFile(outName)) as Uint8Array;
            const buffer = new Uint8Array(data).buffer;
            const outBlob = new Blob([buffer], { type: 'video/mp4' });
            const baseName = file.name.replace(/\.[a-z0-9]+$/i, '');
            const outFile = new File([outBlob], `${baseName}.h264.mp4`, {
              type: 'video/mp4',
            });
            await ffmpeg.deleteFile(inputName).catch(() => {});
            await ffmpeg.deleteFile(outName).catch(() => {});
            onProgress?.(100);
            return outFile;
          } finally {
            ffmpeg.off('progress', onProgressEvent);
          }
        });
      } catch (err) {
        console.error('Transcode failed:', err);
        return null;
      }
    },
    [load]
  );

  const generateThumbnail = useCallback(
    async (file: File, atSeconds = 0.1): Promise<string | null> => {
      try {
        const ffmpeg = await load();
        const { fetchFile } = await import('@ffmpeg/util');
        return await withLock(async () => {
          const inputName =
            'thumb_input' + (file.name.match(/\.[a-z0-9]+$/i)?.[0] ?? '.mp4');
          const outName = 'thumb.jpg';
          await ffmpeg.writeFile(inputName, await fetchFile(file));
          await ffmpeg.exec([
            '-ss',
            String(atSeconds),
            '-i',
            inputName,
            '-frames:v',
            '1',
            '-q:v',
            '3',
            outName,
          ]);
          const data = (await ffmpeg.readFile(outName)) as Uint8Array;
          const buffer = new Uint8Array(data).buffer;
          const blob = new Blob([buffer], { type: 'image/jpeg' });
          await ffmpeg.deleteFile(inputName).catch(() => {});
          await ffmpeg.deleteFile(outName).catch(() => {});
          return URL.createObjectURL(blob);
        });
      } catch (err) {
        console.warn('Thumbnail generation failed:', err);
        return null;
      }
    },
    [load]
  );

  return { extractFrames, generateThumbnail, transcodeToH264, load };
}
