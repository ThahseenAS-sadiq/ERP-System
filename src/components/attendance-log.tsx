'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { attendanceLogData, AttendanceEntry } from '@/lib/attendance-log-data';
import { cn } from '@/lib/utils';
import {
  ArrowUpDown,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  Shield,
  XCircle,
} from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { DateRange } from 'react-day-picker';
import { addDays, format, startOfMonth } from 'date-fns';

const StatusBadge = ({ status, remarks }: { status: AttendanceEntry['status'], remarks?: string }) => {
  const isSunday = remarks === 'College Leave (Sunday)';
  return (
    <Badge
      className={cn('text-white w-fit', {
        'bg-green-500': status === 'Present',
        'bg-red-500': status === 'Absent',
        'bg-blue-500': status === 'Leave' && !isSunday,
        'bg-gray-400': isSunday,
        'bg-orange-500': status === 'OD',
      })}
    >
      {status === 'Present' && <CheckCircle2 className="mr-1 h-3 w-3" />}
      {status === 'Absent' && <XCircle className="mr-1 h-3 w-3" />}
      {status === 'Leave' && !isSunday && <FileText className="mr-1 h-3 w-3" />}
      {status === 'OD' && <Shield className="mr-1 h-3 w-3" />}
      {isSunday ? "College Leave" : status}
    </Badge>
  );
};

