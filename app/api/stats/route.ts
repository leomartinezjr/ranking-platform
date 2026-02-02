import { NextResponse } from 'next/server';
import { store } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function GET() {
    const stats = await store.getStats();
    return NextResponse.json(stats);
}
