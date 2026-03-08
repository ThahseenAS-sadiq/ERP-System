'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  LogOut,
  User,
  BookOpen,
  ClipboardCheck,
  Bell,
  BarChart2,
  ChevronRight,
} from 'lucide-react';
import { SideNav } from '@/components/side-nav';
import { SidebarProvider } from '@/components/ui/sidebar';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { user } from '@/components/profile-card';
import { NotificationsProvider, useNotifications } from '@/hooks/use-notifications';
import { useEffect, useState } from 'react';
import { timetableData } from '@/lib/timetable-data';
import { useTaskStore } from '@/lib/task-store';
import { attendanceLogData } from '@/lib/attendance-log-data';
import { addDays } from 'date-fns';


const CircularProgress = ({
  value,
  color,
  label,
  unit,
}: {
  value: number;
  color: string;
  label: string;
  unit: string;
}) => {
  const r = 50;
  const circ = 2 * Math.PI * r;
  const strokePct = ((100 - value) * circ) / 100;
  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <div className="relative h-32 w-32">
        <svg
          className="h-full w-full"
          width="100"
          height="100"
          viewBox="0 0 120 120"
        >
          <circle
            className="text-gray-200"
            strokeWidth="10"
            stroke="currentColor"
            fill="transparent"
            r={r}
            cx="60"
            cy="60"
          />
          <circle
            className={color}
            strokeWidth="10"
            strokeDasharray={circ}
            strokeDashoffset={strokePct}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r={r}
            cx="60"
            cy="60"
            transform="rotate(-90 60 60)"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-foreground">
            {value}
            {unit}
          </span>
        </div>
      </div>
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
};

