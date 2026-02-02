'use client';

import { Lock } from 'lucide-react';

interface MysteryCardProps {
    itemsToUnlock: number;
}

export function MysteryCard({ itemsToUnlock }: MysteryCardProps) {
    return (
        <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border bg-muted/30 p-6 transition-all hover:scale-[1.02] hover:shadow-xl">
            {/* Background Image with Blur */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-50 blur-[20px] transition-all duration-500"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop)' }}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-background/40 backdrop-blur-sm" />

            {/* Content */}
            <div className="relative flex h-full flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-background/80 shadow-lg backdrop-blur mb-4 transform transition-transform group-hover:scale-110 group-hover:rotate-12">
                    <Lock className="h-6 w-6 text-muted-foreground" />
                </div>

                <h3 className="text-lg font-bold tracking-tight mb-2">Mystery Slot</h3>
                <p className="text-sm text-muted-foreground max-w-[80%]">
                    Create <span className="font-bold text-primary">{itemsToUnlock} more items</span> to unlock this slot.
                </p>
            </div>

            {/* Border gradient on hover? Maybe simple border for now. */}
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-foreground/10" />
        </div>
    );
}
