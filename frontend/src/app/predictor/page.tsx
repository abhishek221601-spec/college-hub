'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';

export default function PredictorPage() {
  const [exam, setExam] = useState('');
  const [rank, setRank] = useState('');
  const [category, setCategory] = useState('General');
  const [options, setOptions] = useState<any>({ exams: [], categories: [] });
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.getPredictorOptions().then(setOptions).catch(console.error);
  }, []);

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!exam || !rank) return;
    setLoading(true);
    try {
      const data = await api.predict(exam, parseInt(rank), category);
      setResults(data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const chanceColors: Record<string, { bg: string; text: string; border: string; badge: string }> = {
    'Safe': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', badge: 'bg-emerald-100 text-emerald-800' },
    'Moderate': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', badge: 'bg-amber-100 text-amber-800' },
    'Reach': { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', badge: 'bg-red-100 text-red-800' },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50/50 to-white">
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3">🧠 College Predictor</h1>
          <p className="text-cyan-200">Enter your exam and rank to discover which colleges you can get into</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Input Form */}
        <form onSubmit={handlePredict} className="bg-white rounded-2xl border border-slate-200 p-6 mb-8 shadow-sm animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">Exam</label>
              <select value={exam} onChange={e => setExam(e.target.value)} required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white text-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition">
                <option value="">Select Exam</option>
                {options.exams?.map((e: string) => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">Your Rank</label>
              <input type="number" value={rank} onChange={e => setRank(e.target.value)} required min="1"
                placeholder="e.g., 1500"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white text-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wider">Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white text-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition">
                {(options.categories || ['General']).map((c: string) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <button type="submit" disabled={loading || !exam || !rank}
            className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-cyan-600 to-indigo-600 text-white font-bold rounded-xl hover:from-cyan-700 hover:to-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-md text-sm">
            {loading ? '⏳ Predicting...' : '🎯 Predict My Colleges'}
          </button>
        </form>

        {/* Results */}
        {results && (
          <div className="animate-fade-in-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-800">
                {results.total > 0 ? `🎉 ${results.total} colleges found for rank ${rank} in ${exam}` : '😔 No matching colleges found'}
              </h2>
            </div>

            {results.total > 0 && (
              <>
                {/* Legend */}
                <div className="flex gap-4 mb-6">
                  {['Safe', 'Moderate', 'Reach'].map(ch => (
                    <div key={ch} className="flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-full ${ch === 'Safe' ? 'bg-emerald-500' : ch === 'Moderate' ? 'bg-amber-500' : 'bg-red-500'}`} />
                      <span className="text-xs font-medium text-slate-600">{ch}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  {results.results.map((r: any, i: number) => {
                    const colors = chanceColors[r.chance] || chanceColors.Reach;
                    return (
                      <div key={i} className={`${colors.bg} border ${colors.border} rounded-xl p-4 flex items-center gap-4 hover:shadow-md transition-all`}
                        style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'backwards' }}>
                        <div className="w-10 h-10 rounded-xl bg-white/80 flex items-center justify-center text-xl flex-shrink-0">{r.logo_emoji || '🏛️'}</div>
                        <div className="flex-1 min-w-0">
                          <Link href={`/college/${r.college_id}`} className={`font-bold ${colors.text} hover:underline text-sm`}>{r.name}</Link>
                          <p className="text-xs text-slate-500">{r.city}, {r.state} • {r.course} • Cutoff: {r.min_rank}–{r.max_rank}</p>
                        </div>
                        <div className="flex items-center gap-3 flex-shrink-0">
                          {r.latest_avg_package && <span className="text-xs font-semibold text-slate-600 hidden md:block">₹{r.latest_avg_package} LPA</span>}
                          <span className={`px-3 py-1 rounded-lg text-xs font-bold ${colors.badge}`}>{r.chance}</span>
                          {r.rating && <span className="text-xs font-bold text-amber-600">⭐{r.rating.toFixed(1)}</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {results.total === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
                <p className="text-4xl mb-3">🔍</p>
                <p className="text-slate-500">Try a different rank, exam, or category</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
