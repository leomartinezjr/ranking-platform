'use client';

import { Activity, Star, Zap } from 'lucide-react';

interface DashboardPulseProps {
    stats: {
        totalRankings: number;
        totalItems: number;
        totalStars: number;
    };
    userXP: number;
    userLevel: number;
}

export function DashboardPulse({ stats, userXP, userLevel }: DashboardPulseProps) {
    // Calculate progress to next level (mock logic: 100 XP per level)
    const xpForNextLevel = (userLevel + 1) * 100; // e.g. Lvl 3 needs 400 XP total? Or iterative. 
    // Let's assume iterative 100 XP steps for simplicity or just a visual percentage.
    // If current XP is 150 and Lvl is 3, let's assume levels are: 0-100 (1), 101-200 (2), etc.
    // Actually, usually XP accumulates. Let's say Level = floor(XP / 100) + 1.
    // So 150 XP = Level 2 (50% progress to 3). 
    // But the user object has manual level/xp. Let's just visualize "XP % 100".

    const progress = (userXP % 100);
    const nextLevelXP = 100;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Card 1: Quantity (Active Rankings) */}
            <div className="group relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
                <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 translate-y--8 rounded-full bg-blue-500/10 blur-2xl transition-all group-hover:bg-blue-500/20" />
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600">
                        <Activity className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Active Rankings</p>
                        <h3 className="text-2xl font-bold tracking-tight">{stats.totalRankings}</h3>
                    </div>
                </div>
                <div className="mt-4 flex items-center text-xs text-green-600">
                    <span className="font-medium">+1 this week</span>
                </div>
            </div>

            {/* Card 2: Volume (Total Rated Items) */}
            <div className="group relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
                <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 translate-y--8 rounded-full bg-purple-500/10 blur-2xl transition-all group-hover:bg-purple-500/20" />
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-600">
                        <Star className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">Total Rated Items</p>
                        <h3 className="text-2xl font-bold tracking-tight">{stats.totalItems}</h3>
                    </div>
                </div>
                <div className="mt-4 flex items-center text-xs text-muted-foreground">
                    <span>Lifetime contributions</span>
                </div>
            </div>

            {/* Card 3: Growth (XP/Level) */}
            <div className="group relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
                <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 translate-y--8 rounded-full bg-yellow-500/10 blur-2xl transition-all group-hover:bg-yellow-500/20" />
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-600">
                            <Zap className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Current Level</p>
                            <h3 className="text-xl font-bold tracking-tight">Lvl {userLevel}</h3>
                        </div>
                    </div>
                    <span className="text-xs font-bold text-yellow-600 bg-yellow-50 px-2 py-1 rounded-lg">
                        {userXP} XP
                    </span>
                </div>

                <div className="mt-3 space-y-1.5">
                    <div className="flex justify-between text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                        <span>Progress</span>
                        <span>{progress}/{nextLevelXP} XP</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600 transition-all duration-500 ease-out"
                            style={{ width: `${(progress / nextLevelXP) * 100}%` }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
