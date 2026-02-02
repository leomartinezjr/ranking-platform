import { NextResponse } from 'next/server';
import { store } from '@/lib/store';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const ranking = await store.getRanking(id);
    if (!ranking) {
        return NextResponse.json({ error: 'Ranking not found' }, { status: 404 });
    }
    return NextResponse.json(ranking);
}

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const body = await request.json();

    // Whitelist fields allow for editing (Title, Description, Cover)
    // Whitelist fields allow for editing
    const allowedFields = ['title', 'description', 'coverImage', 'category', 'isFeatured', 'isPrivate'];
    const allowedUpdates: Record<string, any> = {};

    allowedFields.forEach(field => {
        if (body[field] !== undefined) {
            allowedUpdates[field] = body[field];
        }
    });

    const updated = await store.updateRanking(id, allowedUpdates);
    if (!updated) {
        return NextResponse.json({ error: 'Ranking not found' }, { status: 404 });
    }
    return NextResponse.json(updated);
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const success = await store.deleteRanking(id);

    if (!success) {
        return NextResponse.json({ error: 'Ranking not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
}