export function AttendanceLog() {
  const [logData, setLogData] = React.useState<AttendanceEntry[]>([]);
  const [sortOrder, setSortOrder] = React.useState<'newest' | 'oldest'>('newest');
  const [date, setDate] = React.useState<DateRange | undefined>(undefined);
  const [statusFilter, setStatusFilter] = React.useState<AttendanceEntry['status'] | 'All'>('All');
  
  // Use a fixed reference date consistent with mock data generation
  const referenceDate = new Date('2025-09-01T12:00:00Z');

  React.useEffect(() => {
    // Set initial date range on client to avoid hydration mismatch
    setDate({
      from: addDays(referenceDate, -30),
      to: referenceDate,
    });
    // Default sort order
    sortData('newest', attendanceLogData);
  }, []);

  const sortData = (order: 'newest' | 'oldest', data: AttendanceEntry[]) => {
    setSortOrder(order);
    const sorted = [...data].sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return order === 'newest' ? dateB - dateA : dateA - dateB;
    });
    setLogData(sorted);
  };
  
  const filteredLogData = React.useMemo(() => {
    let data = [...attendanceLogData];
    
    // Filter by date
    if (date?.from && date?.to) {
      data = data.filter(entry => {
        const entryDate = new Date(entry.date);
        entryDate.setHours(0,0,0,0);
        const fromDate = new Date(date.from!);
        fromDate.setHours(0,0,0,0);
        const toDate = new Date(date.to!);
        toDate.setHours(0,0,0,0);
        
        return entryDate >= fromDate && entryDate <= toDate;
      });
    }

    // Filter by status
    if (statusFilter !== 'All') {
      data = data.filter(entry => entry.status === statusFilter);
    }
    
    // Sort the filtered data
    const sorted = [...data].sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

    return sorted;
  }, [date, statusFilter, sortOrder]);


  const summaryData = React.useMemo(() => {
    const data = filteredLogData.filter(d => d.remarks !== 'College Leave (Sunday)');
    const totalWorkingDays = data.length;
    const presentDays = data.filter((d) => d.status === 'Present').length;
    const absentDays = data.filter((d) => d.status === 'Absent').length;
    const leaveDays = data.filter((d) => d.status === 'Leave' && d.remarks !== 'College Leave (Sunday)').length;
    const onDutyDays = data.filter((d) => d.status === 'OD').length;
    const attendanceCount = presentDays + onDutyDays;
    const attendancePercentage = totalWorkingDays > 0 ? (attendanceCount / totalWorkingDays) * 100 : 0;

    return {
      totalWorkingDays,
      presentDays,
      absentDays,
      leaveDays,
      onDutyDays,
      attendancePercentage: Math.round(attendancePercentage),
    };
  }, [filteredLogData]);


  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
        <Card className="md:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Working Days
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {summaryData.totalWorkingDays}
            </div>
          </CardContent>
        </Card>
        <Card className="md:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Present</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">
              {summaryData.presentDays}
            </div>
          </CardContent>
        </Card>
         <Card className="md:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Absent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">
              {summaryData.absentDays}
            </div>
          </CardContent>
        </Card>
        <Card className="md:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Leave</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-500">
              {summaryData.leaveDays}
            </div>
          </CardContent>
        </Card>
        <Card className="md:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Duty (OD)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-500">
              {summaryData.onDutyDays}
            </div>
          </CardContent>
        </Card>
        <Card className="md:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance %</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {summaryData.attendancePercentage.toFixed(0)}%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Actions */}
      <Card>
        <CardContent className="p-4 flex flex-col sm:flex-row items-center gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 flex-wrap w-full">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="date"
                  variant={"outline"}
                  className={cn(
                    "w-full sm:w-[300px] justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarDays className="mr-2 h-4 w-4" />
                  {date?.from ? (
                    date.to ? (
                      <>
                        {format(date.from, "LLL dd, y")} -{" "}
                        {format(date.to, "LLL dd, y")}
                      </>
                    ) : (
                      format(date.from, "LLL dd, y")
                    )
                  ) : (
                    <span>Pick a date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <div className="p-2 space-x-2">
                   <Button onClick={() => setDate({ from: addDays(referenceDate, -7), to: referenceDate })} variant="outline" size="sm">Last 7 Days</Button>
                   <Button onClick={() => setDate({ from: addDays(referenceDate, -30), to: referenceDate })} variant="outline" size="sm">Last 30 Days</Button>
                   <Button onClick={() => setDate({ from: startOfMonth(referenceDate), to: referenceDate })} variant="outline" size="sm">This Month</Button>
                </div>
                <Calendar
                  initialFocus
                  mode="range"
                  defaultMonth={date?.from}
                  selected={date}
                  onSelect={setDate}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>

             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full sm:w-[180px]">
                    Filter by: {statusFilter}
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full sm:w-[180px]">
                  <DropdownMenuItem onClick={() => setStatusFilter('All')}>All</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter('Present')}>Present</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter('Absent')}>Absent</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter('Leave')}>Leave</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter('OD')}>OD</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full sm:w-[180px]">
                  <ArrowUpDown className="mr-2 h-4 w-4" />
                  Sort by: {sortOrder === 'newest' ? 'Newest first' : 'Oldest first'}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-full sm:w-[180px]">
                <DropdownMenuItem onClick={() => sortData('newest', filteredLogData)}>Newest first</DropdownMenuItem>
                <DropdownMenuItem onClick={() => sortData('oldest', filteredLogData)}>Oldest first</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="w-full sm:w-auto sm:ml-auto">
            <Button className="w-full sm:w-auto">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Log List */}
      <div className="space-y-4">
        {filteredLogData.map((entry) => (
          <Card key={entry.id} className="shadow-md">
            <CardContent className="p-4 grid grid-cols-1 md:grid-cols-4 items-center gap-4">
              <div className="font-medium space-y-1 md:col-span-1">
                <p className="text-base">{new Date(entry.date).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                <p className="text-sm text-muted-foreground">{new Date(entry.date).toLocaleDateString('en-US', { weekday: 'long' })}</p>
              </div>
              <div className='flex items-center md:col-span-1'>
                 <StatusBadge status={entry.status} remarks={entry.remarks} />
              </div>
              <div className="text-sm text-muted-foreground space-y-1 md:col-span-1">
                {entry.checkIn && <p>{`Check-in: ${entry.checkIn}`}</p>}
                {entry.checkOut && <p>{`Check-out: ${entry.checkOut}`}</p>}
              </div>
               <div className="text-sm space-y-1 flex flex-col items-start md:items-end md:col-span-1">
                {entry.updatedByAdmin && (
                  <Badge variant="secondary" className="text-xs items-center mb-1">
                    <CheckCircle2 className="mr-1 h-3 w-3" /> Updated by Admin
                  </Badge>
                )}
                 {entry.remarks && <p className="text-muted-foreground text-left md:text-right">{entry.remarks}</p>}
               </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
       {/* Footer Summary */}
        <div className="text-center mt-6">
            <p className="font-semibold">
                Attendance till now: {summaryData.attendancePercentage.toFixed(0)}%
            </p>
            <p className="text-sm text-muted-foreground mt-1">
                Note: Admin updates will reflect within 24 hrs
            </p>
        </div>
    </div>
  );
}
