import { Trophy, ListChecks, Star } from 'lucide-react';

interface Stats {
    totalRankings: number;
    totalItems: number;
    totalStars: number;
}

export function StatsOverview({ stats }: { stats: Stats }) {
    return (
        <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-card border rounded-xl p-4 flex flex-col items-center text-center shadow-sm">
                <div className="bg-primary/10 p-3 rounded-full mb-2">
                    <Trophy className="h-6 w-6 text-primary" />
                </div>
                <span className="text-2xl font-bold">{stats.totalRankings}</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Rankings</span>
            </div>

            <div className="bg-card border rounded-xl p-4 flex flex-col items-center text-center shadow-sm">
                <div className="bg-blue-500/10 p-3 rounded-full mb-2">
                    <ListChecks className="h-6 w-6 text-blue-500" />
                </div>
                <span className="text-2xl font-bold">{stats.totalItems}</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Items</span>
            </div>

            <div className="bg-card border rounded-xl p-4 flex flex-col items-center text-center shadow-sm">
                <div className="bg-yellow-500/10 p-3 rounded-full mb-2">
                    <Star className="h-6 w-6 text-yellow-500 fill-yellow-500" />
                </div>
                <span className="text-2xl font-bold">{stats.totalStars}</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Stars</span>
            </div>
        </div>
    );
}
