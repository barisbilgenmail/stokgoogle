import { Icons } from '@/components/icons';

export function Header() {
  return (
    <header className="bg-card shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Icons.Logo className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold tracking-tight font-headline">
              StockPilot
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
