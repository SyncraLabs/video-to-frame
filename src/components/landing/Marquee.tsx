'use client';

const items = [
  'MP4', 'MOV', 'AVI', 'WebM', 'MKV', 'OGG',
  'PNG', 'JPEG', 'ZIP', 'HD', '4K', '60 FPS',
  'MP4', 'MOV', 'AVI', 'WebM', 'MKV', 'OGG',
  'PNG', 'JPEG', 'ZIP', 'HD', '4K', '60 FPS',
];

export default function Marquee() {
  return (
    <section className="py-12 overflow-hidden border-y border-purple-500/10">
      <div className="marquee-track">
        <div className="marquee-content">
          {items.map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center px-5 py-2 text-sm font-medium text-purple-300/60 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500/40 mr-3" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
