'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Calendar, Clock, Flag, Video, Wind } from 'lucide-react';
import { getDay, isWithinInterval, set, isBefore } from 'date-fns';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  timetableData,
  days,
  periodTimes,
  periods,
} from '@/lib/timetable-data';
import { cn } from '@/lib/utils';

type Period = {
  subject: string;
  code: string;
  batch: string;
};

type ScheduledPeriod = {
  periodIndex: number;
  time: string;
  details: Period;
  status: 'Ongoing' | 'Upcoming' | 'Completed';
};

const getStatus = (
  periodIndex: number,
  currentTime: Date
): 'Ongoing' | 'Upcoming' | 'Completed' => {
  const timeInfo = periodTimes[periodIndex];
  const now = currentTime;
  const start = set(now, {
    hours: timeInfo.start.hour,
    minutes: timeInfo.start.minute,
    seconds: 0,
    milliseconds: 0,
  });
  const end = set(now, {
    hours: timeInfo.end.hour,
    minutes: timeInfo.end.minute,
    seconds: 0,
    milliseconds: 0,
  });

  if (isWithinInterval(now, { start, end })) {
    return 'Ongoing';
  } else if (isBefore(now, start)) {
    return 'Upcoming';
  } else {
    return 'Completed';
  }
};

export default function TodaysClassesPage() {
  const [todaysSchedule, setTodaysSchedule] = useState<ScheduledPeriod[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const updateSchedule = () => {
      const now = new Date();
      const currentDayOfWeek = getDay(now); // Sunday is 0, Monday is 1...
      const todayIndex =
        currentDayOfWeek > 0 && currentDayOfWeek <= 6 ? currentDayOfWeek - 1 : -1;

      if (todayIndex !== -1) {
        const schedule = timetableData[todayIndex]
          .map((details, periodIndex) => ({
            periodIndex,
            time: periods[periodIndex],
            details,
            status: getStatus(periodIndex, now),
          }))
          .filter(
            (item) =>
              item.details.subject !== 'Free' && item.details.subject !== 'Leave'
          );
        setTodaysSchedule(schedule);
      } else {
        setTodaysSchedule([]);
      }
    };

    updateSchedule();
    const timer = setInterval(updateSchedule, 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  const today = new Date();
  const dayName = isClient ? days[today.getDay() > 0 ? today.getDay() - 1 : 6] : '';
  const classCount = todaysSchedule.length;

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
          <h1 className="text-xl font-semibold font-headline">Today's Classes</h1>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6">
        <Card className="w-full max-w-4xl mx-auto shadow-lg">
          <CardHeader>
            <CardTitle>Schedule for {dayName} ({classCount} {classCount === 1 ? 'class' : 'classes'})</CardTitle>
             {isClient && <CardDescription>
              {today.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </CardDescription>}
          </CardHeader>
          <CardContent className="space-y-4">
            {todaysSchedule.length > 0 ? (
              todaysSchedule.map((item) => (
                <Link key={item.periodIndex} href="/attendance-entry" passHref>
                  <Card
                    className={cn(
                      'cursor-pointer transition-all hover:shadow-md',
                      item.status === 'Ongoing' && 'bg-secondary/10 border-secondary',
                      item.status === 'Upcoming' && 'border-primary/50',
                      item.status === 'Completed' &&
                        'bg-muted/50 text-muted-foreground opacity-70'
                    )}
                  >
                    <CardContent className="p-4 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4 items-center">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                           <Badge variant="outline" className="text-xs">
                             Period {item.periodIndex + 1}
                           </Badge>
                          <p className="text-sm font-medium">{item.details.subject}</p>
                          <p className="text-xs text-muted-foreground">
                            ({item.details.code})
                          </p>
                        </div>

                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                           <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>{item.time}</span>
                           </div>
                           <div className="flex items-center gap-1">
                                <BookOpen className="h-3 w-3" />
                                <span>{item.details.batch}</span>
                           </div>
                        </div>

                      </div>
                      <div className="flex justify-start sm:justify-end">
                          <Badge
                            className={cn(
                              item.status === 'Ongoing' &&
                                'bg-secondary text-secondary-foreground',
                              item.status === 'Upcoming' &&
                                'bg-primary/80 text-primary-foreground',
                              item.status === 'Completed' && 'bg-muted text-muted-foreground'
                            )}
                          >
                            {item.status}
                          </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-12">
                <Wind className="w-16 h-16 text-muted-foreground/50 mb-4" />
                <h3 className="text-xl font-semibold">No Scheduled Classes Today</h3>
                <p className="text-muted-foreground">Enjoy your day off!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
      <footer className="p-4 md:p-6 border-t bg-background">
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
          <Button asChild className="w-full sm:w-auto flex-1 bg-teal-600 text-white hover:bg-teal-700">
            <Link href="/dashboard">
              <ArrowLeft className="mr-2" />
              Return to Dashboard
            </Link>
          </Button>
          <Button asChild variant="outline" className="w-full sm:w-auto flex-1 hover:bg-blue-700 hover:text-white">
            <Link href="/timetable">
              <Calendar className="mr-2" />
              Go to Timetable
            </Link>
          </Button>
        </div>
      </footer>
    </div>
  );
}
