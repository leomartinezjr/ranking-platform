'use client';

import { useState } from 'react';
import { Ranking } from '@/lib/types';
import Link from 'next/link';
import { Lock, Globe } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface RankingCardProps {
    ranking: Ranking;
}

export function RankingCard({ ranking }: RankingCardProps) {
    const router = useRouter();
    const [isPrivate, setIsPrivate] = useState(ranking.isPrivate || false);
    const [toggling, setToggling] = useState(false);

    const togglePrivacy = async (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigation
        e.stopPropagation();

        setToggling(true);
        const newState = !isPrivate;

        try {
            const res = await fetch(`/api/rankings/${ranking.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ isPrivate: newState }),
            });

            if (res.ok) {
                setIsPrivate(newState);
                router.refresh(); // Refresh to ensure data consistency
            }
        } catch (error) {
            console.error('Failed to toggle privacy', error);
        } finally {
            setToggling(false);
        }
    };

    return (
        <Link href={`/ranking/${ranking.id}`} className="group block h-full">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-200 ease-in-out hover:scale-[1.02] hover:shadow-xl hover:translate-y-[-4px]">
                {ranking.coverImage ? (
                    <img
                        src={ranking.coverImage}
                        alt={ranking.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-secondary text-4xl font-bold text-muted-foreground">
                        {(ranking.title || '?').charAt(0).toUpperCase()}
                    </div>
                )}

                {/* Featured Badge */}
                {ranking.isFeatured && (
                    <div className="absolute top-2 left-2 z-10 rounded-full bg-yellow-500/90 px-2 py-0.5 text-[10px] font-bold text-white shadow-sm backdrop-blur-sm">
                        FEATURED
                    </div>
                )}

                {/* Privacy Toggle (Top Right) */}
                <button
                    onClick={togglePrivacy}
                    disabled={toggling}
                    className="absolute top-2 right-2 z-10 rounded-full bg-black/50 p-2 text-white backdrop-blur-md hover:bg-black/70 transition-colors"
                    title={isPrivate ? "Private Ranking" : "Public Ranking"}
                >
                    {isPrivate ? <Lock className="h-4 w-4" /> : <Globe className="h-4 w-4" />}
                </button>

                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent pt-12">
                    {/* Glassmorphism Title */}
                    <div className="overflow-hidden rounded-lg bg-white/10 p-3 backdrop-blur-md border border-white/20 shadow-lg">
                        <h3 className="font-semibold text-white truncate">{ranking.title || 'Untitled Ranking'}</h3>
                        <div className="flex items-center justify-between mt-1">
                            {/* Mock Rating/Count if not available in ranking object yet */}
                            <span className="text-xs text-white/80 font-medium flex items-center gap-1">
                                ⭐ 4.5
                            </span>
                            <span className="text-[10px] text-white/60 bg-white/10 px-1.5 py-0.5 rounded-full">
                                12 Items
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
