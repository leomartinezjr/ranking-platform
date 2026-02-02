'use client';

import { useState } from 'react';
import { Share2 } from 'lucide-react';
import { ShareModal } from '@/components/ui/ShareModal';

interface ShareButtonProps {
    rankingId: string;
    rankingTitle: string;
}

export function ShareButton({ rankingId, rankingTitle }: ShareButtonProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-foreground"
                title="Share Ranking"
            >
                <Share2 className="h-5 w-5" />
            </button>

            <ShareModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                rankingId={rankingId}
                rankingTitle={rankingTitle}
            />
        </>
    );
}
