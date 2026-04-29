import { NextRequest, NextResponse } from 'next/server';
import collegesData from '@/data/colleges.json';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { ids } = body;
  if (!ids || !Array.isArray(ids) || ids.length < 2 || ids.length > 3) {
    return NextResponse.json({ error: 'Provide 2-3 college IDs' }, { status: 400 });
  }

  const colleges = ids.map(id => {
    const c = (collegesData as any[]).find(col => col.id === id);
    if (!c) return null;
    const latestPlacement = c.placements?.[0] || null;
    const avgRating = c.reviews?.length
      ? Math.round((c.reviews.reduce((s: number, r: any) => s + r.rating, 0) / c.reviews.length) * 10) / 10
      : null;
    return {
      ...c,
      placement: latestPlacement,
      course_count: c.courses?.length || 0,
      avg_review_rating: avgRating,
      review_count: c.reviews?.length || 0,
    };
  }).filter(Boolean);

  return NextResponse.json({ colleges });
}
