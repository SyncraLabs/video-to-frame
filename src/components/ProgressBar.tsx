'use client';

interface ProgressBarProps {
  progress: number;
  onCancel?: () => void;
  note?: string;
}

export default function ProgressBar({ progress, onCancel, note }: ProgressBarProps) {
  return (
    <div className="glass-card p-5 space-y-3 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 rounded-full border-2 border-purple-400/30 border-t-purple-400 animate-spin" />
          <span className="text-sm text-gray-300">
            Extrayendo fotogramas... <span className="text-purple-400 font-semibold">{progress}%</span>
          </span>
        </div>
        {onCancel && (
          <button
            onClick={onCancel}
            className="text-xs text-gray-500 hover:text-red-400 transition-colors px-3 py-1 rounded bg-white/5 hover:bg-red-500/10"
          >
            Cancelar
          </button>
        )}
      </div>
      <div className="progress-bar-bg h-2">
        <div className="progress-bar-fill h-full" style={{ width: `${progress}%` }} />
      </div>
      <p className="text-xs text-gray-600">No cierres la pagina durante la extraccion</p>
      {note && <p className="text-xs text-purple-400/80">{note}</p>}
    </div>
  );
}
