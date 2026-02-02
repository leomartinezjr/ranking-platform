import { NextResponse } from 'next/server';
import { store } from '@/lib/store';

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> } // id is itemId here
) {
    const { id } = await params;
    const body = await request.json();
    const updated = await store.updateItem(id, body);

    if (!updated) {
        return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }
    return NextResponse.json(updated);
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> } // id is itemId here
) {
    const { id } = await params;
    const success = await store.deleteItem(id);

    if (!success) {
        return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
}
