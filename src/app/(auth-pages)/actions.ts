'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { createClient } from '@/utils/server'

export async function login(formData: FormData) {
  const supabase = await createClient()

  // type-casting here for convenience
  // in practice, you should validate your inputs
  const dat = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { data, error } = await supabase.auth.signInWithPassword(dat)

  const token = data.session?.access_token;
  console.log(token);

  if (error) {
    redirect('/error')
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  // type-casting here for convenience
  // in practice, you should validate your inputs
  const dat = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { data, error } = await supabase.auth.signUp(dat)

  if (error) {
    redirect('/error')
  }

  const token = data.session?.access_token;

  const params = new URLSearchParams({
    email: dat.email,
    name: formData.get('name') as string,
  });

  fetch(`https://botfightwebserver.onrender.com/api/v1/player/create?${params}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
    }
  });

  // TEMPORARY: Only for CS 6601
  const response =  fetch(`https://botfightwebserver.onrender.com/api/v1/team?name=Team ${params.get('name')}`, {
    method: 'POST', 
    headers: {
      'Authorization': `Bearer ${token}`,
    }
    });

  revalidatePath('/', 'layout')
  redirect('/')
}

export async function signout() {
  const supabase = await createClient();

  await supabase.auth.signOut();

  revalidatePath('/', 'layout');
  redirect('/');
}
