
'use client';

import { useState } from 'react';
import type { Timeframe } from '@/data/time-data';
import { ProfileCard } from '@/components/dashboard/ProfileCard';
import { Plus, Settings } from 'lucide-react';
import { AddTaskForm } from '@/components/dashboard/AddTaskForm';
import { Sidebar, SidebarContent, SidebarHeader, SidebarTrigger, SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { TimeframeSwitcher } from '@/components/dashboard/TimeframeSwitcher';
import { HoursChart } from '@/components/dashboard/HoursChart';
import { TaskList } from '@/components/dashboard/TaskList';
import { PomodoroTimer } from '@/components/dashboard/PomodoroTimer';
import Link from 'next/link';


export default function Home() {
  const [timeframe, setTimeframe] = useState<Timeframe>('daily');


  const handleAddTask = () => {
    // ...
  };


  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="flex items-center justify-between">
          <h1 className="text-xl font-bold">Time Tracker</h1>
          <div className="flex items-center">
            <AddTaskForm onAddTask={handleAddTask} projects={[]}>
              <Button variant="ghost" size="icon">
                <Plus />
              </Button>
            </AddTaskForm>
            <Link href="/settings">
              <Button variant="ghost" size="icon">
                <Settings />
              </Button>
            </Link>
          </div>
        </SidebarHeader>
        <SidebarContent className="p-4 space-y-6">
          <ProfileCard />
          <TimeframeSwitcher selected={timeframe} onSelect={setTimeframe} />
          <HoursChart timeframe={timeframe} />
          <TaskList timeframe={timeframe} />
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="flex flex-col items-center justify-center p-4">
          <header className="flex w-full items-center justify-start p-2 md:hidden">
             <SidebarTrigger />
          </header>
          <div className="flex-grow w-full max-w-md flex items-center justify-center">
            <PomodoroTimer />
          </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
