import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { tasksData, Task } from './task-data';

type TaskState = {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTask: (id: number, updates: Partial<Omit<Task, 'id'>>) => void;
  deleteTask: (id: number) => void;
};

export const useTaskStore = create(
  persist<TaskState>(
    (set) => ({
      tasks: tasksData,
      addTask: (task) =>
        set((state) => ({
          tasks: [...state.tasks, { ...task, id: Math.max(0, ...state.tasks.map(t => t.id)) + 1 }],
        })),
      updateTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, ...updates } : task
          ),
        })),
      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),
    }),
    {
      name: 'task-store', // name of the item in the storage (must be unique)
    }
  )
);
