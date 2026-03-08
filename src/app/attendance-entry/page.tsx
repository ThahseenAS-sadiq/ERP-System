'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, ArrowLeft, CheckCircle, Clock, BookOpen, Shield, ToggleLeft, ChevronDown } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { years, semesters, classes, studentData, dailyTimetable, Student } from '@/lib/student-data';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const attendanceFilterSchema = z.object({
  date: z.date(),
  year: z.string().min(1, 'Year is required.'),
  semester: z.string().min(1, 'Semester is required.'),
  className: z.string().min(1, 'Class is required.'),
});

type AttendanceFilterValues = z.infer<typeof attendanceFilterSchema>;

type Period = {
  period: number;
  time: string;
  subject: string;
  code: string;
};

const StatusBadge = ({ status }: { status: Student['status'] }) => {
  const statusConfig = {
    present: {
      label: 'Present',
      icon: CheckCircle,
      className: 'bg-green-100 text-green-800 border-green-200 hover:bg-green-200',
    },
    absent: {
      label: 'Absent',
      icon: ToggleLeft,
      className: 'bg-red-100 text-red-800 border-red-200 hover:bg-red-200',
    },
    od: {
      label: 'OD',
      icon: Shield,
      className: 'bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200',
    },
  };
  const Icon = statusConfig[status].icon;
  return (
    <div className={cn('flex items-center gap-2 rounded-md px-3 py-1.5 text-sm border w-full justify-center', statusConfig[status].className)}>
      <Icon className="h-4 w-4" />
      <span>{statusConfig[status].label}</span>
    </div>
  );
};


