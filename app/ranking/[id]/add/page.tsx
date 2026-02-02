'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { Ranking } from '@/lib/types';
import { StarRating } from '@/components/ui/StarRating';
import { ChevronLeft, Save, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { cn, extractRealImageUrl } from '@/lib/utils';

interface Props {
    params: Promise<{ id: string }>;
}

export default function AddItemPage({ params }: Props) {
    const { id } = use(params);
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
        fetch(`/api/rankings/${id}`)
            .then(res => {
                if (!res.ok) throw new Error('Ranking not found');
                return res.json();
            })
            .then((data: Ranking) => {
                setRanking(data);
                // Initialize ratings with 0
                const initialRatings: Record<string, number> = {};
                data.customMetrics.forEach(m => initialRatings[m] = 0);
                setFormData(prev => ({ ...prev, ratings: initialRatings }));
            })
            .catch(err => {
                console.error(err);
                alert('Failed to load ranking data');
                router.push('/');
            })
            .finally(() => setLoading(false));
    }, [id, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!ranking) return;
        setSubmitting(true);

        try {
            const response = await fetch('/api/items', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    rankingId: ranking.id,
                }),
            });

            if (!response.ok) throw new Error('Failed to create item');

            router.push(`/ranking/${ranking.id}`);
            router.refresh();
        } catch (error) {
            console.error(error);
            alert('Error creating item');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <div className="flex h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
    }

    if (!ranking) return null;

    return (
        <div className="container mx-auto max-w-2xl px-6 py-10">
            <Link href={`/ranking/${ranking.id}`} className="mb-6 inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground">
                <ChevronLeft className="mr-1 h-4 w-4" /> Back to Ranking
            </Link>

            <h1 className="mb-8 text-3xl font-bold">Add Item to {ranking.title}</h1>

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
                            placeholder="Item Name"
                        />
                    </div>

                    <div>
                        <div>
                            <label className="mb-2 block text-sm font-medium">Photo URL (Optional)</label>
                            <input
                                type="url"
                                value={formData.photo}
                                onChange={(e) => setFormData({ ...formData, photo: extractRealImageUrl(e.target.value) })}
                                className="w-full rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20"
                                placeholder="Paste Google Image Link or Direct URL..."
                            />
                            <p className="mt-1 text-xs text-muted-foreground">We'll automatically extract the image from Google links.</p>
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">My Review</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20"
                            placeholder="What did you think?"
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
                                    name="address"
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                    className="w-full rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20 animate-in fade-in slide-in-from-top-1"
                                    placeholder="123 Street..."
                                    autoFocus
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
                                    name="price"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    className="w-full rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20 animate-in fade-in slide-in-from-top-1"
                                    placeholder="e.g. $15"
                                    autoFocus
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
                    {submitting ? 'Saving...' : 'Add Item'} <Save className="ml-2 h-4 w-4" />
                </button>
            </form >
        </div >
    );
}
