'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Preferences } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (provider: 'google' | 'meta' | 'email', email?: string) => Promise<void>;
    logout: () => void;
    updateProfile: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const defaultPreferences: Preferences = {
    theme: 'system',
    defaultPrivacy: 'public',
    defaultView: 'grid',
    notifications: {
        email: true,
        push: true,
        marketing: false
    }
};

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Hydrate from local storage
        const storedUser = localStorage.getItem('rp_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = async (provider: 'google' | 'meta' | 'email', email?: string) => {
        setIsLoading(true);

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        const mockUser: User = {
            id: uuidv4(),
            name: provider === 'email' ? (email?.split('@')[0] || 'User') : 'Leo Sakura',
            email: email || 'leo@example.com',
            avatar: provider === 'google'
                ? 'https://lh3.googleusercontent.com/a/ACg8ocIqC6X3=s96-c' // Generic Google-like
                : undefined,
            provider,
            xp: 150,
            level: 3,
            preferences: defaultPreferences
        };

        setUser(mockUser);
        localStorage.setItem('rp_user', JSON.stringify(mockUser));
        setIsLoading(false);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('rp_user');
    };

    const updateProfile = (updates: Partial<User>) => {
        if (!user) return;
        console.log('📝 Updating profile with:', updates);
        const updatedUser = { ...user, ...updates };
        console.log('👤 Updated user object:', updatedUser);
        setUser(updatedUser);
        localStorage.setItem('rp_user', JSON.stringify(updatedUser));
        console.log('💾 Saved to localStorage');
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
