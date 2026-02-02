'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    resolvedTheme: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<Theme>('system');
    const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');

    useEffect(() => {
        // Load theme from localStorage
        const stored = localStorage.getItem('rp_theme') as Theme;
        if (stored) {
            setThemeState(stored);
        }
    }, []);

    useEffect(() => {
        const root = window.document.documentElement;
        const body = window.document.body;

        // Remove both classes first
        root.classList.remove('light', 'dark');

        let effectiveTheme: 'light' | 'dark' = 'light';

        if (theme === 'system') {
            const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            effectiveTheme = systemTheme;
        } else {
            effectiveTheme = theme;
        }

        // Add the theme class
        root.classList.add(effectiveTheme);
        setResolvedTheme(effectiveTheme);

        // DIRECT STYLE INJECTION - This ensures dark mode works
        if (effectiveTheme === 'dark') {
            body.style.backgroundColor = '#121212';
            body.style.color = '#fafafa';
        } else {
            body.style.backgroundColor = '';
            body.style.color = '';
        }

        console.log('🎨 Theme applied:', effectiveTheme, '(from setting:', theme, ')');
        console.log('📍 Body background:', body.style.backgroundColor);
    }, [theme]);

    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
        localStorage.setItem('rp_theme', newTheme);
        console.log('💾 Theme saved:', newTheme);
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
