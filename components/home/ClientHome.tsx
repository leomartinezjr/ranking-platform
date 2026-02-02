'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Search } from 'lucide-react';
import { Ranking } from '@/lib/types';
import { RankingCard } from '@/components/ranking/RankingCard';
import { DashboardPulse } from '@/components/dashboard/DashboardPulse';
import { MysteryCard } from '@/components/ranking/MysteryCard';
import { NoRankingsState, NoSearchResultsState } from '@/components/ui/EmptyState';
import { CategoryFilter } from '@/components/filters/CategoryFilter';
import { SortDropdown, SortOption } from '@/components/filters/SortDropdown';
import { useSearchParams, useRouter } from 'next/navigation';

interface ClientHomeProps {
    stats: {
        totalRankings: number;
        totalItems: number;
        totalStars: number;
    };
    rankings: Ranking[];
    featuredRanking: Ranking | null;
}

export function ClientHome({ stats, rankings, featuredRanking }: ClientHomeProps) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [sortBy, setSortBy] = useState<SortOption>('recent');

    // Sync with URL changes (if triggering event or router push/replace)
    useEffect(() => {
        setSearchQuery(searchParams.get('q') || '');

        // Listen for custom event from Header (backup plan)
        const handleSearchChange = () => {
            const url = new URL(window.location.href);
            setSearchQuery(url.searchParams.get('q') || '');
        };
        window.addEventListener('search-change', handleSearchChange);
        return () => window.removeEventListener('search-change', handleSearchChange);
    }, [searchParams]);

    // Enhanced Filtering and Sorting
    const filteredRankings = useMemo(() => {
        let result = rankings;

        // Filter by search query
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            result = result.filter(r =>
                r.title.toLowerCase().includes(q) ||
                r.description?.toLowerCase().includes(q) ||
                r.category?.toLowerCase().includes(q)
            );
        }

        // Filter by category
        if (selectedCategory) {
            result = result.filter(r => r.category?.toLowerCase() === selectedCategory.toLowerCase());
        }

        // Sort
        result = [...result].sort((a, b) => {
            switch (sortBy) {
                case 'alphabetical':
                    return a.title.localeCompare(b.title);
                case 'items':
                    // Count items in ranking (if available)
                    return 0; // Placeholder - will implement when we have item count
                case 'updated':
                    // Use createdAt as fallback for updatedAt
                    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
                case 'recent':
                default:
                    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            }
        });

        return result;
    }, [rankings, searchQuery, selectedCategory, sortBy]);

    // Hardcoded User Data for Demo (Context doesn't provide these yet)
    const userXP = 250;
    const userLevel = 2;

    return (
        <div className="container mx-auto min-h-screen max-w-7xl p-6 pb-24">

            {/* 1. Dynamic Metrics "Pulse" */}
            <DashboardPulse stats={stats} userXP={userXP} userLevel={userLevel} />

            {/* 2. Filters and Sort */}
            <div className="mb-6 space-y-4">
                <CategoryFilter
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                />

                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold tracking-tight">Your Library</h2>
                    <div className="flex items-center gap-4">
                        <div className="text-sm text-muted-foreground">
                            {filteredRankings.length} Result{filteredRankings.length !== 1 && 's'}
                        </div>
                        <SortDropdown
                            selectedSort={sortBy}
                            onSortChange={setSortBy}
                        />
                    </div>
                </div>
            </div>

            {/* 3. The "Smart Grid" System */}
            {/* Desktop: 4 cols, Mobile: 1 col */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                {/* Slot 0 (The Starter) - Visible if not searching or if no results? Usually always visible at start. */}
                {!searchQuery && (
                    <Link
                        href="/create"
                        className="group flex aspect-[4/5] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-muted-foreground/20 hover:border-primary/50 hover:bg-secondary/30 transition-all duration-300"
                    >
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors text-primary/60 group-hover:text-primary mb-4 transform group-hover:scale-110 duration-300">
                            <Plus className="h-8 w-8" />
                        </div>
                        <h3 className="font-semibold text-lg">Create New</h3>
                        <span className="text-sm text-muted-foreground">Start a new ranking</span>
                    </Link>
                )}

                {/* Standard Ranking Cards */}
                {filteredRankings.map((ranking) => (
                    <RankingCard key={ranking.id} ranking={ranking} />
                ))}

                {/* No Rankings State - Show when user has zero rankings total */}
                {rankings.length === 0 && !searchQuery && (
                    <div className="col-span-full">
                        <NoRankingsState onCreate={() => router.push('/create')} />
                    </div>
                )}

                {/* Mystery Card (Locked Slot) - Demo Logic: Show if total < 5 */}
                {filteredRankings.length < 5 && !searchQuery && rankings.length > 0 && (
                    <MysteryCard itemsToUnlock={5 - filteredRankings.length} />
                )}

                {/* Empty State */}
                {filteredRankings.length === 0 && searchQuery && (
                    <div className="col-span-full">
                        <NoSearchResultsState query={searchQuery} />
                    </div>
                )}
            </div>

            {/* 4. Mobile Sticky Action Button */}
            <div className="fixed bottom-6 right-6 lg:hidden z-50">
                <Link
                    href="/create"
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-110 active:scale-95"
                >
                    <Plus className="h-6 w-6" />
                </Link>
            </div>
        </div>
    );
}
