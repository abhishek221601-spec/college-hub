import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">CH</span>
              </div>
              <span className="text-xl font-extrabold text-white">CollegeHub</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              India&apos;s smartest college discovery platform. Search, compare, and predict your way to the perfect college.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Features</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-indigo-400 transition">🏫 College Search</Link></li>
              <li><Link href="/compare" className="hover:text-indigo-400 transition">⚖️ Compare Colleges</Link></li>
              <li><Link href="/predictor" className="hover:text-indigo-400 transition">🧠 Rank Predictor</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">About</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-slate-500">Built for Track B</li>
              <li className="text-slate-500">College Discovery Platform</li>
              <li className="text-slate-500">Production MVP</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-xs text-slate-500">
          © 2026 CollegeHub. Built with Next.js, Tailwind CSS, Express & SQLite.
        </div>
      </div>
    </footer>
  );
}
