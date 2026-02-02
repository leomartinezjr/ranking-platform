'use client';

import { useState } from 'react';

interface CategoryFilterProps {
    selectedCategory: string | null;
    onCategoryChange: (category: string | null) => void;
}

const categories = [
    { id: null, label: 'All', icon: '🌐' },
    { id: 'movies', label: 'Movies', icon: '🎬' },
    { id: 'music', label: 'Music', icon: '🎵' },
    { id: 'games', label: 'Games', icon: '🎮' },
    { id: 'food', label: 'Food', icon: '🍕' },
    { id: 'books', label: 'Books', icon: '📚' },
    { id: 'travel', label: 'Travel', icon: '✈️' },
    { id: 'sports', label: 'Sports', icon: '⚽' },
    { id: 'tech', label: 'Tech', icon: '💻' },
    { id: 'other', label: 'Other', icon: '📌' },
];

export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
    return (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
                <button
                    key={category.id || 'all'}
                    onClick={() => onCategoryChange(category.id)}
                    className={`
                        flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
                        whitespace-nowrap transition-all duration-200
                        ${selectedCategory === category.id
                            ? 'bg-primary text-primary-foreground shadow-md scale-105'
                            : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                        }
                    `}
                >
                    <span>{category.icon}</span>
                    <span>{category.label}</span>
                </button>
            ))}
        </div>
    );
}
