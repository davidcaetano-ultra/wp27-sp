const ITEMS = ["WORKSHOP AGÊNCIA ENXUTA", "ULTRALIZE", "RODRIGO BINDES", "GUI CARDOSO"];

function RibbonTrack({ reverse }: { reverse: boolean }) {
  const track = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <div className={`flex w-max items-center ${reverse ? "ribbon-track-reverse" : "ribbon-track"}`}>
      {track.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-3 font-display text-xs font-bold uppercase tracking-wider sm:text-sm">
            {item}
          </span>
          <span className="text-xs opacity-60 sm:text-sm">•</span>
        </span>
      ))}
    </div>
  );
}

export function BrandRibbon() {
  return (
    <div className="relative z-20 -mt-4 mb-6 sm:-mt-6 sm:mb-8">
      <div className="relative h-[64px] sm:h-[76px]">
        <div className="absolute inset-x-[-15%] top-0 rotate-[4deg]">
          <div className="overflow-hidden bg-purple-600 py-1.5 shadow-[0_10px_30px_-8px_rgba(130,29,180,0.6)] ring-1 ring-purple-400/30 sm:py-2">
            <RibbonTrack reverse={false} />
          </div>
        </div>

        <div className="absolute inset-x-[-15%] top-[26px] -rotate-[4deg] sm:top-[32px]">
          <div className="overflow-hidden bg-white py-1.5 text-[#5B21B6] shadow-[0_10px_30px_-8px_rgba(0,0,0,0.35)] sm:py-2">
            <RibbonTrack reverse={true} />
          </div>
        </div>
      </div>
    </div>
  );
}
