import { NextRequest, NextResponse } from 'next/server';
import collegesData from '@/data/colleges.json';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const college = (collegesData as any[]).find(c => c.id === parseInt(id));
  if (!college) return NextResponse.json({ error: 'College not found' }, { status: 404 });
  return NextResponse.json(college);
}
