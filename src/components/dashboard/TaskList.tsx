import { timeData, Timeframe } from '@/data/time-data';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '../ui/button';

interface TaskListProps {
  timeframe: Timeframe;
}

const projectData = {
  daily: [
    { id: 1, title: 'Project A', description: '8:00 AM - 12:00 PM', time: '4h 0m', image: 'https://placehold.co/100x100.png', hint: 'abstract art' },
    { id: 2, title: 'Meeting with Client', description: '1:00 PM - 3:00 PM', time: '2h 0m', image: 'https://placehold.co/100x100.png', hint: 'neutral tones' },
    { id: 3, title: 'Project B', description: '3:30 PM - 5:30 PM', time: '2h 0m', image: 'https://placehold.co/100x100.png', hint: 'minimalist design' },
  ],
  weekly: [
    { id: 1, title: 'Project A', description: 'Project A', time: '20h 0m', image: 'https://placehold.co/100x100.png', hint: 'abstract shape' },
    { id: 2, title: 'Meeting with Client', description: 'Meeting with Client', time: '10h 0m', image: 'https://placehold.co/100x100.png', hint: 'archway beige' },
    { id: 3, title: 'Project B', description: 'Project B', time: '15h 0m', image: 'https://placehold.co/100x100.png', hint: 'lines art' },
  ],
  monthly: [
    { id: 1, title: 'Project A', description: 'Project A', time: '80h 0m', image: 'https://placehold.co/100x100.png', hint: 'simple form' },
    { id: 2, title: 'Meeting with Client', description: 'Meeting with Client', time: '40h 0m', image: 'https://placehold.co/100x100.png', hint: 'geometric design' },
    { id: 3, title: 'Project B', description: 'Project B', time: '60h 0m', image: 'https://placehold.co/100x100.png', hint: 'modern sculpture' },
  ]
}

export function TaskList({ timeframe }: TaskListProps) {
  const timeframeTitle = timeframe.charAt(0).toUpperCase() + timeframe.slice(1);
  const data = projectData[timeframe] || projectData.daily;
  const sectionTitle = timeframe === 'daily' ? 'Today' : `This ${timeframeTitle}`;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">{sectionTitle}</h2>
      <div className="space-y-3">
        {data.map((item) => (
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
        <Button variant="secondary" className="flex-1">Play</Button>
      </div>
    </div>
  );
}
