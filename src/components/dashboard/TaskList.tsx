
import { Timeframe } from '@/data/time-data';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '../ui/button';
import { Pause, Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import { projectData } from '@/data/projects';

export interface Project {
  id: number;
  title: string;
  description: string;
  time: string;
  image: string;
  hint: string;
}

interface TaskListProps {
  timeframe: Timeframe;
  tasks: Project[];
  activeTaskId: number | null;
  onTogglePlay: (taskId: number) => void;
}

const formatTime = (timeStr: string) => {
    const [hours = 0, minutes = 0, seconds = 0] = timeStr.split(/h|m|s/).map(s => parseInt(s.trim(), 10) || 0);
    const h = String(hours).padStart(2, '0');
    const m = String(minutes).padStart(2, '0');
    const s = String(seconds).padStart(2, '0');
    return `${h}:${m}:${s}`;
}


export function TaskList({ timeframe, tasks, activeTaskId, onTogglePlay }: TaskListProps) {
  const dailyTasks = projectData.daily;
  const weeklyTasks = projectData.weekly;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Today</h2>
        <div className="space-y-4">
          {tasks.map((item) => (
            <Card key={item.id} className={cn("overflow-hidden bg-card transition-all", activeTaskId === item.id && "ring-2 ring-primary")}>
              <CardContent className="p-4 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="flex-grow">
                    <p className="font-semibold text-lg">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{activeTaskId === item.id ? formatTime(item.time) : item.description}</p>
                    <Button variant="secondary" size="sm" className="mt-2" onClick={() => onTogglePlay(item.id)}>
                      {activeTaskId === item.id ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
                      {activeTaskId === item.id ? 'Pause' : 'Play'}
                    </Button>
                  </div>
                </div>
                <Image src={item.image} alt={item.title} width={80} height={80} className="rounded-md" data-ai-hint={item.hint} />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">This Week</h2>
        <div className="space-y-4">
          {weeklyTasks.map((item) => (
            <Card key={item.id} className="overflow-hidden bg-card">
              <CardContent className="p-4 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="flex-grow">
                    <p className="font-semibold text-lg">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    <Button variant="link" className="p-0 h-auto text-primary text-base">{item.time}</Button>
                  </div>
                </div>
                 <Image src={item.image} alt={item.title} width={80} height={80} className="rounded-md" data-ai-hint={item.hint} />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
