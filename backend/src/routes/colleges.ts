import { Router, Request, Response } from 'express';
import db from '../db';

const router = Router();

// GET /api/colleges - List with search, filter, pagination
router.get('/', (req: Request, res: Response) => {
  try {
    const { search, state, type, minFees, maxFees, course, sortBy, sortDir, page = '1', limit = '12' } = req.query;
    const pageNum = Math.max(1, parseInt(page as string));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit as string)));
    const offset = (pageNum - 1) * limitNum;

    let where: string[] = [];
    let params: any[] = [];

    if (search) {
      where.push(`(c.name LIKE ? OR c.short_name LIKE ? OR c.city LIKE ? OR c.state LIKE ?)`);
      const s = `%${search}%`;
      params.push(s, s, s, s);
    }
    if (state) { where.push('c.state = ?'); params.push(state); }
    if (type) { where.push('c.type = ?'); params.push(type); }
    if (course) {
      where.push('c.id IN (SELECT college_id FROM courses WHERE degree LIKE ? OR specialization LIKE ?)');
      params.push(`%${course}%`, `%${course}%`);
    }
    if (minFees) {
      where.push('c.id IN (SELECT college_id FROM courses WHERE fees >= ?)');
      params.push(parseInt(minFees as string));
    }
    if (maxFees) {
      where.push('c.id IN (SELECT college_id FROM courses WHERE fees <= ?)');
      params.push(parseInt(maxFees as string));
    }

    const whereClause = where.length > 0 ? `WHERE ${where.join(' AND ')}` : '';
    
    let orderBy = 'c.ranking ASC NULLS LAST';
    if (sortBy === 'rating') orderBy = `c.rating ${sortDir === 'asc' ? 'ASC' : 'DESC'}`;
    else if (sortBy === 'name') orderBy = `c.name ${sortDir === 'asc' ? 'ASC' : 'DESC'}`;
    else if (sortBy === 'established') orderBy = `c.established ${sortDir === 'asc' ? 'ASC' : 'DESC'}`;

    const countRow = db.prepare(`SELECT COUNT(*) as total FROM colleges c ${whereClause}`).get(...params) as any;
    const total = countRow.total;

    const rows = db.prepare(`
      SELECT c.*, 
        (SELECT MIN(fees) FROM courses WHERE college_id = c.id) as min_fees,
        (SELECT MAX(fees) FROM courses WHERE college_id = c.id) as max_fees,
        (SELECT avg_package FROM placements WHERE college_id = c.id ORDER BY year DESC LIMIT 1) as latest_avg_package,
        (SELECT placement_pct FROM placements WHERE college_id = c.id ORDER BY year DESC LIMIT 1) as latest_placement_pct,
        (SELECT COUNT(*) FROM reviews WHERE college_id = c.id) as review_count
      FROM colleges c ${whereClause} ORDER BY ${orderBy} LIMIT ? OFFSET ?
    `).all(...params, limitNum, offset);

    res.json({
      data: rows,
      pagination: { page: pageNum, limit: limitNum, total, totalPages: Math.ceil(total / limitNum) }
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/colleges/filters - Get available filter values
router.get('/filters', (_req: Request, res: Response) => {
  try {
    const states = db.prepare('SELECT DISTINCT state FROM colleges ORDER BY state').all();
    const types = db.prepare('SELECT DISTINCT type FROM colleges ORDER BY type').all();
    const degrees = db.prepare('SELECT DISTINCT degree FROM courses ORDER BY degree').all();
    res.json({ states: states.map((s: any) => s.state), types: types.map((t: any) => t.type), degrees: degrees.map((d: any) => d.degree) });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/colleges/:id - Full detail
router.get('/:id', (req: Request, res: Response) => {
  try {
    const college = db.prepare(`
      SELECT c.*,
        (SELECT MIN(fees) FROM courses WHERE college_id = c.id) as min_fees,
        (SELECT MAX(fees) FROM courses WHERE college_id = c.id) as max_fees
      FROM colleges c WHERE c.id = ?
    `).get(req.params.id) as any;
    if (!college) return res.status(404).json({ error: 'College not found' });

    const courses = db.prepare('SELECT * FROM courses WHERE college_id = ? ORDER BY degree, name').all(req.params.id);
    const placements = db.prepare('SELECT * FROM placements WHERE college_id = ? ORDER BY year DESC').all(req.params.id);
    const reviews = db.prepare('SELECT * FROM reviews WHERE college_id = ? ORDER BY created_at DESC').all(req.params.id);
    const cutoffs = db.prepare('SELECT * FROM cutoffs WHERE college_id = ? ORDER BY year DESC, exam').all(req.params.id);

    // Parse top_recruiters JSON
    for (const p of placements as any[]) {
      try { p.top_recruiters = JSON.parse(p.top_recruiters); } catch { p.top_recruiters = []; }
    }

    res.json({ ...college, courses, placements, reviews, cutoffs });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
