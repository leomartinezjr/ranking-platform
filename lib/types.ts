export interface Ranking {
    id: string;
    title: string;
    description?: string;
    coverImage?: string;
    useLocation: boolean;
    usePrice: boolean;
    customMetrics: string[];
    createdAt: string;
    category?: string;
    isFeatured?: boolean;
    isPrivate?: boolean;
}

export interface Item {
    id: string;
    rankingId: string;
    name: string;
    photo?: string;
    description?: string;
    address?: string;
    price?: string;
    ratings: Record<string, number>; // metric name -> score (1-5)
    averageScore: number;
}

export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    provider: 'google' | 'meta' | 'email';
    bio?: string;
    xp: number;
    level: number;
    preferences: Preferences;
}

export interface Preferences {
    theme: 'dark' | 'light' | 'system';
    defaultPrivacy: 'public' | 'private';
    defaultView: 'grid' | 'list';
    notifications: {
        email: boolean;
        push: boolean;
        marketing: boolean;
    };
}
