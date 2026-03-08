import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
    return (
        <main className="flex min-h-screen items-center justify-center p-4">
            <Card className="w-full max-w-md text-center shadow-lg">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold font-headline">
                        Feature Not Available
                    </CardTitle>
                    <CardDescription>
                        The password reset functionality has been disabled.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="outline" asChild className="w-full">
                        <Link href="/">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Login
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </main>
    );
}
