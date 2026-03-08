'use client';

import { ProfileCard } from '@/components/profile-card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-primary px-4 text-primary-foreground shadow-sm">
            <div className='flex items-center gap-4'>
                 <Button variant="ghost" size="icon" asChild className='hover:bg-primary/90 hover:text-primary-foreground'>
                    <Link href="/dashboard">
                        <ArrowLeft />
                        <span className="sr-only">Back to Dashboard</span>
                    </Link>
                </Button>
                <h1 className="text-xl font-semibold font-headline">
                    Profile
                </h1>
            </div>
        </header>
        <main className="flex-1 p-4 md:p-6">
            <div className="mx-auto w-full max-w-3xl">
                <ProfileCard />
            </div>
        </main>
    </div>
  );
}
