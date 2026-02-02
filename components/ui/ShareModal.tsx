'use client';

import { useState, useEffect, useRef } from 'react';
import { X, Download, Share2, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';

interface ShareModalProps {
    isOpen: boolean;
    onClose: () => void;
    rankingId: string;
    rankingTitle: string;
}

interface RankingItem {
    id: string;
    name: string;
    photo?: string;
    averageScore: number;
}

export function ShareModal({ isOpen, onClose, rankingId, rankingTitle }: ShareModalProps) {
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [topItems, setTopItems] = useState<RankingItem[]>([]);
    const cardRef = useRef<HTMLDivElement>(null);

    // 1. Fetch Top 3 Items when modal opens
    useEffect(() => {
        if (isOpen && !imageUrl) {
            setLoading(true);
            fetch(`/api/rankings/${rankingId}/items`)
                .then(res => res.json())
                .then((items: RankingItem[]) => {
                    const sorted = items
                        .sort((a, b) => b.averageScore - a.averageScore)
                        .slice(0, 5);
                    setTopItems(sorted);
                })
                .catch(err => {
                    console.error("Failed to fetch items", err);
                    setLoading(false);
                });
        }
    }, [isOpen, rankingId]);

    // 2. Generate Image when items are ready
    useEffect(() => {
        if (isOpen && topItems.length > 0 && cardRef.current && !imageUrl) {
            // Wait a brief moment for images to render in the hidden DOM
            setTimeout(async () => {
                if (!cardRef.current) return;
                try {
                    const canvas = await html2canvas(cardRef.current, {
                        useCORS: true, // Important for external images
                        scale: 2, // Retinas/High res
                        backgroundColor: '#1a1a1a', // Fallback
                        logging: false,
                    });
                    const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
                    if (blob) {
                        const url = URL.createObjectURL(blob);
                        setImageUrl(url);
                    }
                } catch (error) {
                    console.error("Generation failed", error);
                } finally {
                    setLoading(false);
                }
            }, 500); // 500ms delay to ensure DOM is stable
        } else if (isOpen && topItems.length === 0 && !loading) {
            // If no items, stop loading
            // setLoading(false);
        }
    }, [isOpen, topItems]);

    // Cleanup URL on unmount/close
    useEffect(() => {
        return () => {
            if (imageUrl) URL.revokeObjectURL(imageUrl);
        };
    }, [imageUrl]);


    if (!isOpen) return null;

    const handleShare = async () => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const file = new File([blob], `ranking-${rankingId}.png`, { type: 'image/png' });

            if (navigator.share) {
                await navigator.share({
                    title: `Check out: ${rankingTitle}`,
                    text: `See my top picks for ${rankingTitle}!`,
                    files: [file]
                });
            } else {
                alert("Web Share API not supported on this device. Please download the image.");
            }
        } catch (error) {
            console.error('Error sharing:', error);
        }
    };

    const handleDownload = () => {
        if (!imageUrl) return;
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = `ranking-${rankingTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="relative w-full max-w-md overflow-hidden rounded-xl bg-card shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="text-lg font-semibold">Share Ranking</h2>
                    <button onClick={onClose} className="rounded-full p-1 hover:bg-secondary">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex flex-col items-center p-6 space-y-6 overflow-y-auto max-h-[85vh]">
                    {/* Visual Preview */}
                    <div className="relative w-full flex justify-center bg-black/20 rounded-lg p-4">
                        {loading && (
                            <div className="flex items-center justify-center h-64">
                                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            </div>
                        )}
                        {!loading && imageUrl && (
                            <img
                                src={imageUrl}
                                alt="Ranking Story Preview"
                                className="max-h-[60vh] w-auto object-contain rounded-md shadow-2xl"
                            />
                        )}
                        {/* If failed to generate */}
                        {!loading && !imageUrl && topItems.length > 0 && (
                            <div className="h-64 flex items-center justify-center text-red-500 text-sm">Preview generation failed</div>
                        )}
                    </div>

                    {/* HIDDEN RENDER TEMPLATE (Off-screen) */}
                    {isOpen && (
                        <div
                            ref={cardRef}
                            style={{
                                position: 'fixed',
                                top: '-9999px',
                                left: '-9999px',
                                width: '1080px', // Standard Story Width
                                height: '1920px', // Standard Story Height
                                background: 'linear-gradient(to bottom right, #1a1a1a, #2d3748)',
                                color: 'white',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                padding: '80px 40px',
                                fontFamily: 'sans-serif',
                                boxSizing: 'border-box',
                            }}
                        >
                            {/* Template Header */}
                            <h1 style={{ fontSize: '96px', fontWeight: 'bold', marginBottom: '20px', textAlign: 'center', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
                                {rankingTitle}
                            </h1>
                            <p style={{ fontSize: '48px', opacity: 0.8, marginBottom: '80px' }}>Top 5 Selections</p>

                            {/* Template Items */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', flexGrow: 1 }}>
                                {topItems.map((item, index) => (
                                    <div key={item.id} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        background: 'rgba(255,255,255,0.1)',
                                        borderRadius: '30px',
                                        padding: '25px',
                                        marginBottom: '15px',
                                        border: index === 0 ? '4px solid #FFD700' : '2px solid rgba(255,255,255,0.2)'
                                    }}>
                                        {/* Medal/Rank */}
                                        <div style={{
                                            fontSize: '60px', marginRight: '30px', flexShrink: 0,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center', width: '80px'
                                        }}>
                                            {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                                        </div>

                                        {/* Image */}
                                        <div style={{ width: '120px', height: '120px', borderRadius: '25px', overflow: 'hidden', marginRight: '30px', flexShrink: 0, backgroundColor: '#333' }}>
                                            {item.photo ? <img src={item.photo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} crossOrigin="anonymous" /> : null}
                                        </div>

                                        {/* Text */}
                                        <div style={{ flexGrow: 1 }}>
                                            <div style={{ fontSize: '40px', fontWeight: 'bold', marginBottom: '8px', color: index === 0 ? '#FFD700' : 'white' }}>{item.name}</div>
                                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                                <span style={{ fontSize: '32px', color: '#FBBF24', marginRight: '8px' }}>★</span>
                                                <span style={{ fontSize: '30px', fontWeight: 'bold' }}>{item.averageScore.toFixed(1)}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Template Footer */}
                            <div style={{ marginTop: 'auto', textAlign: 'center', width: '100%' }}>
                                <div style={{ borderTop: '2px solid rgba(255,255,255,0.3)', width: '50%', margin: '0 auto 40px auto' }}></div>
                                <p style={{ fontSize: '32px', opacity: 0.9, marginBottom: '20px' }}>Create your own rankings at</p>
                                <div style={{
                                    fontSize: '48px', fontWeight: 'bold',
                                    background: 'white', color: 'black',
                                    padding: '20px 60px', borderRadius: '50px',
                                    display: 'inline-block'
                                }}>
                                    ranking-platform.vercel.app
                                </div>
                            </div>
                        </div>
                    )}

                    <p className="text-sm text-center text-muted-foreground">
                        Preview of your Instagram Story card
                    </p>

                    <div className="grid w-full grid-cols-2 gap-3">
                        <button
                            onClick={handleDownload}
                            disabled={!imageUrl || loading}
                            className="flex items-center justify-center gap-2 rounded-lg border bg-background px-4 py-3 font-medium hover:bg-secondary transition-colors disabled:opacity-50"
                        >
                            <Download className="h-4 w-4" /> Download
                        </button>
                        <button
                            onClick={handleShare}
                            disabled={!imageUrl || loading}
                            className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50"
                        >
                            <Share2 className="h-4 w-4" /> Share
                        </button>
                    </div>

                    {/* Explicit Close Button for Mobile/UX */}
                    <button
                        onClick={onClose}
                        className="w-full rounded-lg border border-red-200 bg-red-50 px-4 py-3 font-medium text-red-600 hover:bg-red-100 transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
