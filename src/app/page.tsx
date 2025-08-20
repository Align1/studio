'use client';

import { useState } from 'react';
import type { Timeframe } from '@/data/time-data';
import { Header } from '@/components/dashboard/Header';
import { TimeframeSwitcher } from '@/components/dashboard/TimeframeSwitcher';
import { HoursChart } from '@/components/dashboard/HoursChart';
import { TaskList } from '@/components/dashboard/TaskList';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';

export default function Home() {
  const [timeframe, setTimeframe] = useState<Timeframe>('weekly');

  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col items-center">
      <div className="w-full max-w-md mx-auto p-4 sm:p-6 space-y-6">
        <Header />
        <TimeframeSwitcher selected={timeframe} onSelect={setTimeframe} />
        <HoursChart timeframe={timeframe} />
        <TaskList timeframe={timeframe} />
      </div>
      <Button
        size="lg"
        className="fixed bottom-8 right-8 h-16 w-16 rounded-full bg-primary shadow-lg"
      >
        <Play className="h-8 w-8 text-primary-foreground" />
        <span className="sr-only">Start Timer</span>
      </Button>
    </div>
  );
}
