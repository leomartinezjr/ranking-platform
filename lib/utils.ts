import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function extractRealImageUrl(url: string): string {
    try {
        const urlObj = new URL(url);
        // Check for Google Image Search URL
        if ((urlObj.hostname.includes('google.') || urlObj.hostname.includes('googleusercontent.')) && urlObj.href.includes('imgurl=')) {
            const imgUrl = urlObj.searchParams.get('imgurl');
            if (imgUrl) return decodeURIComponent(imgUrl);
        }
        return url;
    } catch (e) {
        // If invalid URL, return as is (let the validator or img tag handle it)
        return url;
    }
}