export default function AttendanceEntryPage() {
  const [step, setStep] = useState(1);
  const [isClient, setIsClient] = useState(false);
  const [filterValues, setFilterValues] = useState<AttendanceFilterValues | null>(null);
  const [timetable, setTimetable] = useState<Period[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState<Period | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const form = useForm<AttendanceFilterValues>({
    resolver: zodResolver(attendanceFilterSchema),
    defaultValues: {
      date: new Date(),
      year: '',
      semester: '',
      className: '',
    },
  });

  const selectedDate = form.watch('date');
  const dayOfWeek = selectedDate ? format(selectedDate, 'EEEE') : '';

  const onFilterSubmit = (values: AttendanceFilterValues) => {
    setFilterValues(values);
    const key = `${values.year}_${values.semester}_${values.className}`;
    // @ts-ignore
    setTimetable(dailyTimetable[key] || []);
    setStep(2);
  };

  const handlePeriodSelect = (period: Period) => {
    if (period.subject === 'Free') return;
    setSelectedPeriod(period);
    const key = `${filterValues?.year}_${filterValues?.semester}_${filterValues?.className}`;
    // @ts-ignore
    setStudents(JSON.parse(JSON.stringify(studentData[key] || []))); // Deep copy
    setStep(3);
  };

  const handleStudentStatusChange = (rollNo: string, status: Student['status']) => {
    setStudents(prev =>
      prev.map(s => (s.rollNo === rollNo ? { ...s, status } : s))
    );
  };

  const markAll = (status: 'present' | 'absent') => {
    setStudents(prev => prev.map(s => ({ ...s, status })));
  };

  const handleAttendanceSubmit = () => {
    // Simulate API call
    setSubmitted(true);
    setStep(4);
  };

  const resetFlow = () => {
    setStep(1);
    setFilterValues(null);
    setSelectedPeriod(null);
    setStudents([]);
    setSubmitted(false);
    form.reset({ date: new Date(), year: '', semester: '', className: '' });
  };

  const attendanceSummary = students.reduce(
    (acc, student) => {
      acc[student.status]++;
      return acc;
    },
    { present: 0, absent: 0, od: 0 }
  );
  const totalStudents = students.length;
  const attendancePercentage = totalStudents > 0 ? (attendanceSummary.present / totalStudents) * 100 : 0;

  if (step === 4) {
    return (
      <main className="flex min-h-screen items-center justify-center p-4">
        <Card className="w-full max-w-md text-center shadow-lg">
          <CardHeader>
            <CheckCircle className="mx-auto h-12 w-12 text-green-500" />
            <CardTitle className="text-2xl font-bold">Attendance Submitted!</CardTitle>
            <CardDescription>
              Attendance for {filterValues?.className}, Semester {filterValues?.semester} has been successfully recorded.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Period: {selectedPeriod?.period} ({selectedPeriod?.subject})
              <br />
              Date: {filterValues && format(filterValues.date, 'PPP')}
            </p>
          </CardContent>
          <CardFooter className="flex flex-col gap-2">
            <Button className="w-full" onClick={resetFlow}>
              Take Another Attendance
            </Button>
            <Button asChild className="w-full" variant="outline">
              <Link href="/dashboard">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Return to Dashboard
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </main>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-primary px-4 text-primary-foreground shadow-sm">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild className="hover:bg-primary/90 hover:text-primary-foreground">
            <Link href="/dashboard">
              <ArrowLeft />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <h1 className="text-xl font-semibold font-headline">Attendance Entry</h1>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6">
        {step === 1 && (
          <Card className="w-full max-w-2xl mx-auto shadow-lg">
            <CardHeader>
              <CardTitle>Select Class for Attendance</CardTitle>
              <CardDescription>Choose the date, year, semester, and class to proceed.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onFilterSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="date" render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Date</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button variant={'outline'} className={cn('w-full pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}>
                                {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            {isClient && <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />}
                          </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormItem>
                      <FormLabel>Day</FormLabel>
                      <Input value={dayOfWeek} readOnly placeholder="Select a date" />
                    </FormItem>
                    <FormField control={form.control} name="year" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Year</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Select year" /></SelectTrigger></FormControl>
                          <SelectContent>{years.map(y => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}</SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="semester" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Semester</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Select semester" /></SelectTrigger></FormControl>
                          <SelectContent>{semesters.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                  <FormField control={form.control} name="className" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Class</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select class" /></SelectTrigger></FormControl>
                        <SelectContent>{classes.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <CardFooter className="flex flex-col-reverse sm:flex-row justify-end p-0 pt-4 gap-2">
                    <Button asChild variant="outline" className="w-full sm:w-auto hover:bg-teal-500 hover:text-white">
                        <Link href="/dashboard">
                            Go to Dashboard
                        </Link>
                    </Button>
                    <Button type="submit" className="w-full sm:w-auto">Show Timetable</Button>
                  </CardFooter>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}

        {step === 2 && filterValues && (
          <Card className="w-full max-w-4xl mx-auto shadow-lg">
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
                <div>
                  <CardTitle>Today's Timetable</CardTitle>
                  <CardDescription>{filterValues.className} - Sem {filterValues.semester} - {format(filterValues.date, 'PPP')}</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => setStep(1)}><ArrowLeft className="mr-2 h-4 w-4" /> Back</Button>
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {timetable.map(period => (
                <Card key={period.period} className={cn("cursor-pointer hover:shadow-md transition-shadow", period.subject === 'Free' && "bg-muted cursor-not-allowed")} onClick={() => handlePeriodSelect(period)}>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-base font-medium">{period.subject}</CardTitle>
                    <Badge variant={period.subject === 'Free' ? 'secondary' : 'default'}>P {period.period}</Badge>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <div className="flex items-center"><Clock className="mr-2 h-4 w-4" /> {period.time}</div>
                      {period.code && <div className="flex items-center"><BookOpen className="mr-2 h-4 w-4" /> {period.code}</div>}
                    </div>
                  </CardContent>
                </Card>
              ))}
              {timetable.length === 0 && <p className="text-muted-foreground col-span-full text-center">No timetable found for the selected class and semester.</p>}
            </CardContent>
          </Card>
        )}
        
        {step === 3 && selectedPeriod && (
          <Card className="w-full max-w-4xl mx-auto shadow-lg">
            <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
                    <div>
                        <CardTitle>Mark Attendance</CardTitle>
                        <CardDescription>
                            {filterValues?.className}, Sem {filterValues?.semester} | Period {selectedPeriod.period} ({selectedPeriod.subject})
                        </CardDescription>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => setStep(2)}><ArrowLeft className="mr-2 h-4 w-4" /> Back to Timetable</Button>
                </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row justify-end gap-2 mb-4">
                <Button size="sm" onClick={() => markAll('present')} className="w-full sm:w-auto">Mark All Present</Button>
                <Button size="sm" variant="outline" onClick={() => markAll('absent')} className="w-full sm:w-auto">Mark All Absent</Button>
              </div>
              <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-2">
                {students.map(student => (
                  <div key={student.rollNo} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 rounded-md border bg-muted/20 gap-4">
                    <div className="w-full sm:w-auto">
                      <p className="font-medium">{student.name}</p>
                      <p className="text-xs text-muted-foreground">{student.rollNo}</p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full sm:w-40 justify-between">
                           <StatusBadge status={student.status} />
                          <ChevronDown className="h-4 w-4 text-muted-foreground ml-2" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-full sm:w-40">
                        <DropdownMenuItem onClick={() => handleStudentStatusChange(student.rollNo, 'present')}>
                          <StatusBadge status="present" />
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStudentStatusChange(student.rollNo, 'absent')}>
                          <StatusBadge status="absent" />
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStudentStatusChange(student.rollNo, 'od')}>
                          <StatusBadge status="od" />
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ))}
              </div>
            </CardContent>
             <CardFooter className="flex-col items-stretch gap-4 pt-4 border-t">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                    <div>
                        <p className="font-bold text-lg">{totalStudents}</p>
                        <p className="text-xs text-muted-foreground">Total</p>
                    </div>
                    <div>
                        <p className="font-bold text-lg text-green-600">{attendanceSummary.present}</p>
                        <p className="text-xs text-muted-foreground">Present</p>
                    </div>
                    <div>
                        <p className="font-bold text-lg text-red-600">{attendanceSummary.absent}</p>
                        <p className="text-xs text-muted-foreground">Absent</p>
                    </div>
                    <div>
                        <p className="font-bold text-lg text-blue-600">{attendanceSummary.od}</p>
                        <p className="text-xs text-muted-foreground">OD</p>
                    </div>
                </div>
                 <div className="text-center font-semibold">
                    Attendance: {attendancePercentage.toFixed(1)}%
                </div>
                <Button size="lg" onClick={handleAttendanceSubmit}>Submit Attendance</Button>
            </CardFooter>
          </Card>
        )}
      </main>
    </div>
  );
}
