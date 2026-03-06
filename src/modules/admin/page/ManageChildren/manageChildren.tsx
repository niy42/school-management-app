'use client';

import ProfilePage from '@/components/ProfilePage/profilePage';
import ProfileLayout from '@/layout/Shared/profileLayout';
import { useParams } from 'next/navigation';

export default function ProfileDetailsPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? '';

  return (
    <ProfileLayout params={{ id }}>
      <ProfilePage childId={id} />
    </ProfileLayout>
  );
}
