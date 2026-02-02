'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { ImageOff } from 'lucide-react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    fallbackText?: string;
}

export function ImageWithFallback({
    src,
    alt,
    className,
    fallbackText,
    ...props
}: ImageWithFallbackProps) {
    const [imgSrc, setImgSrc] = useState<string | null>(src || null);
    const [hasTriedProxy, setHasTriedProxy] = useState(false);
    const [error, setError] = useState(false);

    useEffect(() => {
        setImgSrc(src || null);
        setHasTriedProxy(false);
        setError(false);
    }, [src]);

    const handleError = () => {
        if (!hasTriedProxy && src) {
            // Try the proxy
            setHasTriedProxy(true);
            setImgSrc(`/api/image-proxy?url=${encodeURIComponent(src)}`);
        } else {
            // Proxy failed too, show fallback
            setError(true);
        }
    };

    if (error || !imgSrc) {
        return (
            <div className={cn("flex h-full w-full flex-col items-center justify-center bg-secondary text-muted-foreground", className)}>
                <ImageOff className="h-8 w-8 mb-2 opacity-50" />
                {fallbackText && (
                    <span className="text-xs font-medium text-center px-2">{fallbackText}</span>
                )}
            </div>
        );
    }

    return (
        <img
            src={imgSrc}
            alt={alt}
            className={className}
            onError={handleError}
            referrerPolicy="no-referrer"
            {...props}
        />
    );
}
