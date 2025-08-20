import type { FC } from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';

export const ProfileCard: FC = () => {
  return (
    <div className="w-full">
      <div className="flex items-center gap-4">
        <Avatar className="h-20 w-20">
          <AvatarImage src="https://placehold.co/100x100.png" alt="Lucas Bennett" data-ai-hint="profile person" />
          <AvatarFallback>LB</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-semibold">Lucas Bennett</h1>
          <p className="text-sm text-muted-foreground">Freelancer</p>
        </div>
      </div>
      <Link href="/settings" passHref>
        <Button variant="outline" className="w-full mt-4">Edit</Button>
      </Link>
    </div>
  );
};
