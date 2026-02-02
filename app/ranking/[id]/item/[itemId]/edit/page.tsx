'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { Ranking } from '@/lib/types';
import { StarRating } from '@/components/ui/StarRating';
import { ChevronLeft, Save, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { extractRealImageUrl } from '@/lib/utils';

interface Props {
    params: Promise<{ id: string; itemId: string }>;
}

export default function EditItemPage({ params }: Props) {
    const { id, itemId } = use(params);
    const router = useRouter();
    const [ranking, setRanking] = useState<Ranking | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [showAddress, setShowAddress] = useState(false);
    const [showPrice, setShowPrice] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        photo: '',
        description: '',
        address: '',
        price: '',
        ratings: {} as Record<string, number>,
    });

    useEffect(() => {
        // Fetch both Ranking and Item data
        const fetchData = async () => {
            try {
                const rankingRes = await fetch(`/api/rankings/${id}`);
                if (!rankingRes.ok) throw new Error('Ranking not found');
                const rankingData = await rankingRes.json();
                setRanking(rankingData);

                const itemsRes = await fetch(`/api/rankings/${id}/items`);
                const itemsData = await itemsRes.json();
                const item = itemsData.find((i: any) => i.id === itemId);

                if (!item) throw new Error('Item not found');

                setFormData({
                    name: item.name,
                    photo: item.photo || '',
                    description: item.description || '',
                    address: item.address || '',
                    price: item.price || '',
                    ratings: item.ratings || {}
                });

                if (item.address) setShowAddress(true);
                if (item.price) setShowPrice(true);
            } catch (err) {
                console.error(err);
                router.push(`/ranking/${id}`);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id, itemId, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!ranking) return;
        setSubmitting(true);

        try {
            const response = await fetch(`/api/items/${itemId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!response.ok) throw new Error('Failed to update item');

            router.push(`/ranking/${ranking.id}/item/${itemId}`);
            router.refresh();
        } catch (error) {
            console.error(error);
            alert('Error updating item');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this item?')) return;

        setSubmitting(true);
        try {
            const response = await fetch(`/api/items/${itemId}`, {
                method: 'DELETE',
            });

            if (!response.ok) throw new Error('Failed to delete item');

            // Redirect back to ranking page
            router.push(`/ranking/${ranking?.id}`);
            router.refresh();
        } catch (error) {
            console.error(error);
            alert('Failed to delete item');
            setSubmitting(false);
        }
    };

    if (loading) {
        return <div className="flex h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
    }

    if (!ranking) return null;

    return (
        <div className="container mx-auto max-w-2xl px-6 py-10">
            <Link href={`/ranking/${ranking.id}/item/${itemId}`} className="mb-6 inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground">
                <ChevronLeft className="mr-1 h-4 w-4" /> Cancel Edit
            </Link>

            <div className="mb-8 flex items-center justify-between">
                <h1 className="text-3xl font-bold">Edit Item</h1>
                <button
                    onClick={handleDelete}
                    disabled={submitting}
                    className="text-sm font-medium text-destructive hover:underline disabled:opacity-50"
                >
                    Delete Item
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4 rounded-xl border bg-card p-6 shadow-sm">
                    <h2 className="font-semibold">Details</h2>

                    <div>
                        <label className="mb-2 block text-sm font-medium">Name</label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">Photo URL</label>
                        <input
                            type="url"
                            value={formData.photo}
                            onChange={(e) => setFormData({ ...formData, photo: extractRealImageUrl(e.target.value) })}
                            className="w-full rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20"
                            placeholder="Paste Google Image Link or Direct URL"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">My Review</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20"
                            rows={3}
                        />
                    </div>

                    {ranking.useLocation && (
                        <div className="space-y-2">
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="toggle-address"
                                    className="h-4 w-4 rounded border-input text-primary focus:ring-primary/20"
                                    checked={showAddress}
                                    onChange={(e) => {
                                        setShowAddress(e.target.checked);
                                        if (!e.target.checked) setFormData(prev => ({ ...prev, address: '' }));
                                    }}
                                />
                                <label htmlFor="toggle-address" className="text-sm font-medium cursor-pointer">Add Address</label>
                            </div>

                            {showAddress && (
                                <input
                                    type="text"
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                    className="w-full rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20 animate-in fade-in slide-in-from-top-1"
                                />
                            )}
                        </div>
                    )}

                    {ranking.usePrice && (
                        <div className="space-y-2">
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="toggle-price"
                                    className="h-4 w-4 rounded border-input text-primary focus:ring-primary/20"
                                    checked={showPrice}
                                    onChange={(e) => {
                                        setShowPrice(e.target.checked);
                                        if (!e.target.checked) setFormData(prev => ({ ...prev, price: '' }));
                                    }}
                                />
                                <label htmlFor="toggle-price" className="text-sm font-medium cursor-pointer">Add Price</label>
                            </div>

                            {showPrice && (
                                <input
                                    type="text"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    className="w-full rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20 animate-in fade-in slide-in-from-top-1"
                                />
                            )}
                        </div>
                    )}
                </div>

                <div className="space-y-4 rounded-xl border bg-card p-6 shadow-sm">
                    <h2 className="font-semibold">Ratings</h2>
                    <div className="space-y-4">
                        {ranking.customMetrics.map((metric) => (
                            <div key={metric} className="flex items-center justify-between">
                                <label className="font-medium">{metric}</label>
                                <StarRating
                                    value={formData.ratings[metric] || 0}
                                    onChange={(val) => setFormData(prev => ({
                                        ...prev,
                                        ratings: { ...prev.ratings, [metric]: val }
                                    }))}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={submitting || !formData.name}
                    className="flex w-full items-center justify-center rounded-md bg-primary py-3 text-base font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                    {submitting ? 'Saving...' : 'Save Changes'} <Save className="ml-2 h-4 w-4" />
                </button>
            </form>
        </div>
    );
}
