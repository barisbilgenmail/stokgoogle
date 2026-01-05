import Dashboard from '@/components/dashboard';
import { initialInventory } from '@/lib/data';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Dashboard initialItems={initialInventory} />
    </main>
  );
}
