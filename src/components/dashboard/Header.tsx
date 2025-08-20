import type { ReactNode } from 'react';
import { Button } from '../ui/button';
import { Plus } from 'lucide-react';

export function Header({ children }: { children?: ReactNode }) {
  return (
    <header className="flex items-center justify-between">
      <h1 className="text-2xl font-bold text-foreground">Time Tracker</h1>
      {children}
    </header>
  );
}
