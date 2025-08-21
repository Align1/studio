

'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Sidebar, SidebarContent, SidebarHeader, SidebarTrigger, SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { ChevronLeft, Upload } from 'lucide-react';
import Link from 'next/link';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { useToast } from '@/hooks/use-toast';

const profileFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  avatar: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

export default function SettingsPage() {
  const [pomodoro, setPomodoro] = useState(25);
  const [shortBreak, setShortBreak] = useState(5);
  const [longBreak, setLongBreak] = useState(15);
  const [notifications, setNotifications] = useState(true);
  const [isProfileDialogOpen, setIsProfileDialogOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: '',
      avatar: '',
    },
  });

  useEffect(() => {
    const storedName = localStorage.getItem('userName') || 'Lucas Bennett';
    const storedAvatar = localStorage.getItem('userAvatar') || 'https://placehold.co/100x100.png';
    form.reset({ name: storedName, avatar: storedAvatar });

    const storedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(storedTheme);
    document.documentElement.classList.toggle('dark', storedTheme === 'dark');
  }, [form]);

  const onProfileSubmit = (data: ProfileFormValues) => {
    localStorage.setItem('userName', data.name);
    if(data.avatar) {
        localStorage.setItem('userAvatar', data.avatar);
    }
    window.dispatchEvent(new Event('storage'));
    setIsProfileDialogOpen(false);
  };
  
  const handleThemeChange = (newTheme: string) => {
    if (newTheme) {
      setTheme(newTheme);
      localStorage.setItem('theme', newTheme);
      document.documentElement.classList.toggle('dark', newTheme === 'dark');
       // This is a bit of a hack to trigger a storage event that other tabs will listen to
      window.dispatchEvent(new Event('storage'));
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        toast({
          title: 'File too large',
          description: 'Please upload an image smaller than 2MB.',
          variant: 'destructive',
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        form.setValue('avatar', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };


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
                    <Dialog open={isProfileDialogOpen} onOpenChange={setIsProfileDialogOpen}>
                        <DialogTrigger asChild>
                            <Button>Edit Profile</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Edit Profile</DialogTitle>
                                <DialogDescription>
                                    Make changes to your profile here. Click save when you're done.
                                </DialogDescription>
                            </DialogHeader>
                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onProfileSubmit)} className="space-y-4">
                                    <FormField
                                        control={form.control}
                                        name="name"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Name</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Your name" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="avatar"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Avatar URL</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="https://example.com/avatar.png" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <div className="relative">
                                      <div className="absolute inset-0 flex items-center">
                                        <span className="w-full border-t" />
                                      </div>
                                      <div className="relative flex justify-center text-xs uppercase">
                                        <span className="bg-background px-2 text-muted-foreground">
                                          Or
                                        </span>
                                      </div>
                                    </div>
                                    <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                                      <Upload className="mr-2 h-4 w-4" /> Upload File
                                    </Button>
                                    <Input
                                      type="file"
                                      ref={fileInputRef}
                                      onChange={handleFileChange}
                                      className="hidden"
                                      accept="image/png, image/jpeg, image/gif"
                                    />
                                    <DialogFooter>
                                        <DialogClose asChild>
                                            <Button type="button" variant="outline">Cancel</Button>
                                        </DialogClose>
                                        <Button type="submit">Save Changes</Button>
                                    </DialogFooter>
                                </form>
                            </Form>
                        </DialogContent>
                    </Dialog>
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
                         <ToggleGroup type="single" value={theme} onValueChange={handleThemeChange} aria-label="Theme">
                            <ToggleGroupItem value="light" aria-label="Light theme">Light</ToggleGroupItem>
                            <ToggleGroupItem value="dark" aria-label="Dark theme">Dark</ToggleGroupItem>
                        </ToggleGroup>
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

    