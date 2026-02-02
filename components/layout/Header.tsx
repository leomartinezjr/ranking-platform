'use client';

import Link from 'next/link';
import { useAuth } from '@/components/auth/AuthProvider';
import { UserMenu } from '@/components/auth/UserMenu';
import { LayoutGrid, Search, Plus } from 'lucide-react';

export function Header() {
    const { user, isLoading } = useAuth();

    return (
        <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-6 max-w-5xl">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <LayoutGrid className="h-5 w-5" />
                    </div>
                    <span>RankIfy</span>
                </Link>

                <div className="flex items-center gap-4">
                    {!isLoading && (
                        user ? (
                            <UserMenu />
                        ) : (
                            <Link
                                href="/login"
                                className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                            >
                                Sign In
                            </Link>
                        )
                    )}
                </div>
            </div>
        </header>
    );
}
