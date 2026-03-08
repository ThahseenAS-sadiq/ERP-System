'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as React from 'react';
import {
  Bell,
  LayoutDashboard,
  User,
  CheckSquare,
  Calendar,
  BarChart3,
  FileText,
  Menu,
  Flag,
  Mail,
  ClipboardList,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  useSidebar,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useNotifications } from '@/hooks/use-notifications';


const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/profile', label: 'Profile', icon: User },
  { href: '/attendance-entry', label: 'Attendance', icon: CheckSquare },
  { href: '/timetable', label: 'Timetable', icon: Calendar },
  { href: '/my-tasks', label: 'My Tasks', icon: ClipboardList },
  { href: '/my-attendance-log', label: 'My Attendance Log', icon: BarChart3 },
  { href: '/leave-apply', label: 'Leave Apply', icon: FileText },
];

function MenuItem({ item }: { item: (typeof menuItems)[0] }) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <SidebarMenuItem>
      <Link href={item.href} onClick={() => setOpenMobile(false)}>
        <SidebarMenuButton
          isActive={pathname === item.href}
          tooltip={{
            children: item.label,
          }}
        >
          <item.icon />
          {item.label}
        </SidebarMenuButton>
      </Link>
    </SidebarMenuItem>
  );
}

export function SideNav({ children }: { children: React.ReactNode }) {
  const {
    open,
    setOpen,
    notifications,
    unreadCount,
    handleMarkAsRead,
    handleMarkAllRead
  } = useNotifications();


  return (
    <>
      <Sidebar side="left" variant="sidebar" collapsible="icon">
        <SidebarHeader className="border-b group-data-[collapsible=icon]:hidden flex items-center justify-between">
          <h2 className="text-xl font-semibold">Menu</h2>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <MenuItem key={`${item.href}-${item.label}`} item={item} />
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
            <SidebarMenu>
                 <SidebarMenuItem>
                    <Link href="/report-to-admin?from=/dashboard">
                        <SidebarMenuButton
                            className="bg-destructive/10 text-destructive hover:bg-destructive/20"
                            tooltip={{
                                children: "Report an Issue",
                            }}
                        >
                            <Flag />
                            Report an Issue
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 bg-gradient-to-r from-primary to-blue-700 text-primary-foreground border-b shadow-sm">
          <div className="flex items-center gap-2">
            <SidebarTrigger>
              <Menu />
            </SidebarTrigger>
            <h1 className="text-xl font-semibold font-headline">
              Faculty Dashboard
            </h1>
          </div>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="relative hover:bg-white/10"
              >
                <Bell className="h-6 w-6" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                    {unreadCount}
                  </span>
                )}
                <span className="sr-only">View notifications</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="end">
              <Card className="border-0 shadow-none">
                <CardHeader className="flex flex-row items-center justify-between border-b p-4">
                  <CardTitle className="text-lg">Notifications</CardTitle>
                  {unreadCount > 0 && (
                    <Button variant="link" size="sm" className="p-0 h-auto" onClick={handleMarkAllRead}>
                        Mark all as read
                    </Button>
                  )}
                </CardHeader>
                <CardContent className="p-0">
                  {notifications.length > 0 ? (
                    <div className="flex flex-col gap-1 max-h-96 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={cn(
                            'grid grid-cols-[25px_1fr] items-start gap-3 p-4 text-sm cursor-pointer hover:bg-accent',
                            !notification.read && 'bg-primary/5'
                          )}
                          onClick={() => handleMarkAsRead(notification.id)}
                        >
                           <span className={cn(
                              "flex h-2 w-2 translate-y-1 rounded-full",
                              !notification.read ? 'bg-sky-500' : 'bg-teal-500'
                            )}/>
                          <div className="grid gap-1">
                            <p className="font-semibold">{notification.title}</p>
                            <p className="text-muted-foreground">
                              {notification.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 text-center text-muted-foreground">
                        <Mail className="mx-auto h-12 w-12" />
                        <p className="mt-2">No new notifications</p>
                    </div>
                  )}
                </CardContent>
                 {notifications.length > 0 && (
                    <CardFooter className="p-2 border-t">
                        <Button variant="link" className="w-full text-muted-foreground">View All Notifications</Button>
                    </CardFooter>
                 )}
              </Card>
            </PopoverContent>
          </Popover>
        </header>
        {children}
      </SidebarInset>
    </>
  );
}
