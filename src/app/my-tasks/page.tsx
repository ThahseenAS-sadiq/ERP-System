'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar as CalendarIcon,
  ChevronDown,
  Filter,
  Plus,
  Trash2,
} from 'lucide-react';
import { format } from 'date-fns';
import { DateRange } from 'react-day-picker';
import { useSearchParams } from 'next/navigation';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

import { Task, TaskStatus, TaskPriority, TaskTag, taskTags } from '@/lib/task-data';
import { useTaskStore } from '@/lib/task-store';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

const TasksPageContent = () => {
    const searchParams = useSearchParams();
    const { toast } = useToast();
    const { tasks, addTask, updateTask, deleteTask } = useTaskStore();
    const statusQuery = searchParams.get('status');

    const [statusFilter, setStatusFilter] = useState<TaskStatus | 'All'>('All');
    const [dateFilter, setDateFilter] = useState<DateRange | undefined>(
        undefined
    );

    useEffect(() => {
        if (statusQuery && ['Pending', 'Completed', 'Overdue'].includes(statusQuery)) {
            setStatusFilter(statusQuery as TaskStatus);
        }
    }, [statusQuery]);

    const filteredTasks = useMemo(() => {
        return tasks
            .filter((task) => {
                if (statusFilter === 'All') return true;
                if (statusFilter === 'Pending') return task.status === 'Pending' || task.status === 'Overdue';
                return task.status === statusFilter;
            })
            .filter((task) => {
                if (!dateFilter?.from) return true;
                const dueDate = new Date(task.dueDate);
                const from = new Date(dateFilter.from);
                from.setHours(0, 0, 0, 0);
                if (dateFilter.to) {
                const to = new Date(dateFilter.to);
                to.setHours(23, 59, 59, 999);
                return dueDate >= from && dueDate <= to;
                }
                return dueDate >= from;
            });
    }, [tasks, statusFilter, dateFilter]);

    const toggleTaskCompletion = (taskId: number) => {
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            updateTask(taskId, {
                status: task.status === 'Completed' ? 'Pending' : 'Completed',
            });
        }
    };
    
    const handleAddTask = (newTask: Omit<Task, 'id'>) => {
        addTask(newTask);
    };

    const handleDeleteTask = (taskId: number) => {
        deleteTask(taskId);
    };

    const handleSubmit = () => {
        toast({
            title: "Tasks Submitted",
            description: "Your task list has been updated.",
        });
    };

    const progress = tasks.length > 0 ? (tasks.filter((t) => t.status === 'Completed').length / tasks.length) * 100 : 0;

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
            <h1 className="text-xl font-semibold font-headline">My Tasks</h1>
            </div>
        </header>
        <main className="flex-1 p-4 md:p-6">
            <Card className="w-full max-w-5xl mx-auto shadow-lg">
            <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div>
                    <CardTitle>Task Overview</CardTitle>
                    <CardDescription className="pt-2">
                    {filteredTasks.length} tasks matching your filters.
                    </CardDescription>
                </div>
                 <div className="flex gap-2">
                    <NewTaskDialog onAddTask={handleAddTask} />
                    <Button onClick={handleSubmit}>Submit Tasks</Button>
                </div>
                </div>
                <div className="pt-4 space-y-2">
                <div className="flex justify-between items-center text-sm">
                    <p>Completion Progress</p>
                    <p className="font-semibold">{progress.toFixed(0)}%</p>
                </div>
                <Progress value={progress} />
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col sm:flex-row gap-2 mb-4 border-t pt-4">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="w-full sm:w-auto">
                        <Filter className="mr-2" />
                        Status: {statusFilter}
                        <ChevronDown className="ml-auto" />
                    </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                    <DropdownMenuRadioGroup
                        value={statusFilter}
                        onValueChange={(value) =>
                        setStatusFilter(value as TaskStatus | 'All')
                        }
                    >
                        <DropdownMenuRadioItem value="All">All</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="Pending">Pending</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="Completed">Completed</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="Overdue">Overdue</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                    </DropdownMenuContent>
                </DropdownMenu>

                <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        variant={'outline'}
                        className={cn(
                        'w-full sm:w-auto justify-start text-left font-normal',
                        !dateFilter && 'text-muted-foreground'
                        )}
                    >
                        <CalendarIcon className="mr-2" />
                        {dateFilter?.from ? (
                        dateFilter.to ? (
                            <>
                            {format(dateFilter.from, 'LLL dd, y')} -{' '}
                            {format(dateFilter.to, 'LLL dd, y')}
                            </>
                        ) : (
                            format(dateFilter.from, 'LLL dd, y')
                        )
                        ) : (
                        <span>Filter by date</span>
                        )}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={dateFilter?.from}
                        selected={dateFilter}
                        onSelect={setDateFilter}
                        numberOfMonths={2}
                    />
                    </PopoverContent>
                </Popover>
                </div>
                <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                {filteredTasks.map((task) => (
                    <TaskCard
                    key={task.id}
                    task={task}
                    onToggleCompletion={toggleTaskCompletion}
                    onDelete={handleDeleteTask}
                    />
                ))}
                {filteredTasks.length === 0 && (
                    <div className="text-center py-10">
                    <p className="text-muted-foreground">No tasks found.</p>
                    </div>
                )}
                </div>
            </CardContent>
            </Card>
        </main>
        <footer className="p-4 md:p-6 border-t bg-background">
            <div className="flex justify-center max-w-lg mx-auto">
            <Button asChild className="w-full sm:w-auto flex-1 bg-teal-600 text-white hover:bg-teal-700">
                <Link href="/dashboard">
                <ArrowLeft className="mr-2" />
                Return to Dashboard
                </Link>
            </Button>
            </div>
        </footer>
        </div>
    );
};

