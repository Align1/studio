
'use client';

import { useState } from 'react';
import type { Timeframe, TimeTrackingItem } from '@/data/time-data';
import { timeData as initialTimeData } from '@/data/time-data';
import { ProfileCard } from '@/components/dashboard/ProfileCard';
import { Plus } from 'lucide-react';
import { AddTaskForm } from '@/components/dashboard/AddTaskForm';
import { Sidebar, SidebarContent, SidebarHeader, SidebarTrigger, SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { TimeframeSwitcher } from '@/components/dashboard/TimeframeSwitcher';
import { HoursChart } from '@/components/dashboard/HoursChart';
import { TaskList } from '@/components/dashboard/TaskList';
import { PomodoroTimer } from '@/components/dashboard/PomodoroTimer';

export default function Home() {
  const [timeframe, setTimeframe] = useState<Timeframe>('daily');
  const [timeData, setTimeData] = useState(initialTimeData);

  const handleAddTask = (newTask: Omit<TimeTrackingItem, 'icon' | 'color' | 'timeframes'>) => {
    const newTimeTrackingItem: TimeTrackingItem = {
      ...newTask,
      icon: Plus,
      color: '#4f4f4f',
      timeframes: {
        daily: { current: 0, previous: 0 },
        weekly: { current: 0, previous: 0 },
        monthly: { current: 0, previous: 0 },
      },
    };

    const projectExists = timeData.some(item => item.title === newTask.project);

    if (projectExists) {
        setTimeData(
            timeData.map(item => 
                item.title === newTask.project 
                    ? { ...item, description: `${item.description}, ${newTask.title}` } 
                    : item
            )
        );
    } else {
        const newProject: TimeTrackingItem = {
            title: newTask.project,
            description: newTask.title,
            icon: Plus,
            color: '#4f4f4f',
            timeframes: {
              daily: { current: 0, previous: 0 },
              weekly: { current: 0, previous: 0 },
              monthly: { current: 0, previous: 0 },
            },
        };
        setTimeData(prev => [...prev, newProject]);
    }
  };


  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="flex items-center justify-between">
          <h1 className="text-xl font-bold">Time Tracker</h1>
          <AddTaskForm onAddTask={handleAddTask} projects={timeData.map(t => t.title)}>
            <Button variant="ghost" size="icon">
              <Plus />
            </Button>
          </AddTaskForm>
        </SidebarHeader>
        <SidebarContent className="p-4 space-y-6">
          <ProfileCard selectedTimeframe={timeframe} setTimeframe={setTimeframe} />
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
