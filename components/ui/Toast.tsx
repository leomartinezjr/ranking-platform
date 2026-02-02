'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastProps {
    type: ToastType;
    message: string;
    onClose: () => void;
}

const toastConfig = {
    success: {
        icon: CheckCircle,
        bgColor: 'bg-green-50 dark:bg-green-950',
        borderColor: 'border-green-200 dark:border-green-800',
        textColor: 'text-green-800 dark:text-green-200',
        iconColor: 'text-green-600 dark:text-green-400',
    },
    error: {
        icon: XCircle,
        bgColor: 'bg-red-50 dark:bg-red-950',
        borderColor: 'border-red-200 dark:border-red-800',
        textColor: 'text-red-800 dark:text-red-200',
        iconColor: 'text-red-600 dark:text-red-400',
    },
    info: {
        icon: Info,
        bgColor: 'bg-blue-50 dark:bg-blue-950',
        borderColor: 'border-blue-200 dark:border-blue-800',
        textColor: 'text-blue-800 dark:text-blue-200',
        iconColor: 'text-blue-600 dark:text-blue-400',
    },
    warning: {
        icon: AlertTriangle,
        bgColor: 'bg-yellow-50 dark:bg-yellow-950',
        borderColor: 'border-yellow-200 dark:border-yellow-800',
        textColor: 'text-yellow-800 dark:text-yellow-200',
        iconColor: 'text-yellow-600 dark:text-yellow-400',
    },
};

export function Toast({ type, message, onClose }: ToastProps) {
    const [isVisible, setIsVisible] = useState(false);
    const config = toastConfig[type];
    const Icon = config.icon;

    useEffect(() => {
        // Trigger animation
        setTimeout(() => setIsVisible(true), 10);
    }, []);

    const handleClose = () => {
        setIsVisible(false);
        setTimeout(onClose, 300); // Wait for animation
    };

    return (
        <div
            className={`
                pointer-events-auto
                flex items-center gap-3 
                min-w-[300px] max-w-md
                px-4 py-3 
                rounded-lg border shadow-lg
                transition-all duration-300 ease-out
                ${config.bgColor} ${config.borderColor}
                ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
            `}
        >
            <Icon className={`h-5 w-5 flex-shrink-0 ${config.iconColor}`} />
            <p className={`flex-1 text-sm font-medium ${config.textColor}`}>
                {message}
            </p>
            <button
                onClick={handleClose}
                className={`flex-shrink-0 rounded-md p-1 hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${config.textColor}`}
            >
                <X className="h-4 w-4" />
            </button>
        </div>
    );
}
