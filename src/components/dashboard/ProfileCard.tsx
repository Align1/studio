import type { FC } from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Timeframe } from '@/data/time-data';

interface ProfileCardProps {
  selectedTimeframe: Timeframe;
  setTimeframe: (timeframe: Timeframe) => void;
}

export const ProfileCard: FC<ProfileCardProps> = () => {
  return (
    <div className="w-full">
      <div className="flex items-center gap-4">
        <Avatar className="h-20 w-20">
          <AvatarImage src="https://placehold.co/100x100.png" alt="Ethan Carter" data-ai-hint="profile person" />
          <AvatarFallback>EC</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-semibold">Ethan Carter</h1>
          <p className="text-sm text-muted-foreground">Freelancer</p>
        </div>
      </div>
      <Button variant="outline" className="w-full mt-4">Edit</Button>
    </div>
  );
};
