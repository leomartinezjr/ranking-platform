'use client';

import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface StarRatingProps {
    max?: number;
    value: number;
    onChange?: (value: number) => void;
    readOnly?: boolean;
}

export function StarRating({ max = 5, value, onChange, readOnly = false }: StarRatingProps) {
    const [hoverValue, setHoverValue] = useState<number | null>(null);

    return (
        <div className="flex gap-1">
            {Array.from({ length: max }).map((_, i) => {
                const rating = i + 1;
                const isFilled = (hoverValue ?? value) >= rating;

                return (
                    <button
                        key={i}
                        type="button"
                        className={cn(
                            "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-sm",
                            readOnly ? "cursor-default" : "cursor-pointer"
                        )}
                        onClick={() => !readOnly && onChange?.(rating)}
                        onMouseEnter={() => !readOnly && setHoverValue(rating)}
                        onMouseLeave={() => !readOnly && setHoverValue(null)}
                        disabled={readOnly}
                    >
                        <Star
                            className={cn(
                                "h-6 w-6 transition-all",
                                isFilled ? "fill-yellow-500 text-yellow-500" : "text-muted-foreground",
                                !readOnly && "hover:scale-110"
                            )}
                        />
                    </button>
                );
            })}
        </div>
    );
}
