import { Item, Ranking } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import Link from 'next/link';
import { Star, MapPin, DollarSign } from 'lucide-react';

interface ItemCardProps {
    item: Item;
    ranking: Ranking;
    rank: number;
}

export function ItemCard({ item, ranking, rank }: ItemCardProps) {
    return (
        <Link href={`/ranking/${ranking.id}/item/${item.id}`} className="group block">
            <div className="flex items-center gap-4 rounded-xl border bg-card p-4 shadow-sm transition-all hover:shadow-md hover:ring-1 hover:ring-primary/20">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-xl font-bold text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    #{rank}
                </div>

                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-secondary">
                    <ImageWithFallback
                        src={item.photo || ''}
                        alt={item.name}
                        className="h-full w-full object-cover"
                    />
                </div>

                <div className="flex-1 min-w-0">
                    <h3 className="truncate font-semibold text-lg">{item.name}</h3>

                    <div className="mt-1 flex flex-wrap gap-2 text-xs text-muted-foreground">
                        {ranking.useLocation && item.address && (
                            <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" /> {item.address}
                            </span>
                        )}
                        {ranking.usePrice && item.price && (
                            <span className="flex items-center gap-1">
                                <DollarSign className="h-3 w-3" /> {item.price}
                            </span>
                        )}
                    </div>
                </div>

                <div className="text-right">
                    <div className="flex items-center justify-end gap-1 text-yellow-500">
                        <span className="text-xl font-bold">{item.averageScore.toFixed(1)}</span>
                        <Star className="h-5 w-5 fill-current" />
                    </div>
                    <p className="text-xs text-muted-foreground">Average Score</p>
                </div>
            </div>
        </Link>
    );
}
