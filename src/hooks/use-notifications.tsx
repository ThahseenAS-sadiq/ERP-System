'use client';

import * as React from 'react';

type Notification = {
  id: number;
  title: string;
  description: string;
  read: boolean;
};

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: 'New leave request',
    description: 'John Doe has requested a leave for 2 days.',
    read: false,
  },
  {
    id: 2,
    title: 'Timetable updated',
    description: 'Your schedule for next week has been updated.',
    read: false,
  },
  {
    id: 3,
    title: 'Important Announcement',
    description: 'Faculty meeting at 3 PM tomorrow in the main hall.',
    read: true,
  },
  {
    id: 4,
    title: 'System Maintenance',
    description: 'The ERP will be down for maintenance tonight from 11 PM to 2 AM.',
    read: false,
  }
];

type NotificationsContextType = {
  open: boolean;
  setOpen: (open: boolean) => void;
  notifications: Notification[];
  unreadCount: number;
  handleMarkAsRead: (id: number) => void;
  handleMarkAllRead: () => void;
};

const NotificationsContext = React.createContext<NotificationsContextType | undefined>(undefined);

export function NotificationsProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const [notifications, setNotifications] = React.useState(initialNotifications);
  
  const unreadCount = React.useMemo(() => notifications.filter(n => !n.read).length, [notifications]);

  const handleMarkAsRead = (id: number) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };
  
  const handleMarkAllRead = () => {
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }

  const value = {
    open,
    setOpen,
    notifications,
    unreadCount,
    handleMarkAsRead,
    handleMarkAllRead,
  };

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const context = React.useContext(NotificationsContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationsProvider');
  }
  return context;
}
