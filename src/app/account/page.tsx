'use client';

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/firebase/provider';
import { signOut } from 'firebase/auth';
import { Loader2 } from 'lucide-react';

export default function AccountPage() {
  const { user, loading } = useUser();
  const router = useRouter();
  const auth = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-10rem)]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null; // Or a redirect component
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-3xl">My Account</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col items-center space-y-4">
            <Avatar className="h-24 w-24 border-2 border-primary">
              <AvatarImage src={user.photoURL || undefined} />
              <AvatarFallback className="text-3xl">
                {user.displayName ? user.displayName[0] : user.email ? user.email[0].toUpperCase() : 'U'}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-center text-xl font-semibold">{user.displayName || 'No display name'}</p>
              <p className="text-center text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <Button onClick={handleLogout} variant="destructive" className="w-full">
            Log Out
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
