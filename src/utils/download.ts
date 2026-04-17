import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import type { FrameData } from '@/hooks/useFrameExtractor';
import type { OutputFormat } from '@/app/app/page';

export function downloadSingleFrame(
  frame: FrameData,
  format: OutputFormat,
  filename: string
) {
  const ext = format === 'png' ? 'png' : 'jpg';
  saveAs(frame.blob, `${filename}.${ext}`);
}

export async function downloadFramesAsZip(
  frames: FrameData[],
  format: OutputFormat,
  zipName: string
) {
  const zip = new JSZip();
  const ext = format === 'png' ? 'png' : 'jpg';
  const folder = zip.folder('fotogramas');

  if (!folder) return;

  for (let i = 0; i < frames.length; i++) {
    const frame = frames[i];
    const paddedNum = String(i + 1).padStart(String(frames.length).length, '0');
    folder.file(`fotograma_${paddedNum}.${ext}`, frame.blob);
  }

  const content = await zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 1 },
  });

  saveAs(content, `${zipName}.zip`);
}
