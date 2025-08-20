
'use client';

import { useState } from 'react';
import { Sidebar, SidebarContent, SidebarHeader, SidebarTrigger, SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function SettingsPage() {
  const [pomodoro, setPomodoro] = useState(25);
  const [shortBreak, setShortBreak] = useState(5);
  const [longBreak, setLongBreak] = useState(15);
  const [notifications, setNotifications] = useState(true);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="flex items-center justify-between">
          <Link href="/" passHref>
              <Button variant="ghost" size="icon">
                  <ChevronLeft />
              </Button>
          </Link>
          <h1 className="text-xl font-bold">Settings</h1>
        </SidebarHeader>
        <SidebarContent className="p-4">
            {/* This space can be used for secondary navigation or content if needed */}
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="flex flex-col p-4">
          <header className="flex w-full items-center justify-start p-2 md:hidden">
             <SidebarTrigger />
             <Link href="/" passHref>
              <Button variant="ghost" size="icon" className="ml-2">
                  <ChevronLeft />
              </Button>
             </Link>
             <h1 className="text-xl font-bold ml-4">Settings</h1>
          </header>
          <div className="flex-grow w-full max-w-4xl mx-auto py-8">
            <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Profile</CardTitle>
                    <CardDescription>Update your personal information.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button>Edit Profile</Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Pomodoro</CardTitle>
                    <CardDescription>Customize your Pomodoro timer settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="focus">Focus duration (minutes)</Label>
                        <Input id="focus" type="number" value={pomodoro} onChange={(e) => setPomodoro(Number(e.target.value))} className="w-24" />
                    </div>
                    <div className="flex items-center justify-between">
                        <Label htmlFor="short-break">Short break (minutes)</Label>
                        <Input id="short-break" type="number" value={shortBreak} onChange={(e) => setShortBreak(Number(e.target.value))} className="w-24" />
                    </div>
                    <div className="flex items-center justify-between">
                        <Label htmlFor="long-break">Long break (minutes)</Label>
                        <Input id="long-break" type="number" value={longBreak} onChange={(e) => setLongBreak(Number(e.target.value))} className="w-24" />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Notifications</CardTitle>
                    <CardDescription>Manage how you receive notifications.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <Label htmlFor="notifications-switch">Enable notifications</Label>
                        <Switch id="notifications-switch" checked={notifications} onCheckedChange={setNotifications} />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Display</CardTitle>
                    <CardDescription>Adjust the look and feel of the app.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <Label>Theme</Label>
                        <span>Dark</span>
                    </div>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Data & Sync</CardTitle>
                    <CardDescription>Manage your application data.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button>Sync with Cloud</Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>About</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">
                        ChronoBoard - Time Tracking App v1.0.0
                    </p>
                </CardContent>
            </Card>
            </div>
          </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
