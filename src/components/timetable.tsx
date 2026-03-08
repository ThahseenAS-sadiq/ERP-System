'use client';

import * as React from 'react';
import { useState, useEffect } from 'react';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { days, periods, timetableData, periodTimes } from '@/lib/timetable-data';
import { isWithinInterval, getDay, set } from 'date-fns';

const breaks: { [key: number]: { type: string; duration: string } } = {
    2: { type: 'Break', duration: '10:10 – 10:20' },
    4: { type: 'Lunch', duration: '12:00 – 12:45' },
};

export function Timetable() {
  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  useEffect(() => {
    setCurrentTime(new Date());
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);
  
  if (!currentTime) {
    return (
      <div className="rounded-lg border shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
            <Table className="min-w-[800px] md:min-w-full border-collapse">
                <TableHeader className="bg-primary/10">
                    <TableRow>
                        <TableHead className="w-24 sm:w-28 font-bold text-primary border-r border-b text-xs sm:text-sm">Day</TableHead>
                        {periods.map((period, index) => {
                            const breakInfo = breaks[index + 1 as keyof typeof breaks];
                            return (
                                <React.Fragment key={index}>
                                    <TableHead className="w-32 sm:w-40 text-center font-semibold text-primary border-r border-b">
                                        <div className="text-xs sm:text-sm">{`Period ${index + 1}`}</div>
                                        <div className="text-xs font-normal">{period}</div>
                                    </TableHead>
                                    {breakInfo && (
                                        <TableHead className="w-24 text-center font-semibold bg-secondary text-secondary-foreground border-r border-b">
                                             <div className="text-xs sm:text-sm">{breakInfo.type}</div>
                                             <div className="text-xs font-normal">{breakInfo.duration}</div>
                                        </TableHead>
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </TableRow>
                </TableHeader>
                <TableBody>
                     {days.map((day, dayIndex) => (
                        <TableRow key={day} >
                            <TableCell className="font-semibold text-primary border-r border-b text-xs sm:text-sm">{day}</TableCell>
                             {periods.map((_, periodIndex) => (
                                <React.Fragment key={periodIndex}>
                                     <TableCell className="p-0 border-r border-b text-center"></TableCell>
                                     {breaks[periodIndex + 1 as keyof typeof breaks] && <TableCell className="bg-secondary border-r border-b"></TableCell>}
                                 </React.Fragment>
                             ))}
                        </TableRow>
                     ))}
                </TableBody>
            </Table>
        </div>
      </div>
    );
  }

  const currentDayOfWeek = getDay(currentTime); // Sunday is 0, Monday is 1... Saturday is 6
  const todayIndex = currentDayOfWeek > 0 && currentDayOfWeek <= 6 ? currentDayOfWeek - 1 : -1;

  const currentPeriodIndex = periodTimes.findIndex((time) => {
    const now = currentTime;
    const start = set(now, { hours: time.start.hour, minutes: time.start.minute, seconds: 0, milliseconds: 0 });
    const end = set(now, { hours: time.end.hour, minutes: time.end.minute, seconds: 0, milliseconds: 0 });
    return isWithinInterval(now, { start, end });
  });

  const renderCell = (dayIndex: number, periodIndex: number) => {
    const cellData = timetableData[dayIndex][periodIndex];
    const isCurrent = dayIndex === todayIndex && periodIndex === currentPeriodIndex;

    const cellContent = (
      <div
        className={cn('h-full w-full p-2 rounded-md flex flex-col justify-center items-center text-center', {
          'bg-primary/20 text-primary-foreground': isCurrent && cellData.subject !== 'Free' && cellData.subject !== 'Leave',
          'text-muted-foreground': (cellData.subject === 'Free' || cellData.subject === 'Leave') && !isCurrent,
           'bg-destructive/20 text-destructive-foreground': isCurrent && cellData.subject === 'Leave',
           'text-muted-foreground': isCurrent && cellData.subject === 'Free'
        })}
      >
        <p className="font-semibold text-xs sm:text-sm">{cellData.subject}</p>
        {cellData.code && <p className="text-xs">{cellData.code}</p>}
        {cellData.batch && <p className="text-xs text-muted-foreground">{cellData.batch}</p>}
      </div>
    );
    
    if (cellData.subject === 'Free' || cellData.subject === 'Leave') {
      return <TableCell className="text-center p-0 border-r border-b">{cellContent}</TableCell>;
    }

    return (
      <TableCell className="p-0 border-r border-b text-center">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              {cellContent}
            </TooltipTrigger>
            <TooltipContent>
              <p className='font-semibold'>{cellData.subject} ({cellData.code})</p>
              <p className="text-sm text-muted-foreground">{cellData.batch}</p>
              <p className="text-sm text-muted-foreground">{days[dayIndex]}, Period {periodIndex + 1}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </TableCell>
    );
  };

  return (
    <div className="rounded-lg border shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
            <Table className="min-w-[800px] md:min-w-full border-collapse">
                <TableHeader className="bg-primary/10">
                    <TableRow>
                        <TableHead className="w-24 sm:w-28 font-bold text-primary border-r border-b text-xs sm:text-sm">Day</TableHead>
                        {periods.map((period, index) => {
                            const breakInfo = breaks[index + 1 as keyof typeof breaks];
                            return (
                                <React.Fragment key={index}>
                                    <TableHead className="w-32 sm:w-40 text-center font-semibold text-primary border-r border-b">
                                        <div className="text-xs sm:text-sm">{`Period ${index + 1}`}</div>
                                        <div className="text-xs font-normal">{period}</div>
                                    </TableHead>
                                    {breakInfo && (
                                        <TableHead className="w-24 text-center font-semibold bg-secondary text-secondary-foreground border-r border-b">
                                             <div className="text-xs sm:text-sm">{breakInfo.type}</div>
                                             <div className="text-xs font-normal">{breakInfo.duration}</div>
                                        </TableHead>
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {days.map((day, dayIndex) => (
                        <TableRow
                            key={day}
                            className={cn({ 'bg-primary/5': dayIndex === todayIndex })}
                        >
                            <TableCell className="font-semibold text-primary border-r border-b text-xs sm:text-sm">{day}</TableCell>
                            {periods.map((_, periodIndex) => {
                                const breakInfo = breaks[periodIndex + 1 as keyof typeof breaks];
                                return (
                                    <React.Fragment key={periodIndex}>
                                        {renderCell(dayIndex, periodIndex)}
                                        {breakInfo && (
                                            <TableCell className="bg-secondary text-center text-secondary-foreground border-r border-b text-xs sm:text-sm">
                                                {breakInfo.type}
                                            </TableCell>
                                        )}
                                    </React.Fragment>
                                );
                            })}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    </div>
  );
}
