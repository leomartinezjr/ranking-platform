'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Save, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { extractRealImageUrl } from '@/lib/utils'; // Reusing your extractor

interface Props {
    params: Promise<{ id: string }>;
}

export default function EditRankingPage({ params }: Props) {
    const { id } = use(params);
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        coverImage: '',
        category: '',
        isFeatured: false
    });

    useEffect(() => {
        fetch(`/api/rankings/${id}`)
            .then(res => {
                if (!res.ok) throw new Error('Ranking not found');
                return res.json();
            })
            .then(data => {
                setFormData({
                    title: data.title,
                    description: data.description || '',
                    coverImage: data.coverImage || '',
                    category: data.category || '',
                    isFeatured: data.isFeatured || false
                });
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                router.push('/');
            });
    }, [id, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const response = await fetch(`/api/rankings/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!response.ok) throw new Error('Failed to update');

            router.push(`/ranking/${id}`);
            router.refresh();
        } catch (error) {
            alert('Failed to update ranking');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this ranking? This action cannot be undone and will delete all items in it.')) return;

        setSubmitting(true);
        try {
            const response = await fetch(`/api/rankings/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) throw new Error('Failed to delete');

            router.push('/');
            router.refresh();
        } catch (error) {
            alert('Failed to delete ranking');
            setSubmitting(false);
        }
    };

    if (loading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="container mx-auto max-w-2xl px-6 py-10">
            <Link href={`/ranking/${id}`} className="mb-6 inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground">
                <ChevronLeft className="mr-1 h-4 w-4" /> Back to Ranking
            </Link>

            <div className="mb-8 flex items-center justify-between">
                <h1 className="text-3xl font-bold">Edit Ranking</h1>
                <button
                    onClick={handleDelete}
                    disabled={submitting}
                    className="text-sm font-medium text-destructive hover:underline disabled:opacity-50"
                >
                    Delete Ranking
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 rounded-xl border bg-card p-6 shadow-sm">
                <div>
                    <label className="mb-2 block text-sm font-medium">Title</label>
                    <input
                        type="text"
                        required
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20"
                    />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-medium">Description</label>
                    <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="w-full rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20"
                        rows={3}
                    />
                </div>
                <div>
                    <label className="mb-2 block text-sm font-medium">Cover Image URL</label>
                    <input
                        type="url"
                        value={formData.coverImage}
                        onChange={(e) => setFormData({ ...formData, coverImage: extractRealImageUrl(e.target.value) })}
                        className="w-full rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20"
                        placeholder="Paste Google Image Link or Direct URL"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">Category</label>
                    <input
                        type="text"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20"
                        placeholder="e.g., Food, Tech, Travel"
                    />
                </div>

                <div className="flex items-center space-x-2">
                    <input
                        type="checkbox"
                        id="isFeatured"
                        checked={formData.isFeatured}
                        onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <label htmlFor="isFeatured" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        Feature this ranking on profile
                    </label>
                </div>

                <button
                    type="submit"
                    disabled={submitting || !formData.title}
                    className="flex w-full items-center justify-center rounded-md bg-primary py-3 text-base font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                    {submitting ? 'Saving...' : 'Save Changes'} <Save className="ml-2 h-4 w-4" />
                </button>
            </form>
        </div>
    );
}
