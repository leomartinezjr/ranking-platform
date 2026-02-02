'use client';

import { ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export type SortOption = 'recent' | 'alphabetical' | 'items' | 'updated';

interface SortDropdownProps {
    selectedSort: SortOption;
    onSortChange: (sort: SortOption) => void;
}

const sortOptions = [
    { id: 'recent' as SortOption, label: 'Most Recent', icon: '🕐' },
    { id: 'alphabetical' as SortOption, label: 'A-Z', icon: '🔤' },
    { id: 'items' as SortOption, label: 'Most Items', icon: '📊' },
    { id: 'updated' as SortOption, label: 'Last Updated', icon: '🔄' },
];

export function SortDropdown({ selectedSort, onSortChange }: SortDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const selectedOption = sortOptions.find(opt => opt.id === selectedSort) || sortOptions[0];

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
            >
                <span className="text-sm font-medium">Sort: {selectedOption.label}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-lg border border-border bg-card shadow-lg z-10 overflow-hidden">
                    {sortOptions.map((option) => (
                        <button
                            key={option.id}
                            onClick={() => {
                                onSortChange(option.id);
                                setIsOpen(false);
                            }}
                            className={`
                                w-full flex items-center gap-3 px-4 py-3 text-sm
                                transition-colors text-left
                                ${selectedSort === option.id
                                    ? 'bg-primary/10 text-primary font-medium'
                                    : 'hover:bg-secondary/50 text-foreground'
                                }
                            `}
                        >
                            <span>{option.icon}</span>
                            <span>{option.label}</span>
                            {selectedSort === option.id && (
                                <span className="ml-auto text-primary">✓</span>
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
