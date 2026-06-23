import { NextResponse } from 'next/server';
import { saveState } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.tasks || !body.taskOrder || !body.topLevel) {
      return NextResponse.json({ error: 'Invalid payload: missing tasks, taskOrder, or topLevel' }, { status: 400 });
    }
    saveState(body);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
