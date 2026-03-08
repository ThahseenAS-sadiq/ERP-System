
export type TaskStatus = 'Pending' | 'Completed' | 'Overdue';
export type TaskPriority = 'High' | 'Medium' | 'Low';
export type TaskTag = 'Exam' | 'Project Review' | 'Department Work' | 'Research' | 'Custom';

export const taskTags: TaskTag[] = ['Exam', 'Project Review', 'Department Work', 'Research', 'Custom'];

export type Task = {
  id: number;
  title: string;
  dueDate: string;
  status: TaskStatus;
  priority: TaskPriority;
  tag: TaskTag;
};

export const tasksData: Task[] = [
  {
    id: 1,
    title: 'Prepare Lab Manual for AI&ML Batch',
    dueDate: '2025-10-05',
    status: 'Pending',
    priority: 'High',
    tag: 'Department Work',
  },
  {
    id: 2,
    title: 'Submit Research Paper Draft',
    dueDate: '2025-10-12',
    status: 'Pending',
    priority: 'Medium',
    tag: 'Research',
  },
  {
    id: 3,
    title: 'Upload Mid-Sem Marks for CSE-3A',
    dueDate: '2025-10-10',
    status: 'Pending',
    priority: 'High',
    tag: 'Exam',
  },
  {
    id: 4,
    title: 'Finalize project topics for 2nd years',
    dueDate: '2025-09-25',
    status: 'Overdue',
    priority: 'Medium',
    tag: 'Project Review',
  },
  {
    id: 5,
    title: 'Department Meeting Notes Compilation',
    dueDate: '2025-09-30',
    status: 'Completed',
    priority: 'Low',
    tag: 'Department Work',
  },
    {
    id: 6,
    title: 'Review intern applications',
    dueDate: '2025-10-02',
    status: 'Pending',
    priority: 'Low',
    tag: 'Department Work',
  },
];
