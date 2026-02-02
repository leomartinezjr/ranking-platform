import { store } from '@/lib/store';
import { StarRating } from '@/components/ui/StarRating';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { ChevronLeft, MapPin, DollarSign, Settings2 } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface Props {
    params: { id: string; itemId: string };
}

export const dynamic = 'force-dynamic';

export default async function ItemDetailPage({ params }: Props) {
    const { id, itemId } = await params;
    const ranking = await store.getRanking(id);

    if (!ranking) notFound();

    const items = await store.getItems(id);
    const item = items.find(i => i.id === itemId);

    if (!item) notFound();

    return (
        <div className="container mx-auto min-h-screen max-w-2xl bg-background pb-10">
            <div className="sticky top-0 z-10 flex items-center gap-4 bg-background/80 px-6 py-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <Link href={`/ranking/${ranking.id}`} className="rounded-full p-2 hover:bg-secondary">
                    <ChevronLeft className="h-5 w-5" />
                </Link>
                <h1 className="truncate text-lg font-medium">{item.name}</h1>
                <Link href={`/ranking/${ranking.id}/item/${item.id}/edit`} className="ml-auto rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-foreground" title="Edit Item">
                    <Settings2 className="h-5 w-5" />
                </Link>
            </div>

            <div className="relative aspect-video w-full overflow-hidden bg-secondary sm:rounded-b-xl lg:rounded-xl lg:mx-6 lg:w-auto">
                <ImageWithFallback
                    src={item.photo || ''}
                    alt={item.name}
                    className="h-full w-full object-cover"
                    fallbackText="No Image Available"
                />
                <div className="absolute bottom-0 right-0 m-4 rounded-lg bg-background/90 px-3 py-1 font-bold shadow-sm backdrop-blur">
                    Score: {item.averageScore.toFixed(1)}
                </div>
            </div>

            <div className="space-y-6 px-6 py-6">
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    {ranking.useLocation && item.address && (
                        <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" /> {item.address}
                        </div>
                    )}
                    {ranking.usePrice && item.price && (
                        <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" /> {item.price}
                        </div>
                    )}
                </div>

                {item.description && (
                    <div className="rounded-xl border bg-card p-4 shadow-sm">
                        <p className="whitespace-pre-wrap">{item.description}</p>
                    </div>
                )}

                <div className="space-y-4 rounded-xl border bg-card p-6 shadow-sm">
                    <h2 className="font-semibold">Ratings Breakdown</h2>
                    <div className="space-y-3">
                        {ranking.customMetrics.map((metric) => (
                            <div key={metric} className="flex items-center justify-between">
                                <span className="text-sm font-medium">{metric}</span>
                                <StarRating value={item.ratings[metric] || 0} readOnly />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
