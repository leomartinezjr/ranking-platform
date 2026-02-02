'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from './AuthProvider';
import Link from 'next/link';
import { User, LogOut, Settings, List, Bookmark, Trophy } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function UserMenu() {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    // Close on click outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    if (!user) return null;

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 rounded-full p-1 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
                {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="h-9 w-9 rounded-full object-cover border-2 border-primary/10" />
                ) : (
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                        {user.name.charAt(0).toUpperCase()}
                    </div>
                )}
            </button>

            {isOpen && (
                <div
                    className="absolute right-0 top-full mt-3 min-w-[280px] rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-zinc-900 shadow-[0_10px_30px_rgba(0,0,0,0.25)] animate-in fade-in slide-in-from-top-2 duration-200 overflow-hidden"
                    style={{ zIndex: 9999 }}
                >

                    {/* Header Section */}
                    <div className="relative p-5 bg-gray-50 dark:bg-zinc-800">
                        <div className="flex flex-col gap-2 mb-3">
                            <p className="font-bold text-lg text-gray-900 dark:text-gray-100 truncate leading-tight">{user.name}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                        </div>

                        {/* Gamification Badge */}
                        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 dark:bg-blue-950 px-3 py-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                            <span className="flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                            Lvl {user.level} • {user.xp} XP
                        </div>
                    </div>

                    <div className="h-px bg-border" />

                    {/* Menu Items */}
                    <div className="p-2 space-y-1 bg-card">
                        <Link
                            href="/"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors group"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                <List className="h-4 w-4" strokeWidth={2} />
                            </div>
                            My Rankings
                        </Link>
                        <Link
                            href="/saved"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors group"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                <Bookmark className="h-4 w-4" strokeWidth={2} />
                            </div>
                            Saved Lists
                        </Link>
                        <Link
                            href="/achievements"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors group"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                <Trophy className="h-4 w-4" strokeWidth={2} />
                            </div>
                            Achievements
                        </Link>
                        <Link
                            href="/settings"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors group"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                <Settings className="h-4 w-4" strokeWidth={2} />
                            </div>
                            Settings
                        </Link>
                    </div>

                    <div className="h-px bg-gray-200 dark:bg-gray-700 mx-2" />

                    <div className="p-2 bg-white dark:bg-zinc-900">
                        <button
                            onClick={handleLogout}
                            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors group"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 group-hover:bg-red-100 dark:group-hover:bg-red-950 transition-colors">
                                <LogOut className="h-4 w-4" strokeWidth={2} />
                            </div>
                            Logout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
