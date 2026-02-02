import { store } from '@/lib/store';
import { ItemCard } from '@/components/item/ItemCard';
import Link from 'next/link';
import { Plus, ArrowLeft, Settings2, Share2, Loader2 } from 'lucide-react';
import { notFound } from 'next/navigation';
import { ShareModal } from '@/components/ui/ShareModal';
import { ShareButton } from '@/components/ranking/ShareButton';

interface Props {
    params: { id: string };
}

export const dynamic = 'force-dynamic';

export default async function RankingDetailPage({ params }: Props) {
    const { id } = await params;
    const ranking = await store.getRanking(id);

    if (!ranking) {
        notFound();
    }

    const items = await store.getItems(id);

    return (
        <div className="container mx-auto min-h-screen max-w-2xl bg-background pb-20">
            <div className="sticky top-0 z-10 bg-background/80 px-6 py-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="flex items-center gap-4">
                    <Link href="/" className="rounded-full p-2 hover:bg-secondary">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div className="flex flex-1 items-center justify-between min-w-0">
                        <h1 className="truncate text-xl font-bold mr-2">{ranking.title}</h1>
                        <div className="flex items-center gap-1">
                            <ShareButton rankingId={ranking.id} rankingTitle={ranking.title} />
                            <Link href={`/ranking/${ranking.id}/edit`} className="rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-foreground">
                                <Settings2 className="h-5 w-5" />
                            </Link>

                        </div>
                    </div>
                </div>
            </div>

            {ranking.coverImage && (
                <div className="mb-6 h-48 w-full overflow-hidden sm:rounded-b-xl lg:rounded-xl lg:mx-6 lg:w-auto">
                    <img src={ranking.coverImage} alt={ranking.title} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                </div>
            )}

            <div className="space-y-4 px-6">
                {items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center text-muted-foreground">
                        <p>No items yet.</p>
                        <p className="text-sm">Add your first item to start ranking!</p>
                    </div>
                ) : (
                    items.map((item, index) => (
                        <ItemCard key={item.id} item={item} ranking={ranking} rank={index + 1} />
                    ))
                )}
            </div>

            <div className="fixed bottom-8 right-8 flex gap-4">
                <Link
                    href="/"
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-lg transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    title="Go to Home"
                >
                    <ArrowLeft className="h-6 w-6" />
                </Link>
                <Link
                    href={`/ranking/${ranking.id}/add`}
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary/20"
                    title="Add New Item"
                >
                    <Plus className="h-6 w-6" />
                </Link>
            </div>
        </div>
    );
}
