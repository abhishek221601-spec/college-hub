import db from './db';
import fs from 'fs';
import path from 'path';

const colleges = db.prepare(`
  SELECT c.*,
    (SELECT MIN(fees) FROM courses WHERE college_id = c.id) as min_fees,
    (SELECT MAX(fees) FROM courses WHERE college_id = c.id) as max_fees,
    (SELECT avg_package FROM placements WHERE college_id = c.id ORDER BY year DESC LIMIT 1) as latest_avg_package,
    (SELECT placement_pct FROM placements WHERE college_id = c.id ORDER BY year DESC LIMIT 1) as latest_placement_pct,
    (SELECT COUNT(*) FROM reviews WHERE college_id = c.id) as review_count
  FROM colleges c ORDER BY c.ranking ASC
`).all();

const fullData = (colleges as any[]).map((c: any) => {
  const courses = db.prepare('SELECT * FROM courses WHERE college_id = ? ORDER BY degree, name').all(c.id);
  const placements = db.prepare('SELECT * FROM placements WHERE college_id = ? ORDER BY year DESC').all(c.id) as any[];
  const reviews = db.prepare('SELECT * FROM reviews WHERE college_id = ? ORDER BY created_at DESC').all(c.id);
  const cutoffs = db.prepare('SELECT * FROM cutoffs WHERE college_id = ? ORDER BY year DESC, exam').all(c.id);
  for (const p of placements) {
    try { p.top_recruiters = JSON.parse(p.top_recruiters); } catch { p.top_recruiters = []; }
  }
  return { ...c, courses, placements, reviews, cutoffs };
});

const outDir = path.join(__dirname, '..', '..', 'frontend', 'src', 'data');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'colleges.json'), JSON.stringify(fullData, null, 2));

const states = [...new Set(fullData.map((c: any) => c.state))].sort();
const types = [...new Set(fullData.map((c: any) => c.type))].sort();
const degrees = [...new Set(fullData.flatMap((c: any) => c.courses.map((cr: any) => cr.degree)))].sort();
const exams = [...new Set(fullData.flatMap((c: any) => c.cutoffs.map((cu: any) => cu.exam)))].sort();
const categories = [...new Set(fullData.flatMap((c: any) => c.cutoffs.map((cu: any) => cu.category)))].sort();
fs.writeFileSync(path.join(outDir, 'filters.json'), JSON.stringify({ states, types, degrees, exams, categories }, null, 2));

console.log(`✅ Exported ${fullData.length} colleges to frontend/src/data/`);
