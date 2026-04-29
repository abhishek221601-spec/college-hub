import { NextRequest, NextResponse } from 'next/server';
import filtersData from '@/data/filters.json';

export async function GET() {
  return NextResponse.json(filtersData);
}
