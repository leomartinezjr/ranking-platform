import { NextResponse } from 'next/server';
import { store } from '@/lib/store';

export async function GET() {
    const rankings = await store.getRankings();
    return NextResponse.json(rankings);
}

export async function POST(request: Request) {
    const body = await request.json();
    // Basic validation could go here
    const newRanking = await store.createRanking(body);
    return NextResponse.json(newRanking);
}
