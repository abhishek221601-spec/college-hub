import { NextRequest, NextResponse } from 'next/server';
import collegesData from '@/data/colleges.json';
import filtersData from '@/data/filters.json';

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const search = searchParams.get('search')?.toLowerCase() || '';
  const state = searchParams.get('state') || '';
  const type = searchParams.get('type') || '';
  const sortBy = searchParams.get('sortBy') || '';
  const sortDir = searchParams.get('sortDir') || 'desc';
  const page = Math.max(1, parseInt(searchParams.get('page') || '1'));
  const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '12')));

  // Check if requesting filters
  if (searchParams.get('filters') === 'true') {
    return NextResponse.json(filtersData);
  }

  let filtered = [...collegesData] as any[];

  if (search) {
    filtered = filtered.filter(c =>
      c.name.toLowerCase().includes(search) ||
      c.short_name.toLowerCase().includes(search) ||
      c.city.toLowerCase().includes(search) ||
      c.state.toLowerCase().includes(search)
    );
  }
  if (state) filtered = filtered.filter(c => c.state === state);
  if (type) filtered = filtered.filter(c => c.type === type);

  if (sortBy === 'rating') filtered.sort((a, b) => sortDir === 'asc' ? a.rating - b.rating : b.rating - a.rating);
  else if (sortBy === 'name') filtered.sort((a, b) => sortDir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));
  else filtered.sort((a, b) => (a.ranking || 999) - (b.ranking || 999));

  const total = filtered.length;
  const totalPages = Math.ceil(total / limit);
  const offset = (page - 1) * limit;
  const data = filtered.slice(offset, offset + limit).map(({ courses, placements, reviews, cutoffs, ...rest }) => rest);

  return NextResponse.json({ data, pagination: { page, limit, total, totalPages } });
}
