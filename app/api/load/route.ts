import { NextResponse } from 'next/server';
import { loadState } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const state = loadState();
    return NextResponse.json(state);
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