const DashboardContent = () => {
    const router = useRouter();
    const { open, setOpen, unreadCount } = useNotifications();
    const { tasks } = useTaskStore();
    const [currentDateTime, setCurrentDateTime] = useState<Date | null>(null);
    const [todaysClassesCount, setTodaysClassesCount] = useState(0);

    useEffect(() => {
        const now = new Date();
        setCurrentDateTime(now);

        const dayOfWeek = now.getDay(); // Sunday is 0, Monday is 1...
        const todayIndex = (dayOfWeek > 0 && dayOfWeek < 7) ? dayOfWeek - 1 : -1;

        if (todayIndex !== -1) {
            const todaysSchedule = timetableData[todayIndex];
            const classCount = todaysSchedule.filter(p => p.subject !== 'Free' && p.subject !== 'Leave').length;
            setTodaysClassesCount(classCount);
        } else {
            setTodaysClassesCount(0);
        }

        const timer = setInterval(() => {
          setCurrentDateTime(new Date());
        }, 1000);
        
        return () => {
          clearInterval(timer);
        };
    }, []);


  const handleSignOut = async () => {
    router.push('/');
  };
  
  const pendingTasksCount = tasks.filter(
    (task) => task.status === 'Pending' || task.status === 'Overdue'
  ).length;

  const referenceDate = new Date('2025-09-01T12:00:00Z');
  const last30DaysData = attendanceLogData.filter(entry => {
    const entryDate = new Date(entry.date);
    const fromDate = addDays(referenceDate, -30);
    return entryDate >= fromDate && entryDate <= referenceDate;
  });

  const workingDays = last30DaysData.filter(d => d.remarks !== 'College Leave (Sunday)');
  const presentDays = workingDays.filter(d => d.status === 'Present' || d.status === 'OD').length;
  const leaveTaken = workingDays.filter(d => d.status === 'Leave').length;
  const attendancePercentage = workingDays.length > 0 ? (presentDays / workingDays.length) * 100 : 0;


  const stats = {
    courses: user.subjects.length,
    experienceInCollege: parseInt(user.experienceInCollege),
    pendingTasks: pendingTasksCount,
    presentDays: presentDays,
    leaveTaken: leaveTaken,
    attendancePercentage: Math.round(attendancePercentage),
  };
  return (
    <SideNav>
      <main className="flex-1 p-4 md:p-6 flex flex-col gap-6">
        <Card className="w-full shadow-xl overflow-hidden rounded-2xl bg-gradient-to-br from-teal-500 to-indigo-500 text-white">
          <CardHeader className="p-6 flex flex-col sm:flex-row items-center gap-4">
             <div className="relative">
              <Avatar className="h-24 w-24 border-4 border-white/50 ring-4 ring-white/20">
                <AvatarImage
                  src={user.photoURL}
                  alt={user.name}
                  data-ai-hint="profile picture"
                />
                <AvatarFallback className="bg-primary-foreground text-primary text-3xl">
                  {user.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </AvatarFallback>
              </Avatar>
              <span className="absolute bottom-1 right-1 block h-4 w-4 rounded-full bg-green-500 border-2 border-white" />
            </div>
            <div className="text-center sm:text-left flex-1">
              <CardTitle className="text-3xl font-bold">{user.name}</CardTitle>
              <p className="text-base text-white/90">{user.designation}</p>
              <p className="text-sm text-white/80">{user.department}</p>
            </div>
          </CardHeader>
          <CardContent className="p-6 bg-black/10">
              <div className="border-t border-white/20 my-4"></div>
               <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-white/20 rounded-lg p-3">
                    <p className="text-3xl font-bold">{stats.courses}</p>
                    <p className="text-xs font-medium text-white/80">Courses</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3">
                    <p className="text-3xl font-bold">{stats.experienceInCollege}</p>
                    <p className="text-xs font-medium text-white/80">
                      College Exp (Yrs)
                    </p>
                  </div>
                </div>
                 <Button asChild className="w-full mt-6 bg-white/90 text-teal-800 font-bold hover:bg-white transition-transform duration-200 hover:scale-105">
                  <Link href="/profile">
                    <User className="mr-2" />
                    View Full Profile
                    <ChevronRight className="ml-auto" />
                  </Link>
                </Button>
          </CardContent>
        </Card>
        <Card className="shadow-md">
            <CardHeader className="text-center">
                <CardTitle className="text-lg">Welcome to Dashboard</CardTitle>
                 {currentDateTime && (
                    <CardDescription>
                        {currentDateTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} | {currentDateTime.toLocaleTimeString()}
                    </CardDescription>
                )}
            </CardHeader>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
           <Link href="/todays-classes">
              <Card className="shadow-md text-center h-full hover:bg-accent transition-colors">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                    <BookOpen className="h-6 w-6 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{todaysClassesCount}</p>
                  <p className="text-sm text-muted-foreground">Today's Classes</p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/my-tasks?status=Pending">
                <Card className="shadow-md text-center cursor-pointer hover:bg-accent transition-colors">
                    <CardHeader>
                    <div className="mx-auto bg-orange-500/10 p-3 rounded-full w-fit">
                        <ClipboardCheck className="h-6 w-6 text-orange-500" />
                    </div>
                    </CardHeader>
                    <CardContent>
                    <p className="text-3xl font-bold">{stats.pendingTasks}</p>
                    <p className="text-sm text-muted-foreground">Pending Tasks</p>
                    </CardContent>
                </Card>
            </Link>
          <Card className="shadow-md text-center cursor-pointer hover:bg-accent" onClick={() => setOpen(!open)}>
            <CardHeader>
              <div className="mx-auto bg-red-500/10 p-3 rounded-full w-fit">
                <Bell className="h-6 w-6 text-red-500" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{unreadCount}</p>
              <p className="text-sm text-muted-foreground">Today's Alerts</p>
            </CardContent>
          </Card>
        </div>

        <Card className="w-full shadow-md">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <BarChart2 className="h-5 w-5" />
              My Attendance (Last 30 days)
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <CircularProgress
              value={stats.presentDays}
              color="text-primary"
              label="Present Days"
              unit=""
            />
            <CircularProgress
              value={stats.leaveTaken}
              color="text-orange-500"
              label="Leave Taken"
              unit=""
            />
            <CircularProgress
              value={stats.attendancePercentage}
              color="text-secondary"
              label="Attendance %"
              unit="%"
            />
          </CardContent>
          <CardContent>
            <Button asChild variant="outline" className="w-full hover:bg-primary/10 hover:text-primary">
              <Link href="/my-attendance-log">View Detailed Log</Link>
            </Button>
          </CardContent>
        </Card>
      </main>
      <footer className="p-4 md:px-6 mt-6 border-t">
        <div className="flex justify-center max-w-sm mx-auto">
          <Button
            onClick={handleSignOut}
            variant="destructive"
            size="lg"
            className="w-full"
          >
            <LogOut className="mr-2" />
            Sign Out
          </Button>
        </div>
        <p className="text-xs text-muted-foreground text-center mt-4">
          © 2025 ERP System · Faculty Portal
        </p>
      </footer>
    </SideNav>
  );
}

export default function DashboardPage() {
    return (
        <SidebarProvider>
            <NotificationsProvider>
                <DashboardContent />
            </NotificationsProvider>
        </SidebarProvider>
    )
}
