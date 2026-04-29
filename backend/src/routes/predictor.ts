import { Router, Request, Response } from 'express';
import db from '../db';

const router = Router();

// POST /api/predict - Predict colleges based on exam & rank
router.post('/', (req: Request, res: Response) => {
  try {
    const { exam, rank, category = 'General' } = req.body;
    if (!exam || !rank) {
      return res.status(400).json({ error: 'Provide exam and rank' });
    }

    const rankNum = parseInt(rank);
    if (isNaN(rankNum) || rankNum < 1) {
      return res.status(400).json({ error: 'Invalid rank' });
    }

    // Find colleges where rank falls within cutoff range
    const matches = db.prepare(`
      SELECT cu.*, c.name, c.short_name, c.city, c.state, c.type, c.rating, c.ranking, c.logo_emoji,
        (SELECT MIN(fees) FROM courses WHERE college_id = c.id) as min_fees,
        (SELECT avg_package FROM placements WHERE college_id = c.id ORDER BY year DESC LIMIT 1) as latest_avg_package,
        (SELECT placement_pct FROM placements WHERE college_id = c.id ORDER BY year DESC LIMIT 1) as latest_placement_pct
      FROM cutoffs cu
      JOIN colleges c ON cu.college_id = c.id
      WHERE cu.exam = ? AND cu.category = ? AND cu.max_rank >= ?
      ORDER BY c.ranking ASC
    `).all(exam, category, rankNum);

    // Classify into safe/moderate/reach
    const results = matches.map((m: any) => {
      let chance: string;
      if (rankNum <= m.min_rank + (m.max_rank - m.min_rank) * 0.5) chance = 'Safe';
      else if (rankNum <= m.min_rank + (m.max_rank - m.min_rank) * 0.8) chance = 'Moderate';
      else chance = 'Reach';
      return { ...m, chance };
    });

    // Get available exams
    const exams = db.prepare('SELECT DISTINCT exam FROM cutoffs ORDER BY exam').all();
    const categories = db.prepare('SELECT DISTINCT category FROM cutoffs ORDER BY category').all();

    res.json({
      results,
      total: results.length,
      exams: exams.map((e: any) => e.exam),
      categories: categories.map((c: any) => c.category),
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/predict/options - Get exam & category options
router.get('/options', (_req: Request, res: Response) => {
  try {
    const exams = db.prepare('SELECT DISTINCT exam FROM cutoffs ORDER BY exam').all();
    const categories = db.prepare('SELECT DISTINCT category FROM cutoffs ORDER BY category').all();
    res.json({
      exams: exams.map((e: any) => e.exam),
      categories: categories.map((c: any) => c.category),
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
