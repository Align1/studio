
'use client';

import { useState } from 'react';
import type { Timeframe } from '@/data/time-data';
import { timeData } from '@/data/time-data';
import { ProfileCard } from '@/components/dashboard/ProfileCard';
import { TimeCard } from '@/components/dashboard/TimeCard';
import { PomodoroTimer } from '@/components/dashboard/PomodoroTimer';
import { Header } from '@/components/dashboard/Header';
import { TaskList } from '@/components/dashboard/TaskList';
import { HoursChart } from '@/components/dashboard/HoursChart';

export default function Home() {
  const [timeframe, setTimeframe] = useState<Timeframe>('weekly');

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4 lg:p-8">
      <div className="w-full max-w-6xl space-y-8">
        <Header />
        <main className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <HoursChart timeframe={timeframe} />
            <TaskList timeframe={timeframe} />
          </div>
          <div className="space-y-8">
            <ProfileCard
              selectedTimeframe={timeframe}
              setTimeframe={setTimeframe}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
