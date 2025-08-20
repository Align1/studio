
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

export function TaskList({ timeframe, tasks, activeTaskId, onTogglePlay }: TaskListProps) {
  const timeframeTitle = timeframe.charAt(0).toUpperCase() + timeframe.slice(1);
  const data = tasks;
  const sectionTitle = timeframe === 'daily' ? 'Today' : `This ${timeframeTitle}`;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">{sectionTitle}</h2>
      <div className="space-y-3">
        {data.map((item) => (
          <Card key={item.id} className={cn("overflow-hidden bg-card transition-all", activeTaskId === item.id && "ring-2 ring-primary")}>
            <CardContent className="p-3 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <Image src={item.image} alt={item.title} width={64} height={64} className="rounded-md" data-ai-hint={item.hint} />
                <div className="flex-grow">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                  <Button variant="link" className="p-0 h-auto text-primary">{item.time}</Button>
                </div>
              </div>
               <Button size="icon" variant="ghost" onClick={() => onTogglePlay(item.id)}>
                {activeTaskId === item.id ? <Pause /> : <Play />}
              </Button>
            </CardContent>
          </Card>
        ))}
        {timeframe === 'weekly' && (
          <>
            <h2 className="text-xl font-bold pt-4">This Week</h2>
            {projectData.weekly.map((item) => (
            <Card key={item.id} className="overflow-hidden bg-card">
                <CardContent className="p-3 flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <Image src={item.image} alt={item.title} width={64} height={64} className="rounded-md" data-ai-hint={item.hint} />
                    <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    <Button variant="link" className="p-0 h-auto text-primary">{item.time}</Button>
                    </div>
                </div>
                </CardContent>
            </Card>
            ))}
          </>
        )}
      </div>
      <div className="flex gap-2 pt-4">
        <Button className="flex-1">Start Session</Button>
        <Button variant="secondary" className="flex-1" onClick={() => onTogglePlay(activeTaskId!)} disabled={activeTaskId === null}>
           {activeTaskId !== null ? <Pause className="mr-2"/> : <Play className="mr-2"/>}
           {activeTaskId !== null ? 'Pause' : 'Play'}
        </Button>
      </div>
    </div>
  );
}

