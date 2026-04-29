'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';

const tabs = ['Overview', 'Courses', 'Placements', 'Reviews'];

export default function CollegeDetailPage() {
  const params = useParams();
  const [college, setCollege] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Overview');

  useEffect(() => {
    if (params.id) {
      api.getCollege(params.id as string).then(setCollege).catch(console.error).finally(() => setLoading(false));
    }
  }, [params.id]);

  if (loading) return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="skeleton h-8 w-1/3 mb-4" />
      <div className="skeleton h-4 w-1/2 mb-8" />
      <div className="skeleton h-64 rounded-2xl mb-6" />
      <div className="grid grid-cols-4 gap-4">{Array.from({length:4}).map((_,i)=><div key={i} className="skeleton h-24 rounded-xl"/>)}</div>
    </div>
  );

  if (!college) return <div className="text-center py-20"><p className="text-4xl mb-4">404</p><p className="text-slate-500">College not found</p><Link href="/" className="text-indigo-600 font-semibold mt-4 inline-block">← Back</Link></div>;

  const c = college;
  const latestPlacement = c.placements?.[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/30 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Link href="/" className="text-indigo-200 hover:text-white text-sm mb-4 inline-block transition">← Back to Colleges</Link>
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center text-3xl flex-shrink-0">{c.logo_emoji || '🏛️'}</div>
            <div className="min-w-0">
              <h1 className="text-2xl md:text-3xl font-extrabold mb-1">{c.name}</h1>
              <p className="text-indigo-200 text-sm flex items-center gap-3 flex-wrap">
                <span>📍 {c.city}, {c.state}</span>
                <span className="bg-white/15 px-2 py-0.5 rounded-full text-xs">{c.type}</span>
                <span>Est. {c.established}</span>
                {c.ranking && <span className="bg-yellow-400/20 text-yellow-200 px-2 py-0.5 rounded-full text-xs font-bold">NIRF #{c.ranking}</span>}
              </p>
            </div>
          </div>
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
            {[
              { label: 'Rating', value: `⭐ ${c.rating?.toFixed(1)}`, color: 'bg-yellow-400/15' },
              { label: 'Min Fees', value: c.min_fees ? `₹${(c.min_fees/100000).toFixed(1)}L` : 'N/A', color: 'bg-emerald-400/15' },
              { label: 'Avg Package', value: latestPlacement ? `₹${latestPlacement.avg_package.toFixed(1)} LPA` : 'N/A', color: 'bg-cyan-400/15' },
              { label: 'Placement %', value: latestPlacement ? `${latestPlacement.placement_pct.toFixed(0)}%` : 'N/A', color: 'bg-pink-400/15' },
            ].map(s => (
              <div key={s.label} className={`${s.color} rounded-xl p-3 backdrop-blur text-center`}>
                <p className="text-xs text-white/60 mb-1">{s.label}</p>
                <p className="text-lg font-extrabold">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-1 border-b border-slate-200 -mt-px bg-white rounded-t-2xl pt-2 px-2">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 text-sm font-semibold rounded-t-xl transition-all ${activeTab === tab ? 'bg-indigo-50 text-indigo-700 border-b-2 border-indigo-600' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}>
              {tab} {tab === 'Courses' && `(${c.courses?.length || 0})`} {tab === 'Reviews' && `(${c.reviews?.length || 0})`}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-b-2xl shadow-sm border border-t-0 border-slate-200 p-6 mb-12 animate-fade-in">
          {activeTab === 'Overview' && (
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-3">About {c.short_name}</h3>
              <p className="text-slate-600 leading-relaxed mb-6">{c.description}</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { label: 'Approved By', value: c.approved_by },
                  { label: 'Campus Size', value: c.campus_size },
                  { label: 'Website', value: c.website, isLink: true },
                  { label: 'Courses', value: `${c.courses?.length} programs` },
                  { label: 'Established', value: c.established },
                  { label: 'Location', value: `${c.city}, ${c.state}` },
                ].map(item => (
                  <div key={item.label} className="bg-slate-50 rounded-xl p-4">
                    <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider">{item.label}</p>
                    {item.isLink ? <a href={item.value} target="_blank" className="text-sm font-semibold text-indigo-600 hover:underline truncate block">{item.value}</a>
                      : <p className="text-sm font-semibold text-slate-800">{item.value}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Courses' && (
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-4">Courses Offered</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-xs uppercase text-slate-500 font-semibold">Course</th>
                    <th className="text-left py-3 px-4 text-xs uppercase text-slate-500 font-semibold">Degree</th>
                    <th className="text-left py-3 px-4 text-xs uppercase text-slate-500 font-semibold">Duration</th>
                    <th className="text-left py-3 px-4 text-xs uppercase text-slate-500 font-semibold">Fees (Total)</th>
                    <th className="text-left py-3 px-4 text-xs uppercase text-slate-500 font-semibold">Seats</th>
                  </tr></thead>
                  <tbody>
                    {c.courses?.map((cr: any) => (
                      <tr key={cr.id} className="border-b border-slate-100 hover:bg-indigo-50/30 transition">
                        <td className="py-3 px-4 font-medium text-slate-800">{cr.name}</td>
                        <td className="py-3 px-4"><span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md text-xs font-bold">{cr.degree}</span></td>
                        <td className="py-3 px-4 text-slate-600">{cr.duration}</td>
                        <td className="py-3 px-4 font-semibold text-emerald-600">₹{(cr.fees/100000).toFixed(1)}L</td>
                        <td className="py-3 px-4 text-slate-600">{cr.seats || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'Placements' && (
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-4">Placement Statistics</h3>
              {c.placements?.map((p: any) => (
                <div key={p.id} className="mb-6 border border-slate-200 rounded-xl p-5">
                  <h4 className="font-bold text-slate-700 mb-3">📅 Year {p.year}</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                    <div className="bg-indigo-50 rounded-xl p-3 text-center"><p className="text-xs text-slate-500">Avg Package</p><p className="text-lg font-extrabold text-indigo-700">₹{p.avg_package} LPA</p></div>
                    <div className="bg-emerald-50 rounded-xl p-3 text-center"><p className="text-xs text-slate-500">Highest</p><p className="text-lg font-extrabold text-emerald-700">₹{p.highest_package} LPA</p></div>
                    <div className="bg-amber-50 rounded-xl p-3 text-center"><p className="text-xs text-slate-500">Median</p><p className="text-lg font-extrabold text-amber-700">₹{p.median_package} LPA</p></div>
                    <div className="bg-pink-50 rounded-xl p-3 text-center"><p className="text-xs text-slate-500">Placed %</p><p className="text-lg font-extrabold text-pink-700">{p.placement_pct.toFixed(0)}%</p></div>
                  </div>
                  {p.top_recruiters?.length > 0 && (
                    <div><p className="text-xs text-slate-500 mb-2 uppercase font-semibold">Top Recruiters</p>
                      <div className="flex flex-wrap gap-2">
                        {p.top_recruiters.map((r: string) => <span key={r} className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg text-xs font-medium">{r}</span>)}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Reviews' && (
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-4">Student Reviews</h3>
              {c.reviews?.length === 0 ? <p className="text-slate-500">No reviews yet.</p> :
                <div className="space-y-4">
                  {c.reviews?.map((r: any) => (
                    <div key={r.id} className="border border-slate-200 rounded-xl p-5 hover:border-indigo-200 transition">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">{r.user_name[0]}</div>
                          <div><p className="font-semibold text-slate-800 text-sm">{r.user_name}</p><p className="text-xs text-slate-400">{r.created_at?.split('T')[0]}</p></div>
                        </div>
                        <div className="flex gap-0.5">{Array.from({length:5}).map((_,i)=><span key={i} className={`text-sm ${i<r.rating?'text-yellow-400':'text-slate-200'}`}>★</span>)}</div>
                      </div>
                      {r.title && <h4 className="font-semibold text-slate-700 mb-1">{r.title}</h4>}
                      <p className="text-sm text-slate-600 mb-3">{r.comment}</p>
                      {(r.pros || r.cons) && (
                        <div className="grid grid-cols-2 gap-3">
                          {r.pros && <div className="bg-emerald-50 rounded-lg p-3"><p className="text-xs font-bold text-emerald-700 mb-1">👍 Pros</p><p className="text-xs text-emerald-600">{r.pros}</p></div>}
                          {r.cons && <div className="bg-red-50 rounded-lg p-3"><p className="text-xs font-bold text-red-700 mb-1">👎 Cons</p><p className="text-xs text-red-600">{r.cons}</p></div>}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              }
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
