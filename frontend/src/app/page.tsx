'use client';
import { useState, useEffect, useCallback } from 'react';
import { api } from '@/lib/api';
import CollegeCard from '@/components/CollegeCard';
import Link from 'next/link';

export default function HomePage() {
  const [colleges, setColleges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [filters, setFilters] = useState<any>({});
  const [selectedState, setSelectedState] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [sortBy, setSortBy] = useState('');

  const fetchColleges = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = { page: String(page), limit: '12' };
      if (search) params.search = search;
      if (selectedState) params.state = selectedState;
      if (selectedType) params.type = selectedType;
      if (sortBy) { params.sortBy = sortBy; params.sortDir = 'desc'; }
      const data = await api.getColleges(params);
      setColleges(data.data);
      setTotal(data.pagination.total);
      setTotalPages(data.pagination.totalPages);
    } catch (e) { console.error(e); }
    setLoading(false);
  }, [page, search, selectedState, selectedType, sortBy]);

  useEffect(() => { fetchColleges(); }, [fetchColleges]);
  useEffect(() => { api.getFilters().then(setFilters).catch(console.error); }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  const toggleCompare = (id: number) => {
    setCompareIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : prev.length < 3 ? [...prev, id] : prev);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/50 via-white to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3), transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.2), transparent 40%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
              Discover Your <span className="text-yellow-300">Dream College</span>
            </h1>
            <p className="text-lg text-indigo-100 mb-8">Search, compare, and predict your way to the perfect engineering college in India</p>
            <form onSubmit={handleSearch} className="flex items-center max-w-xl mx-auto bg-white/15 backdrop-blur-md rounded-2xl border border-white/20 p-1.5 shadow-2xl">
              <input type="text" placeholder="Search colleges by name, city, or state..."
                value={searchInput} onChange={e => setSearchInput(e.target.value)}
                className="flex-1 bg-transparent text-white placeholder:text-white/60 px-5 py-3 text-sm outline-none" />
              <button type="submit" className="px-6 py-3 bg-white text-indigo-700 font-bold rounded-xl hover:bg-indigo-50 transition-colors text-sm shadow-lg">
                🔍 Search
              </button>
            </form>
          </div>
          {/* Quick stats */}
          <div className="flex justify-center gap-8 mt-10 text-center">
            <div><p className="text-3xl font-extrabold">{total || '30'}+</p><p className="text-indigo-200 text-sm">Colleges</p></div>
            <div className="w-px bg-white/20" />
            <div><p className="text-3xl font-extrabold">100+</p><p className="text-indigo-200 text-sm">Courses</p></div>
            <div className="w-px bg-white/20" />
            <div><p className="text-3xl font-extrabold">4</p><p className="text-indigo-200 text-sm">Tools</p></div>
          </div>
        </div>
      </section>

      {/* Filters + Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Compare Bar */}
        {compareIds.length > 0 && (
          <div className="mb-6 bg-indigo-50 border border-indigo-200 rounded-2xl p-4 flex items-center justify-between animate-slide-down">
            <div className="flex items-center gap-3">
              <span className="text-indigo-700 font-bold text-sm">⚖️ Compare Mode</span>
              <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded-lg text-xs font-bold">{compareIds.length}/3 selected</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setCompareIds([])} className="text-sm text-slate-500 hover:text-red-500 transition px-3 py-1.5">Clear</button>
              {compareIds.length >= 2 && (
                <Link href={`/compare?ids=${compareIds.join(',')}`}
                  className="px-5 py-2 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition shadow-md">
                  Compare Now →
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <select value={selectedState} onChange={e => { setSelectedState(e.target.value); setPage(1); }}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white text-slate-700 hover:border-indigo-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition">
            <option value="">All States</option>
            {(filters.states || []).map((s: string) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select value={selectedType} onChange={e => { setSelectedType(e.target.value); setPage(1); }}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white text-slate-700 hover:border-indigo-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition">
            <option value="">All Types</option>
            {(filters.types || []).map((t: string) => <option key={t} value={t}>{t}</option>)}
          </select>
          <select value={sortBy} onChange={e => { setSortBy(e.target.value); setPage(1); }}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white text-slate-700 hover:border-indigo-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition">
            <option value="">Sort: Ranking</option>
            <option value="rating">Sort: Rating</option>
            <option value="name">Sort: Name</option>
          </select>
          {(search || selectedState || selectedType) && (
            <button onClick={() => { setSearch(''); setSearchInput(''); setSelectedState(''); setSelectedType(''); setPage(1); }}
              className="text-sm text-red-500 hover:text-red-600 font-medium transition">✕ Clear Filters</button>
          )}
          <span className="ml-auto text-sm text-slate-500">{total} colleges found</span>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-slate-100">
                <div className="skeleton h-4 w-3/4 mb-3" />
                <div className="skeleton h-3 w-1/2 mb-4" />
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="skeleton h-16 rounded-xl" />
                  <div className="skeleton h-16 rounded-xl" />
                  <div className="skeleton h-16 rounded-xl" />
                </div>
                <div className="skeleton h-10 rounded-xl" />
              </div>
            ))}
          </div>
        ) : colleges.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">🔍</p>
            <p className="text-xl font-bold text-slate-700 mb-2">No colleges found</p>
            <p className="text-slate-500">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {colleges.map((c, i) => (
              <div key={c.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 50}ms`, animationFillMode: 'backwards' }}>
                <CollegeCard college={c} onCompareToggle={toggleCompare} isCompareSelected={compareIds.includes(c.id)} />
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 mt-10">
            <button disabled={page <= 1} onClick={() => setPage(p => p - 1)}
              className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-indigo-50 hover:border-indigo-300 disabled:opacity-30 disabled:cursor-not-allowed transition shadow-sm">
              ← Previous
            </button>
            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).slice(Math.max(0, page - 3), page + 2).map(p => (
                <button key={p} onClick={() => setPage(p)}
                  className={`w-10 h-10 rounded-xl text-sm font-bold transition ${p === page ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-600 border border-slate-200 hover:bg-indigo-50'}`}>
                  {p}
                </button>
              ))}
            </div>
            <button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}
              className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-indigo-50 hover:border-indigo-300 disabled:opacity-30 disabled:cursor-not-allowed transition shadow-sm">
              Next →
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
