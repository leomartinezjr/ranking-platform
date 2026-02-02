'use client';

import { useAuth } from '@/components/auth/AuthProvider';
import { useTheme } from '@/components/theme/ThemeProvider';
import { useToast } from '@/components/ui/ToastProvider';
import { User, Bell, Shield, Moon, Monitor, Sun, Trash2, Download, LogOut, Camera } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
    const { user, updateProfile, logout } = useAuth();
    const { theme, setTheme } = useTheme();
    const { success, error, info } = useToast();
    const router = useRouter();

    if (!user) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <p className="text-muted-foreground">Please sign in to view settings.</p>
                <button onClick={() => router.push('/login')} className="mt-4 text-primary underline">Go to Login</button>
            </div>
        );
    }

    const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
        setTheme(newTheme);
        updateProfile({
            preferences: {
                ...user.preferences,
                theme: newTheme
            }
        });
        success(`Theme changed to ${newTheme}`);
    };

    const handleExport = () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(user, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "user_data.json");
        document.body.appendChild(downloadAnchorNode); // required for firefox
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
        success('Data exported successfully!');
    };

    return (
        <div className="min-h-screen bg-background pb-20">


            <main className="container mx-auto max-w-3xl px-6 py-8">
                <h1 className="text-3xl font-bold mb-8 text-foreground">Settings</h1>

                <div className="space-y-8">
                    {/* Profile Section */}
                    <section className="space-y-4">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <User className="h-5 w-5 text-primary" /> Profile
                        </h2>
                        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                                <div className="relative group cursor-pointer">
                                    {user.avatar ? (
                                        <img src={user.avatar} alt={user.name} className="h-20 w-20 rounded-full object-cover border-2 border-primary/20" />
                                    ) : (
                                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-foreground">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Camera className="h-6 w-6 text-white" />
                                    </div>
                                </div>
                                <div className="flex-1 space-y-4 w-full">
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Display Name</label>
                                            <input
                                                type="text"
                                                value={user.name}
                                                onChange={(e) => updateProfile({ name: e.target.value })}
                                                className="w-full rounded-md border border-border p-2 bg-background text-foreground"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Email</label>
                                            <input
                                                type="email"
                                                value={user.email}
                                                disabled
                                                className="w-full rounded-md border p-2 bg-secondary/50 text-muted-foreground cursor-not-allowed"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Bio</label>
                                        <textarea
                                            value={user.bio || ''}
                                            onChange={(e) => updateProfile({ bio: e.target.value })}
                                            placeholder="Tell us about yourself..."
                                            className="w-full rounded-md border border-border p-2 bg-background text-foreground min-h-[80px]"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Preferences Section */}
                    <section className="space-y-4">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <Monitor className="h-5 w-5 text-primary" /> App Preferences
                        </h2>
                        <div className="rounded-xl border border-border bg-card p-6 shadow-sm space-y-6">

                            <div className="space-y-3">
                                <label className="text-sm font-medium">Appearance</label>
                                <div className="grid grid-cols-3 gap-3">
                                    <button
                                        onClick={() => handleThemeChange('light')}
                                        className={`relative flex flex-col items-center gap-2 rounded-lg border p-4 hover:bg-secondary/50 transition-colors ${theme === 'light' ? 'border-primary ring-2 ring-primary bg-primary/10' : ''}`}
                                    >
                                        {theme === 'light' && (
                                            <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-primary flex items-center justify-center">
                                                <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                        )}
                                        <Sun className="h-6 w-6" />
                                        <span className="text-xs font-medium">Light</span>
                                    </button>
                                    <button
                                        onClick={() => handleThemeChange('dark')}
                                        className={`relative flex flex-col items-center gap-2 rounded-lg border p-4 hover:bg-secondary/50 transition-colors ${theme === 'dark' ? 'border-primary ring-2 ring-primary bg-primary/10' : ''}`}
                                    >
                                        {theme === 'dark' && (
                                            <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-primary flex items-center justify-center">
                                                <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                        )}
                                        <Moon className="h-6 w-6" />
                                        <span className="text-xs font-medium">Dark</span>
                                    </button>
                                    <button
                                        onClick={() => handleThemeChange('system')}
                                        className={`relative flex flex-col items-center gap-2 rounded-lg border p-4 hover:bg-secondary/50 transition-colors ${theme === 'system' ? 'border-primary ring-2 ring-primary bg-primary/10' : ''}`}
                                    >
                                        {theme === 'system' && (
                                            <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-primary flex items-center justify-center">
                                                <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                        )}
                                        <Monitor className="h-6 w-6" />
                                        <span className="text-xs font-medium">System</span>
                                    </button>
                                </div>
                            </div>


                            <div className="space-y-3 pt-4">
                                <label className="text-sm font-medium">Default Privacy</label>
                                <p className="text-xs text-muted-foreground mb-3">Set new rankings to private by default</p>
                                <div className="flex items-center justify-between rounded-lg border p-4 bg-background">
                                    <div className="flex items-center gap-3">
                                        <Shield className="h-5 w-5 text-muted-foreground" />
                                        <div>
                                            <p className="text-sm font-medium">
                                                {user.preferences.defaultPrivacy === 'private' ? 'Private by Default' : 'Public by Default'}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                New rankings will be {user.preferences.defaultPrivacy}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => updateProfile({
                                            preferences: {
                                                ...user.preferences,
                                                defaultPrivacy: user.preferences.defaultPrivacy === 'public' ? 'private' : 'public'
                                            }
                                        })}
                                        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${user.preferences.defaultPrivacy === 'private' ? 'bg-primary' : 'bg-gray-300'}`}
                                    >
                                        <span
                                            className={`pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform ${user.preferences.defaultPrivacy === 'private' ? 'translate-x-5' : 'translate-x-0'}`}
                                        />
                                    </button>
                                </div>
                            </div>

                        </div>
                    </section>

                    {/* Account Actions */}
                    <section className="space-y-4">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <Shield className="h-5 w-5 text-primary" /> Account
                        </h2>
                        <div className="rounded-xl border border-border bg-card p-6 shadow-sm space-y-4">
                            <button onClick={handleExport} className="flex w-full items-center justify-center rounded-lg p-3 hover:bg-secondary transition-colors text-left">
                                <div className="flex items-center gap-3 w-full">
                                    <Download className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="font-medium">Export Data</p>
                                        <p className="text-xs text-muted-foreground">Download a copy of all your rankings</p>
                                    </div>
                                </div>
                            </button>
                            <button onClick={() => { logout(); router.push('/login'); }} className="flex w-full items-center justify-between rounded-lg p-3 hover:bg-destructive/10 transition-colors text-left text-destructive">
                                <div className="flex items-center gap-3">
                                    <LogOut className="h-5 w-5" />
                                    <div>
                                        <p className="font-medium">Sign Out</p>
                                        <p className="text-xs opacity-70">Log out of your account on this device</p>
                                    </div>
                                </div>
                            </button>
                            <div className="border-t pt-4 mt-4">
                                <button className="flex w-full items-center gap-2 text-destructive hover:underline text-sm font-medium">
                                    <Trash2 className="h-4 w-4" /> Delete Account
                                </button>
                            </div>
                        </div>
                    </section>

                </div>
            </main>
        </div>
    );
}
