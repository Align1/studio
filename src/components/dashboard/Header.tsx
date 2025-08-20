import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="flex items-center justify-between">
      <h1 className="text-2xl font-bold text-foreground">Time Tracker</h1>
      <Button variant="ghost" size="icon">
        <Plus className="h-6 w-6" />
        <span className="sr-only">Add new entry</span>
      </Button>
    </header>
  );
}
