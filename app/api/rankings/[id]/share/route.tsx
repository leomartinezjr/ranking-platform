import { ImageResponse } from '@vercel/og';
import { NextRequest } from 'next/server';
import { store } from '@/lib/store';

export const runtime = 'nodejs'; // Use nodejs runtime to ensure store access works (vercel/og usually defaults to edge)

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const ranking = await store.getRanking(id);

        if (!ranking) {
            return new Response('Ranking not found', { status: 404 });
        }

        const items = await store.getItems(id);

        // Sort items by score descending and take top 3
        const top3 = items
            .sort((a, b) => b.averageScore - a.averageScore)
            .slice(0, 3);

        // Font Loading (Optional - using system fonts can be inconsistent, but ImageResponse handles a default)
        // For a cleaner look, we rely on the default loaded by ImageResponse or import if needed.
        // Since we are in a simple env, we'll try default first.

        // Fetch font for Satori (required in Node.js runtime if system fonts aren't picked up)
        const fontData = await fetch('https://github.com/google/fonts/raw/main/apache/roboto/Roboto-Regular.ttf').then((res) => res.arrayBuffer());

        return new ImageResponse(
            (
                <div
                    style={{
                        height: '100%',
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: 'linear-gradient(to bottom right, #1a1a1a, #2d3748)',
                        color: 'white',
                        padding: '40px 20px',
                        fontFamily: 'Roboto',
                    }}
                >
                    {/* ... content ... */}
                    {/* Header */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                        <h1 style={{ fontSize: 48, fontWeight: 'bold', margin: '0 0 10px 0', textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
                            {ranking.title}
                        </h1>
                        <p style={{ fontSize: 24, opacity: 0.8, margin: 0 }}>
                            Top 3 Selections
                        </p>
                    </div>

                    {/* List */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '20px', flexGrow: 1, justifyContent: 'center' }}>
                        {top3.map((item, index) => (
                            <div
                                key={item.id}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    background: 'rgba(255, 255, 255, 0.1)',
                                    backdropFilter: 'blur(10px)',
                                    borderRadius: '20px',
                                    padding: '20px',
                                    width: '90%',
                                    border: '1px solid rgba(255,255,255,0.2)',
                                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                                }}
                            >
                                {/* Rank Badge */}
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        width: '50px',
                                        height: '50px',
                                        borderRadius: '50%',
                                        background: index === 0 ? '#FFD700' : index === 1 ? '#C0C0C0' : '#CD7F32',
                                        color: '#000',
                                        fontSize: '24px',
                                        fontWeight: 'bold',
                                        marginRight: '20px',
                                        flexShrink: 0,
                                    }}
                                >
                                    #{index + 1}
                                </div>

                                {/* Photo */}
                                <div style={{ width: '80px', height: '80px', borderRadius: '15px', overflow: 'hidden', marginRight: '20px', flexShrink: 0, display: 'flex' }}>
                                    {item.photo ? (
                                        <img src={item.photo} width="80" height="80" style={{ objectFit: 'cover' }} />
                                    ) : (
                                        <div style={{ width: '100%', height: '100%', background: '#444', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px' }}>No Photo</div>
                                    )}
                                </div>

                                {/* Details */}
                                <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                    <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '5px', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', maxWidth: '300px' }}>{item.name}</div>
                                    <div style={{ display: 'flex', alignItems: 'center' }}>
                                        <span style={{ fontSize: '20px', color: '#FBBF24', marginRight: '5px' }}>★</span>
                                        <span style={{ fontSize: '18px', fontWeight: 'bold' }}>{item.averageScore.toFixed(1)}</span>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {top3.length === 0 && (
                            <div style={{ fontSize: 24, opacity: 0.5 }}>No items ranked yet</div>
                        )}
                    </div>

                    {/* Footer */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ fontSize: 16, opacity: 0.7, marginBottom: 5 }}>Created with</div>
                        <div style={{ fontSize: 24, fontWeight: '900', letterSpacing: '2px' }}>RANK MASTER</div>
                    </div>
                </div>
            ),
            {
                width: 1080,
                height: 1920,
                fonts: [
                    {
                        name: 'Roboto',
                        data: fontData,
                        style: 'normal',
                    },
                ],
            }
        );
    } catch (e: any) {
        console.error(e);
        return new Response(`Failed to generate image: ${e.message}`, { status: 500 });
    }
}
