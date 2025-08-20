import { timeData, Timeframe } from '@/data/time-data';
import { Card, CardContent } from '@/components/ui/card';

interface TaskListProps {
  timeframe: Timeframe;
}

const projectData = [
  { id: 1, title: 'Project A', description: 'Project A', time: 20 },
  { id: 2, title: 'Client Meeting', description: 'Client Meeting', time: 10 },
  { id: 3, title: 'Project B', description: 'Project B', time: 15 },
];

export function TaskList({ timeframe }: TaskListProps) {
  const timeframeTitle = timeframe.charAt(0).toUpperCase() + timeframe.slice(1);
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">This {timeframeTitle}</h2>
      <div className="space-y-3">
        {projectData.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <CardContent className="p-4 flex justify-between items-center">
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
              <p className="font-bold text-lg">{item.time}h 0m</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
