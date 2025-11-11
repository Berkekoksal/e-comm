export default function PromoBar() {
  return (
    <div className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="font-bold tracking-wide">Singles' Day deals — up to 60% off!</div>
        <div className="flex items-center gap-3 text-white/90">
          <span className="hidden sm:inline">Ends in:</span>
          <div className="flex items-center gap-2 text-xs">
            <span className="bg-white/10 rounded px-2 py-1">00</span>:
            <span className="bg-white/10 rounded px-2 py-1">15</span>:
            <span className="bg-white/10 rounded px-2 py-1">27</span>:
            <span className="bg-white/10 rounded px-2 py-1">14</span>
          </div>
        </div>
      </div>
    </div>
  );
}
