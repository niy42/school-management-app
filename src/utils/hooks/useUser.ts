/* eslint-disable @typescript-eslint/no-explicit-any */
import { signIn, useSession } from 'next-auth/react';
import { useEffect } from 'react';

export function useUser() {
  const { data: session, status } = useSession();

  const role = process.env.NEXT_PUBLIC_USER_ROLE || (session?.user as any)?.role

  console.log(session)

  useEffect(() => {
    if (!session) {
      signIn('credentials', { redirect: false, email: 'test@example.com', password: '12345' });
    }
  }, [session]);

  return {
    role,
    status,
    session
  };
}
