import Link from 'next/link';

interface CollegeCardProps {
  college: any;
  onCompareToggle?: (id: number) => void;
  isCompareSelected?: boolean;
}

export default function CollegeCard({ college, onCompareToggle, isCompareSelected }: CollegeCardProps) {
  const c = college;
  const feesDisplay = c.min_fees ? `₹${(c.min_fees / 100000).toFixed(1)}L` : 'N/A';
  const avgPkg = c.latest_avg_package ? `₹${c.latest_avg_package.toFixed(1)} LPA` : 'N/A';

  const typeColors: Record<string, string> = {
    'Government': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Private': 'bg-amber-50 text-amber-700 border-amber-200',
    'Deemed': 'bg-purple-50 text-purple-700 border-purple-200',
    'Autonomous': 'bg-cyan-50 text-cyan-700 border-cyan-200',
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 hover:border-indigo-300/80 shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 overflow-hidden">
      {/* Top colored bar */}
      <div className="h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
      
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">
              {c.logo_emoji || '🏛️'}
            </div>
            <div className="min-w-0">
              <Link href={`/college/${c.id}`} className="text-base font-bold text-slate-800 hover:text-indigo-600 transition-colors line-clamp-1 block">
                {c.short_name}
              </Link>
              <p className="text-xs text-slate-500 truncate">{c.name}</p>
            </div>
          </div>
          {c.ranking && (
            <span className="bg-indigo-50 text-indigo-700 text-xs font-bold px-2 py-1 rounded-lg border border-indigo-100 flex-shrink-0">
              #{c.ranking}
            </span>
          )}
        </div>

        {/* Location & Type */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span className="text-xs text-slate-500 flex items-center gap-1">📍 {c.city}, {c.state}</span>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${typeColors[c.type] || 'bg-slate-50 text-slate-600 border-slate-200'}`}>
            {c.type}
          </span>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="text-center p-2 rounded-xl bg-slate-50/80">
            <p className="text-xs text-slate-500 mb-0.5">Rating</p>
            <p className="text-sm font-bold text-amber-600 flex items-center justify-center gap-1">
              ⭐ {c.rating?.toFixed(1)}
            </p>
          </div>
          <div className="text-center p-2 rounded-xl bg-slate-50/80">
            <p className="text-xs text-slate-500 mb-0.5">Fees</p>
            <p className="text-sm font-bold text-emerald-600">{feesDisplay}</p>
          </div>
          <div className="text-center p-2 rounded-xl bg-slate-50/80">
            <p className="text-xs text-slate-500 mb-0.5">Avg Pkg</p>
            <p className="text-sm font-bold text-indigo-600">{avgPkg}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Link href={`/college/${c.id}`}
            className="flex-1 text-center py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md shadow-indigo-500/20 hover:shadow-lg hover:shadow-indigo-500/30">
            View Details →
          </Link>
          {onCompareToggle && (
            <button onClick={() => onCompareToggle(c.id)}
              className={`px-3 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
                isCompareSelected
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600'
              }`}>
              {isCompareSelected ? '✓' : '⚖️'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
