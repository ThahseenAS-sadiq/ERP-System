'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardFooter,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { LogOut, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export const user = {
  name: 'Dr. Ramesh Kumar',
  designation: 'Assistant Professor',
  department: 'Computer Science & Engineering',
  phone: '+91 9876543210',
  email: 'ramesh.kumar@example.com',
  password: 'password123',
  subjects: ['Data Structures', 'Algorithms', 'Database Management Systems'],
  experience: '10 Years',
  experienceInCollege: '2 Years',
  qualification: 'Ph.D in Computer Science',
  photoURL: 'https://picsum.photos/seed/person/100/100',
};

const ProfileField = ({ label, value }: { label: string; value: string | string[] }) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 items-start gap-2 sm:gap-4">
    <Label className="text-muted-foreground sm:text-right">{label}</Label>
    <div className="col-span-2">
      {Array.isArray(value) ? (
        <ul className="list-disc list-inside space-y-1">
          {value.map((item, index) => (
            <li key={index} className="text-sm">{item}</li>
          ))}
        </ul>
      ) : (
        <p className="text-sm font-medium">{value}</p>
      )}
    </div>
  </div>
);

export function ProfileCard() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const handleSignOut = async () => {
    router.push('/');
  };

  return (
    <Card className="w-full shadow-lg border">
        <CardHeader className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left">
            <Avatar className="h-24 w-24">
            <AvatarImage src={user.photoURL} alt={user.name} data-ai-hint="profile picture" />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="space-y-1">
            <h2 className="text-2xl font-bold">{user.name}</h2>
            <p className="text-muted-foreground">{user.designation}</p>
            </div>
        </CardHeader>
        <CardContent className="space-y-6">
        <Separator />
        <div className="space-y-4">
            <ProfileField label="Department" value={user.department} />
            <ProfileField label="Designation" value={user.designation} />
            <ProfileField label="Phone No" value={user.phone} />
            <ProfileField label="Email ID" value={user.email} />
            <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-2 sm:gap-4">
                <Label htmlFor="password" className="text-muted-foreground sm:text-right">Password</Label>
                <div className="col-span-2 relative">
                <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={user.password}
                readOnly
                className="pr-10"
                />
                <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute inset-y-0 right-0 h-full"
                onClick={() => setShowPassword(!showPassword)}
                >
                {showPassword ? <EyeOff /> : <Eye />}
                <span className="sr-only">
                    {showPassword ? 'Hide password' : 'Show password'}
                </span>
                </Button>
                </div>
            </div>
            <Separator />
            <ProfileField label="Subjects Assigned" value={user.subjects} />
            <ProfileField label="Experience" value={user.experience} />
            <ProfileField label="Experience in this college" value={user.experienceInCollege} />
            <ProfileField label="Qualification" value={user.qualification} />
        </div>
        </CardContent>
        <CardFooter className="flex-col sm:flex-row justify-end gap-2">
            <Button asChild variant="outline" className="w-full sm:w-auto">
                <Link href="/dashboard">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Go to Dashboard
                </Link>
            </Button>
            <Button
                onClick={handleSignOut}
                variant="destructive"
                className="w-full sm:w-auto"
            >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
            </Button>
        </CardFooter>
    </Card>
  );
}
