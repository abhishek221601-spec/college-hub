'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';

function CompareContent() {
  const searchParams = useSearchParams();
  const [allColleges, setAllColleges] = useState<any[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [compareData, setCompareData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.getColleges({ limit: '50' }).then(d => setAllColleges(d.data)).catch(console.error);
  }, []);

  useEffect(() => {
    const ids = searchParams.get('ids');
    if (ids) {
      const parsed = ids.split(',').map(Number).filter(n => !isNaN(n));
      if (parsed.length >= 2) { setSelectedIds(parsed); handleCompare(parsed); }
    }
  }, [searchParams]);

  const handleCompare = async (ids?: number[]) => {
    const compareIds = ids || selectedIds;
    if (compareIds.length < 2) return;
    setLoading(true);
    try {
      const data = await api.compareColleges(compareIds);
      setCompareData(data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const toggleSelect = (id: number) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : prev.length < 3 ? [...prev, id] : prev);
    setCompareData(null);
  };

  const cols = compareData?.colleges || [];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50/50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3">⚖️ Compare Colleges</h1>
          <p className="text-indigo-200">Select 2-3 colleges to see a side-by-side comparison</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* College Selector */}
        {!compareData && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-8 shadow-sm animate-fade-in">
            <h3 className="font-bold text-slate-800 mb-4">Select colleges to compare ({selectedIds.length}/3)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-96 overflow-y-auto">
              {allColleges.map(c => (
                <button key={c.id} onClick={() => toggleSelect(c.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left text-sm transition-all ${
                    selectedIds.includes(c.id) ? 'bg-indigo-50 border-indigo-300 ring-2 ring-indigo-500/20' : 'border-slate-200 hover:border-indigo-200 hover:bg-slate-50'
                  }`}>
                  <span className="text-xl">{c.logo_emoji || '🏛️'}</span>
                  <div className="min-w-0"><p className="font-semibold text-slate-800 truncate">{c.short_name}</p><p className="text-xs text-slate-500">{c.city}, {c.state}</p></div>
                  {selectedIds.includes(c.id) && <span className="ml-auto text-indigo-600 font-bold">✓</span>}
                </button>
              ))}
            </div>
            <div className="mt-4 flex justify-end">
              <button onClick={() => handleCompare()} disabled={selectedIds.length < 2 || loading}
                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:from-indigo-700 hover:to-purple-700 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-md text-sm">
                {loading ? '⏳ Comparing...' : `Compare ${selectedIds.length} Colleges →`}
              </button>
            </div>
          </div>
        )}

        {/* Comparison Table */}
        {compareData && cols.length > 0 && (
          <div className="animate-fade-in-up">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-800">Comparison Results</h2>
              <button onClick={() => { setCompareData(null); setSelectedIds([]); }}
                className="text-sm text-indigo-600 hover:text-indigo-800 font-semibold transition">← New Comparison</button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-4 px-5 bg-slate-50 text-xs uppercase text-slate-500 font-semibold w-40">Parameter</th>
                    {cols.map((c: any) => (
                      <th key={c.id} className="py-4 px-5 text-center min-w-[200px]">
                        <Link href={`/college/${c.id}`} className="hover:text-indigo-600 transition">
                          <span className="text-2xl block mb-1">{c.logo_emoji}</span>
                          <span className="font-bold text-slate-800 text-sm">{c.short_name}</span>
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: '📍 Location', key: (c: any) => `${c.city}, ${c.state}` },
                    { label: '🏢 Type', key: (c: any) => c.type },
                    { label: '📅 Established', key: (c: any) => c.established },
                    { label: '⭐ Rating', key: (c: any) => c.rating?.toFixed(1), highlight: true, best: 'max' },
                    { label: '🏆 NIRF Rank', key: (c: any) => c.ranking ? `#${c.ranking}` : 'N/A', best: 'minRank' },
                    { label: '💰 Min Fees', key: (c: any) => c.min_fees ? `₹${(c.min_fees/100000).toFixed(1)}L` : 'N/A' },
                    { label: '💰 Max Fees', key: (c: any) => c.max_fees ? `₹${(c.max_fees/100000).toFixed(1)}L` : 'N/A' },
                    { label: '📚 Courses', key: (c: any) => `${c.course_count} programs` },
                    { label: '💼 Avg Package', key: (c: any) => c.placement ? `₹${c.placement.avg_package} LPA` : 'N/A', highlight: true, best: 'maxPkg' },
                    { label: '🚀 Highest Package', key: (c: any) => c.placement ? `₹${c.placement.highest_package} LPA` : 'N/A' },
                    { label: '📊 Placement %', key: (c: any) => c.placement ? `${c.placement.placement_pct.toFixed(0)}%` : 'N/A', highlight: true },
                    { label: '⭐ Review Rating', key: (c: any) => c.avg_review_rating ? `${c.avg_review_rating}/5` : 'N/A' },
                    { label: '💬 Reviews', key: (c: any) => c.review_count },
                    { label: '🏛️ Approved By', key: (c: any) => c.approved_by || 'N/A' },
                    { label: '🌿 Campus Size', key: (c: any) => c.campus_size || 'N/A' },
                  ].map((row, ri) => (
                    <tr key={ri} className={`border-b border-slate-100 ${ri % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'} hover:bg-indigo-50/30 transition`}>
                      <td className="py-3.5 px-5 font-semibold text-slate-700 text-xs">{row.label}</td>
                      {cols.map((c: any) => (
                        <td key={c.id} className={`py-3.5 px-5 text-center font-medium ${row.highlight ? 'text-indigo-700 font-bold' : 'text-slate-700'}`}>
                          {row.key(c)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Courses Comparison */}
            <div className="mt-8 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-4">📚 Course-wise Fee Comparison</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {cols.map((c: any) => (
                  <div key={c.id} className="border border-slate-200 rounded-xl p-4">
                    <h4 className="font-bold text-sm text-slate-800 mb-3">{c.short_name}</h4>
                    <div className="space-y-2">
                      {c.courses?.slice(0, 5).map((cr: any) => (
                        <div key={cr.id} className="flex justify-between text-xs">
                          <span className="text-slate-600 truncate mr-2">{cr.specialization} ({cr.degree})</span>
                          <span className="font-bold text-emerald-600 flex-shrink-0">₹{(cr.fees/100000).toFixed(1)}L</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ComparePage() {
  return <Suspense fallback={<div className="text-center py-20"><div className="skeleton h-8 w-64 mx-auto mb-4" /><div className="skeleton h-4 w-48 mx-auto" /></div>}><CompareContent /></Suspense>;
}
