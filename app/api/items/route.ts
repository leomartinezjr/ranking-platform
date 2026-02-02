import { NextResponse } from 'next/server';
import { store } from '@/lib/store';

export async function POST(request: Request) {
    const body = await request.json();
    const newItem = await store.addItem(body);
    return NextResponse.json(newItem);
}
