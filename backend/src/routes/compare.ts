import { Router, Request, Response } from 'express';
import db from '../db';

const router = Router();

// POST /api/compare - Compare 2-3 colleges
router.post('/', (req: Request, res: Response) => {
  try {
    const { ids } = req.body;
    if (!ids || !Array.isArray(ids) || ids.length < 2 || ids.length > 3) {
      return res.status(400).json({ error: 'Provide 2-3 college IDs to compare' });
    }

    const placeholders = ids.map(() => '?').join(',');
    const colleges = db.prepare(`
      SELECT c.*,
        (SELECT MIN(fees) FROM courses WHERE college_id = c.id) as min_fees,
        (SELECT MAX(fees) FROM courses WHERE college_id = c.id) as max_fees,
        (SELECT COUNT(*) FROM courses WHERE college_id = c.id) as course_count
      FROM colleges c WHERE c.id IN (${placeholders})
    `).all(...ids);

    const result = colleges.map((college: any) => {
      const latestPlacement = db.prepare(
        'SELECT * FROM placements WHERE college_id = ? ORDER BY year DESC LIMIT 1'
      ).get(college.id) as any;

      if (latestPlacement?.top_recruiters) {
        try { latestPlacement.top_recruiters = JSON.parse(latestPlacement.top_recruiters); } catch { latestPlacement.top_recruiters = []; }
      }

      const courses = db.prepare('SELECT * FROM courses WHERE college_id = ? ORDER BY degree, fees').all(college.id);
      const avgRating = db.prepare('SELECT AVG(rating) as avg FROM reviews WHERE college_id = ?').get(college.id) as any;
      const reviewCount = db.prepare('SELECT COUNT(*) as cnt FROM reviews WHERE college_id = ?').get(college.id) as any;

      return {
        ...college,
        placement: latestPlacement || null,
        courses,
        avg_review_rating: avgRating?.avg ? Math.round(avgRating.avg * 10) / 10 : null,
        review_count: reviewCount?.cnt || 0,
      };
    });

    res.json({ colleges: result });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
