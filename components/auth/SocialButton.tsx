'use client';

import { LucideIcon } from 'lucide-react';

interface SocialButtonProps {
    icon?: LucideIcon;
    label: string;
    onClick: () => void;
    variant?: 'google' | 'meta' | 'email';
    isLoading?: boolean;
}

export function SocialButton({ icon: Icon, label, onClick, variant = 'email', isLoading }: SocialButtonProps) {
    const bgColors = {
        google: 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50',
        meta: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:opacity-90 border-transparent',
        email: 'bg-gray-900 text-white hover:bg-gray-800 border-transparent'
    };

    return (
        <button
            onClick={onClick}
            disabled={isLoading}
            className={`flex w-full items-center justify-center gap-3 rounded-lg px-4 py-3 font-medium transition-all disabled:opacity-50 ${bgColors[variant]}`}
        >
            {isLoading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
            ) : (
                <>
                    {Icon && <Icon className="h-5 w-5" />}
                    {label}
                </>
            )}
        </button>
    );
}
