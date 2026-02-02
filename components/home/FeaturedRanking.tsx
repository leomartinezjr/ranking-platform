import Link from 'next/link';
import { ArrowRight, Trophy } from 'lucide-react';
import { Ranking } from '@/lib/types';

export function FeaturedRanking({ ranking }: { ranking: Ranking }) {
    return (
        <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
                <Trophy className="h-5 w-5 text-yellow-500" />
                <h2 className="text-lg font-semibold text-muted-foreground">Featured Ranking</h2>
            </div>

            <Link href={`/ranking/${ranking.id}`}>
                <div className="group relative overflow-hidden rounded-2xl bg-card border shadow-lg transition-all hover:shadow-xl">
                    <div className="aspect-[2/1] w-full overflow-hidden bg-muted relative">
                        {ranking.coverImage ? (
                            <img
                                src={ranking.coverImage}
                                alt={ranking.title}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                            />
                        ) : (
                            <div className="h-full w-full bg-gradient-to-br from-primary/20 to-secondary flex items-center justify-center">
                                <Trophy className="h-16 w-16 text-primary/40" />
                            </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                        <div className="absolute bottom-0 left-0 p-6 text-white">
                            {ranking.category && (
                                <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-medium mb-3 border border-white/30">
                                    {ranking.category}
                                </span>
                            )}
                            <h3 className="text-3xl font-bold mb-2 leading-tight">{ranking.title}</h3>
                            {ranking.description && (
                                <p className="text-white/80 line-clamp-2 mb-4 max-w-xl">
                                    {ranking.description}
                                </p>
                            )}
                            <div className="flex items-center gap-2 text-primary-foreground font-medium group-hover:translate-x-1 transition-transform">
                                View Ranking <ArrowRight className="h-4 w-4" />
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
}
