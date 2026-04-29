import { NextRequest, NextResponse } from 'next/server';
import collegesData from '@/data/colleges.json';
import filtersData from '@/data/filters.json';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { exam, rank, category = 'General' } = body;
  if (!exam || !rank) return NextResponse.json({ error: 'Provide exam and rank' }, { status: 400 });

  const rankNum = parseInt(rank);
  if (isNaN(rankNum) || rankNum < 1) return NextResponse.json({ error: 'Invalid rank' }, { status: 400 });

  const results: any[] = [];
  for (const college of collegesData as any[]) {
    for (const cutoff of college.cutoffs || []) {
      if (cutoff.exam === exam && cutoff.category === category && cutoff.max_rank >= rankNum) {
        let chance: string;
        const range = cutoff.max_rank - cutoff.min_rank;
        if (rankNum <= cutoff.min_rank + range * 0.5) chance = 'Safe';
        else if (rankNum <= cutoff.min_rank + range * 0.8) chance = 'Moderate';
        else chance = 'Reach';

        results.push({
          ...cutoff,
          college_id: college.id,
          name: college.name,
          short_name: college.short_name,
          city: college.city,
          state: college.state,
          type: college.type,
          rating: college.rating,
          ranking: college.ranking,
          logo_emoji: college.logo_emoji,
          min_fees: college.min_fees,
          latest_avg_package: college.latest_avg_package,
          latest_placement_pct: college.latest_placement_pct,
          chance,
        });
      }
    }
  }

  results.sort((a, b) => (a.ranking || 999) - (b.ranking || 999));

  return NextResponse.json({
    results,
    total: results.length,
    exams: filtersData.exams,
    categories: filtersData.categories,
  });
}

export async function GET() {
  return NextResponse.json({
    exams: filtersData.exams,
    categories: filtersData.categories,
  });
}
