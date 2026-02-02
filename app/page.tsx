import { store } from '@/lib/store';
import { ClientHome } from '@/components/home/ClientHome';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const rankings = await store.getRankings();
  const stats = await store.getStats();

  // Find featured ranking (prioritize explicitly featured, else maybe newest or none)
  const featuredRanking = rankings.find(r => r.isFeatured) || null;

  return (
    <ClientHome
      stats={stats}
      rankings={rankings}
      featuredRanking={featuredRanking}
    />
  );
}