export default function MyTasksPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <TasksPageContent />
        </Suspense>
    )
}

const TaskCard = ({ task, onToggleCompletion, onDelete }: { task: Task; onToggleCompletion: (id: number) => void; onDelete: (id: number) => void; }) => {
  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'Completed';
  return (
    <div className="flex items-start gap-4 p-3 rounded-lg border bg-muted/20 hover:bg-muted/40 transition-colors">
      <Checkbox
        id={`task-${task.id}`}
        checked={task.status === 'Completed'}
        onCheckedChange={() => onToggleCompletion(task.id)}
        className="mt-1"
      />
      <div className="flex-1 grid gap-1">
        <label
          htmlFor={`task-${task.id}`}
          className={cn(
            'font-medium cursor-pointer',
            task.status === 'Completed' && 'line-through text-muted-foreground'
          )}
        >
          {task.title}
        </label>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <CalendarIcon className="h-3.5 w-3.5" />
            <span className={cn(isOverdue && 'text-red-500 font-medium')}>
              {format(new Date(task.dueDate), 'MMM dd, yyyy')}
            </span>
          </div>
          <Badge variant="outline">{task.tag}</Badge>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant="secondary" className='hidden sm:flex'>
          {task.status}
        </Badge>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <div
                className={cn(
                  'h-3 w-3 rounded-full',
                  priorityConfig[task.priority]
                )}
              />
            </TooltipTrigger>
            <TooltipContent>
              <p>{task.priority} Priority</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        {task.status === 'Completed' && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete this
                  task.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => onDelete(task.id)}>
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </div>
    </div>
  );
};

const priorityConfig = {
  High: 'bg-red-500',
  Medium: 'bg-orange-500',
  Low: 'bg-green-500',
};

const NewTaskDialog = ({ onAddTask }: { onAddTask: (task: Omit<Task, 'id'>) => void }) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState<Date>();
  const [priority, setPriority] = useState<TaskPriority>('Medium');
  const [tag, setTag] = useState<TaskTag>('Custom');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !dueDate) return;

    onAddTask({
      title,
      dueDate: format(dueDate, 'yyyy-MM-dd'),
      tag,
      priority,
      status: 'Pending',
    });

    // Reset form
    setTitle('');
    setDescription('');
    setDueDate(undefined);
    setPriority('Medium');
    setTag('Custom');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2" />
          Add New Task
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create a new task</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Task Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Prepare question paper"
              required
            />
          </div>
           <div className="grid gap-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more details about the task"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="dueDate">Due Date</Label>
               <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={'outline'}
                    className={cn(
                      'justify-start text-left font-normal',
                      !dueDate && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dueDate ? format(dueDate, 'PPP') : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={dueDate}
                    onSelect={setDueDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
             <div className="grid gap-2">
              <Label>Priority</Label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    {priority} <ChevronDown className="ml-auto h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuRadioGroup value={priority} onValueChange={(p) => setPriority(p as TaskPriority)}>
                    <DropdownMenuRadioItem value="High">High</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="Medium">Medium</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="Low">Low</DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          <div className="grid gap-2">
            <Label>Tag</Label>
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    {tag} <ChevronDown className="ml-auto h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuRadioGroup value={tag} onValueChange={(t) => setTag(t as TaskTag)}>
                    {taskTags.map(tagOption => (
                        <DropdownMenuRadioItem key={tagOption} value={tagOption}>{tagOption}</DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
          </div>
          <Separator />
          <Button type="submit">Create Task</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
