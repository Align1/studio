
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="flex items-center justify-between">
      <h1 className="text-2xl font-bold text-foreground">Time Tracker</h1>
      <Button>
        <Plus className="h-4 w-4 mr-2" />
        Add Task
      </Button>
    </header>
  );
}
