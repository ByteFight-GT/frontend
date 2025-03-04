'use server'
const WEBSERVER = process.env.NEXT_PUBLIC_WEBSERVER_URL;

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { createClient } from '@/utils/server'
import { encodedRedirect } from '@/utils/utils';
import { isNameExist } from '@/api/get';


export async function login(formData: FormData) {
  const supabase = await createClient();
  
  // type-casting here for convenience
  // in practice, you should validate your inputs
  const dat = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  };
  
  const { data, error } = await supabase.auth.signInWithPassword(dat);
  const token = data.session?.access_token;
  
  if (error) {
    // Instead of redirect, return the error
    return { 
      success: false, 
      error: error.message 
    };
  }
  
  // If successful, revalidate the layout
  revalidatePath('/', 'layout');
  
  // Return success data instead of redirecting
  return { 
    success: true, 
    user: data.user,
    token 
  };
}

export async function signup(formData: FormData) {
  const supabase = await createClient();
  
  const name = formData.get('name')?.toString();
  const email = formData.get('email')?.toString();
  const password = formData.get('password')?.toString();
  
  if (!email || !password || !name) {
    return { 
      success: false, 
      error: "All fields are required!" 
    };
  }
  
  if(!email.includes('@gatech.edu')) {
    return { 
      success: false, 
      error: "Only Georgia Tech emails are allowed" 
    };
  }
  
  const exists = await isNameExist(name);
  if (!exists.available) {
    return { 
      success: false, 
      error: "Name already exists" 
    };
  } 
  
  const { data, error } = await supabase.auth.signUp({
    email,
    password
  });
  
  if (error) {
    console.error(error.code + " " + error.message);
    return { 
      success: false, 
      error: error.message 
    };
  }
  
  const token = data.session?.access_token;
  
  try {
    const params = new URLSearchParams({
      email: email,
      name: name,
    });
    
    const response = await fetch(`${WEBSERVER}/api/v1/player/create?${params}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      }
    });
    
    if (!response.ok) {
      return { 
        success: false, 
        error: "Error creating player profile" 
      };
    }
    
    revalidatePath('/', 'layout');
    
    return { 
      success: true, 
      user: data.user,
      token 
    };
  } catch (err) {
    console.error("Error creating player:", err);
    return { 
      success: false, 
      error: "Failed to create player profile" 
    };
  }
}

export async function signout() {
  const supabase = await createClient();

  await supabase.auth.signOut();

  revalidatePath('/', 'layout');
  redirect('/');
}

export const forgotPasswordAction = async (formData: FormData) => {
  const email = formData.get("email")?.toString();
  const supabase = await createClient();
  // const header = await headers();
  // const origin = header.get("origin");
  const callbackUrl = formData.get("callbackUrl")?.toString();

  if (!email) {
    return encodedRedirect("error", "/forgot-password", "Email is required");
  }
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `https://bytefight.org/auth/callback?redirect_to=reset-password`
  });

  if (error) {
    console.error(error.message);
    return encodedRedirect(
      "error",
      "/forgot-password",
      "Could not reset password",
    );
  }

  if (callbackUrl) {
    return redirect(callbackUrl);
  }

  return encodedRedirect(
    "success",
    "/forgot-password",
    "Check your email for a link to reset your password.",
  );
};

export const resetPasswordAction = async (formData: FormData) => {
  const supabase = await createClient();

  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (!password || !confirmPassword) {
    encodedRedirect(
      "error",
      "/reset-password",
      "Password and confirm password are required",
    );
  }

  if (password !== confirmPassword) {
    encodedRedirect(
      "error",
      "/reset-password",
      "Passwords do not match",
    );
  }

  const { error } = await supabase.auth.updateUser({
    password: password,
  });

  if (error) {
    encodedRedirect(
      "error",
      "/reset-password",
      "Password update failed",
    );
  }

  encodedRedirect("success", "/reset-password", "Password updated");
};
