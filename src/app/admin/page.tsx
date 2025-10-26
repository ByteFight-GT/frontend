'use server';

import { getCurrentUser } from '@/api/bytefight';
import dynamic from 'next/dynamic';
import { redirect } from 'next/navigation';
import AdminApp from './AdminApp';

export default async function AdminPage() {
  try {
    const session = await getCurrentUser();
    if(!session.admin) {
      redirect('/');
    }
  } catch(e) {
    redirect('/');
  }

  return <AdminApp />;
}