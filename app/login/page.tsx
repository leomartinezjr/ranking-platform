'use client';

import { useState } from 'react';
import { useAuth } from '@/components/auth/AuthProvider';
import { SocialButton } from '@/components/auth/SocialButton';
import { Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
    const { login } = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [isEmailSent, setIsEmailSent] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSocialLogin = async (provider: 'google' | 'meta') => {
        setIsLoading(true);
        await login(provider);
        router.push('/');
    };

    const handleEmailLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate Magic Link sending
        setTimeout(() => {
            setIsEmailSent(true);
            setIsLoading(false);
            // Auto-login for demo purposes after "clicking link"
            setTimeout(async () => {
                await login('email', email);
                router.push('/');
            }, 2000);
        }, 1500);
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-secondary/30 p-6">
            <div className="w-full max-w-md space-y-8 rounded-2xl bg-card p-8 shadow-xl border">
                <div className="text-center">
                    <h1 className="text-3xl font-bold tracking-tight">Welcome Back</h1>
                    <p className="mt-2 text-muted-foreground">Sign in to manage your rankings</p>
                </div>

                {!isEmailSent ? (
                    <>
                        <div className="space-y-4">
                            <SocialButton
                                label="Continue with Google"
                                onClick={() => handleSocialLogin('google')}
                                variant="google"
                                isLoading={isLoading}
                            />
                            <SocialButton
                                label="Continue with Instagram"
                                onClick={() => handleSocialLogin('meta')}
                                variant="meta"
                                isLoading={isLoading}
                            />
                        </div>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-card px-2 text-muted-foreground">Or continue with email</span>
                            </div>
                        </div>

                        <form onSubmit={handleEmailLogin} className="space-y-4">
                            <div>
                                <label htmlFor="email" className="sr-only">Email address</label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full rounded-lg border bg-background p-3 placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary"
                                    placeholder="name@example.com"
                                    disabled={isLoading}
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
                            >
                                {isLoading ? 'Sending Link...' : 'Send Magic Link'}
                                {!isLoading && <ArrowRight className="h-4 w-4" />}
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="flex flex-col items-center space-y-4 py-8 text-center animate-in fade-in zoom-in-95">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600 mb-2">
                            <CheckCircle2 className="h-8 w-8" />
                        </div>
                        <h3 className="text-xl font-semibold">Check your inbox</h3>
                        <p className="text-muted-foreground">
                            We sent a magic link to <span className="font-medium text-foreground">{email}</span>.
                            <br />Click the link to sign in.
                        </p>
                        <p className="text-xs text-muted-foreground mt-4 italic">
                            (Simulating click... redirecting in 2s)
                        </p>
                    </div>
                )}

                <p className="text-center text-xs text-muted-foreground">
                    By clicking continue, you agree to our <Link href="#" className="underline hover:text-primary">Terms of Service</Link> and <Link href="#" className="underline hover:text-primary">Privacy Policy</Link>.
                </p>
            </div>
        </div>
    );
}
