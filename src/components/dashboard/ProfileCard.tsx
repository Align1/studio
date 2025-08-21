
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';

export const ProfileCard = () => {
  const [name, setName] = useState('Lucas Bennett');
  const [avatar, setAvatar] = useState('https://placehold.co/100x100.png');
  const [fallback, setFallback] = useState('LB');

  const isSafeImageSrc = (src: string) => {
    return (
      /^https?:\/\//i.test(src) ||
      /^data:image\/(png|jpeg|jpg|gif|webp);base64,/i.test(src)
    );
  };

  useEffect(() => {
    const storedName = localStorage.getItem('userName');
    const storedAvatar = localStorage.getItem('userAvatar');
    if (storedName) {
      setName(storedName);
      setFallback(storedName.charAt(0).toUpperCase());
    }
    if (storedAvatar && isSafeImageSrc(storedAvatar)) {
      setAvatar(storedAvatar);
    }

    const handleStorageChange = () => {
        const updatedName = localStorage.getItem('userName');
        const updatedAvatar = localStorage.getItem('userAvatar');
        if (updatedName) {
            setName(updatedName);
            setFallback(updatedName.charAt(0).toUpperCase());
        }
        if (updatedAvatar && isSafeImageSrc(updatedAvatar)) {
            setAvatar(updatedAvatar);
        }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  return (
    <div className="w-full">
      <div className="flex items-center gap-4">
        <Avatar className="h-20 w-20">
          <AvatarImage src={avatar} alt={name} data-ai-hint="profile person" />
          <AvatarFallback>{fallback}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-semibold">{name}</h1>
          <p className="text-sm text-muted-foreground">Freelancer</p>
        </div>
      </div>
      <Link href="/settings" passHref>
        <Button variant="outline" className="w-full mt-4">Edit</Button>
      </Link>
    </div>
  );
};
