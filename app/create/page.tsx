'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { useRouter } from 'next/navigation';
import { Minus, Plus, ChevronRight, ChevronLeft, Save } from 'lucide-react';
import { cn, extractRealImageUrl } from '@/lib/utils';

export default function CreateRankingPage() {
    const { user } = useAuth();
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        coverImage: '',
        category: 'other' as string,
        useLocation: true,
        usePrice: true,
        isPrivate: user?.preferences.defaultPrivacy === 'private',
        customMetrics: ['Taste', 'Vibe'] as string[],
    });

    // Update state if user loads late
    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                isPrivate: user.preferences.defaultPrivacy === 'private'
            }));
        }
    }, [user?.preferences.defaultPrivacy]);

    const handleMetricChange = (index: number, value: string) => {
        const newMetrics = [...formData.customMetrics];
        newMetrics[index] = value;
        setFormData({ ...formData, customMetrics: newMetrics });
    };

    const addMetric = () => {
        if (formData.customMetrics.length < 20) {
            setFormData({ ...formData, customMetrics: [...formData.customMetrics, ''] });
        }
    };

    const removeMetric = (index: number) => {
        const newMetrics = formData.customMetrics.filter((_, i) => i !== index);
        setFormData({ ...formData, customMetrics: newMetrics });
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/rankings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!response.ok) throw new Error('Failed to create ranking');

            const newRanking = await response.json();
            router.push(`/ranking/${newRanking.id}`);
            router.refresh(); // Refresh server components
        } catch (error) {
            console.error(error);
            alert('Error creating ranking');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto max-w-2xl px-6 py-10">
            <header className="mb-8">
                <h1 className="text-3xl font-bold">Create New Ranking</h1>
                <div className="mt-2 flex items-center space-x-2 text-sm text-muted-foreground">
                    <span className={cn(step >= 1 && "text-primary font-medium")}>1. Basics</span>
                    <ChevronRight className="h-4 w-4" />
                    <span className={cn(step >= 2 && "text-primary font-medium")}>2. Features</span>
                    <ChevronRight className="h-4 w-4" />
                    <span className={cn(step >= 3 && "text-primary font-medium")}>3. Metrics</span>
                </div>
            </header>

            <div className="rounded-xl border bg-card p-6 shadow-sm">
                {step === 1 && (
                    <div className="space-y-4">
                        <div>
                            <label className="mb-2 block text-sm font-medium">Title</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="w-full rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20"
                                placeholder="e.g., Best Burgers in Town"
                                autoFocus
                            />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium">Description (Optional)</label>
                            <textarea
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="w-full rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20"
                                placeholder="A short description..."
                                rows={3}
                            />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium">Cover Image URL (Optional)</label>
                            <input
                                type="url"
                                value={formData.coverImage}
                                onChange={(e) => setFormData({ ...formData, coverImage: extractRealImageUrl(e.target.value) })}
                                className="w-full rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20"
                                placeholder="Paste Google Image Link or Direct URL..."
                            />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium">Category</label>
                            <select
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                className="w-full rounded-md border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20"
                            >
                                <option value="movies">🎬 Movies</option>
                                <option value="music">🎵 Music</option>
                                <option value="games">🎮 Games</option>
                                <option value="food">🍕 Food</option>
                                <option value="books">📚 Books</option>
                                <option value="travel">✈️ Travel</option>
                                <option value="sports">⚽ Sports</option>
                                <option value="tech">💻 Tech</option>
                                <option value="other">📌 Other</option>
                            </select>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between rounded-lg border p-4 hover:bg-secondary/20">
                            <div>
                                <h3 className="font-medium">Track Location</h3>
                                <p className="text-sm text-muted-foreground">Enable address field for items</p>
                            </div>
                            <input
                                type="checkbox"
                                className="h-6 w-6 rounded border-gray-300 text-primary accent-primary focus:ring-primary"
                                checked={formData.useLocation}
                                onChange={(e) => setFormData({ ...formData, useLocation: e.target.checked })}
                            />
                        </div>

                        <div className="flex items-center justify-between rounded-lg border p-4 hover:bg-secondary/20">
                            <div>
                                <h3 className="font-medium">Track Price</h3>
                                <p className="text-sm text-muted-foreground">Enable price field for items</p>
                            </div>
                            <input
                                type="checkbox"
                                className="h-6 w-6 rounded border-gray-300 text-primary accent-primary focus:ring-primary"
                                checked={formData.usePrice}
                                onChange={(e) => setFormData({ ...formData, usePrice: e.target.checked })}
                            />
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <label className="block text-sm font-medium">Custom Rating Metrics</label>
                            <span className="text-xs text-muted-foreground">{formData.customMetrics.length}/20</span>
                        </div>

                        <div className="space-y-3">
                            {formData.customMetrics.map((metric, index) => (
                                <div key={index} className="flex gap-2">
                                    <input
                                        type="text"
                                        value={metric}
                                        onChange={(e) => handleMetricChange(index, e.target.value)}
                                        className="flex-1 rounded-md border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-primary/20"
                                        placeholder={`Metric ${index + 1}`}
                                    />
                                    <button
                                        onClick={() => removeMetric(index)}
                                        className="flex items-center justify-center rounded-md border p-2 hover:bg-destructive/10 hover:text-destructive disabled:opacity-50"
                                        disabled={formData.customMetrics.length <= 1}
                                    >
                                        <Minus className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}
                        </div>

                        {formData.customMetrics.length < 20 && (
                            <button
                                onClick={addMetric}
                                className="mt-2 flex items-center text-sm font-medium text-primary hover:underline"
                            >
                                <Plus className="mr-1 h-4 w-4" /> Add Metric
                            </button>
                        )}
                    </div>
                )}

                <div className="mt-8 flex justify-between">
                    <button
                        onClick={() => setStep(s => Math.max(1, s - 1))}
                        disabled={step === 1}
                        className="flex items-center rounded-md px-4 py-2 text-sm font-medium disabled:opacity-50 hover:bg-secondary"
                    >
                        <ChevronLeft className="mr-2 h-4 w-4" /> Back
                    </button>

                    {step < 3 ? (
                        <button
                            onClick={() => setStep(s => Math.min(3, s + 1))}
                            disabled={step === 1 && !formData.title}
                            className="flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                        >
                            Next <ChevronRight className="ml-2 h-4 w-4" />
                        </button>
                    ) : (
                        <button
                            onClick={handleSubmit}
                            disabled={loading || formData.customMetrics.some(m => !m.trim())}
                            className="flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                        >
                            {loading ? 'Creating...' : 'Create Ranking'} <Save className="ml-2 h-4 w-4" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
