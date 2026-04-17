'use client';

import { useState, useRef, useCallback } from 'react';

interface UploadAreaProps {
  onUpload: (file: File) => void;
}

export default function UploadArea({ onUpload }: UploadAreaProps) {
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    setError('');
    if (!file.type.startsWith('video/')) {
      setError('Por favor selecciona un archivo de video valido');
      return;
    }
    onUpload(file);
  }, [onUpload]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div
        className={`upload-area glass-card p-12 text-center cursor-pointer ${dragOver ? 'drag-over' : ''}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          accept="video/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />

        <div className="space-y-4">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-purple-500/20 to-indigo-600/20 flex items-center justify-center">
            <svg className="w-10 h-10 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
          </div>

          <div>
            <p className="text-xl font-semibold text-gray-200">
              Arrastra y suelta tu video aqui
            </p>
            <p className="text-gray-400 mt-1">
              o haz clic para seleccionar un archivo
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-gray-500">
            <span className="px-2 py-1 rounded-md bg-white/5">MP4</span>
            <span className="px-2 py-1 rounded-md bg-white/5">MOV</span>
            <span className="px-2 py-1 rounded-md bg-white/5">AVI</span>
            <span className="px-2 py-1 rounded-md bg-white/5">WebM</span>
            <span className="px-2 py-1 rounded-md bg-white/5">MKV</span>
            <span className="px-2 py-1 rounded-md bg-white/5">OGG</span>
          </div>
        </div>

        {error && (
          <p className="mt-4 text-sm text-red-400">{error}</p>
        )}
      </div>
    </div>
  );
}
