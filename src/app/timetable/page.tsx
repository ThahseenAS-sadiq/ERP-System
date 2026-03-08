'use client';

import { Timetable } from '@/components/timetable';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Flag } from 'lucide-react';
import Link from 'next/link';
import { timetableData } from '@/lib/timetable-data';

export default function TimetablePage() {
  const saturdaySchedule = timetableData[5];
  const isSaturdayLeave = saturdaySchedule.every(
    (period) => period.subject === 'Leave'
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-primary px-4 text-primary-foreground shadow-sm">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            asChild
            className="hover:bg-primary/90 hover:text-primary-foreground"
          >
            <Link href="/dashboard">
              <ArrowLeft />
              <span className="sr-only">Back to Dashboard</span>
            </Link>
          </Button>
          <h1 className="text-xl font-semibold font-headline">Timetable</h1>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6">
        <Timetable />
        <div className="text-center mt-4 text-muted-foreground text-sm px-4">
          <p>
            Note: {isSaturdayLeave ? 'Saturday is a Leave' : 'Saturday follows the weekly schedule similar to Monday-Friday'}
          </p>
        </div>
      </main>
      <footer className="p-4 md:p-6 border-t bg-background">
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
          <Button asChild className="w-full sm:w-auto flex-1">
            <Link href="/dashboard">
              <ArrowLeft className="mr-2" />
              Go to Dashboard
            </Link>
          </Button>
          <Button asChild variant="secondary" className="w-full sm:w-auto flex-1 hover:bg-teal-500 hover:text-white">
            <Link href="/report-to-admin?from=/timetable">
              <Flag className="mr-2" />
              Report an Issue
            </Link>
          </Button>
        </div>
      </footer>
    </div>
  );
}
