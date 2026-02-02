'use client';

import { Trophy, Medal, Star } from 'lucide-react';

interface GamificationSectionProps {
    totalStars: number;
}

export function GamificationSection({ totalStars }: GamificationSectionProps) {
    // Simple level logic
    const level = Math.floor(totalStars / 50) + 1;
    const nextLevelStars = level * 50;
    const progress = Math.min(((totalStars % 50) / 50) * 100, 100);

    // Badge Logic
    const badges = [
        { name: 'Novice Rater', icon: Star, color: 'text-yellow-500', unlocked: totalStars >= 10 },
        { name: 'Star Enthusiast', icon: Medal, color: 'text-blue-500', unlocked: totalStars >= 100 },
        { name: 'Rank Master', icon: Trophy, color: 'text-purple-500', unlocked: totalStars >= 500 },
    ].filter(b => b.unlocked);

    return (
        <div className="mb-8 rounded-xl border bg-card p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-xl font-bold">Level {level}</h2>
                    <p className="text-sm text-muted-foreground">{totalStars} / {nextLevelStars} Stars to next level</p>
                </div>
                <div className="flex gap-2">
                    {badges.map((badge, i) => (
                        <div key={i} className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-medium" title={badge.name}>
                            <badge.icon className={`h-3 w-3 ${badge.color}`} />
                            {badge.name}
                        </div>
                    ))}
                </div>
            </div>

            {/* Progress Bar */}
            <div className="h-4 w-full overflow-hidden rounded-full bg-secondary">
                <div
                    className="h-full bg-gradient-to-r from-primary to-purple-500 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
}
