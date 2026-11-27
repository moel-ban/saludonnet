import { NextResponse } from 'next/server';
import { privateHeaders } from '@/lib/server/security';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function gone() {
  return NextResponse.json({ ok: false, code: 'DEMO_CHECKOUT_REMOVED' }, { status: 410, headers: privateHeaders });
}

export const GET = gone;
export const POST = gone;
