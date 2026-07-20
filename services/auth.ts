import { supabase } from "@/config/supabase";

export type Role = "student" | "lecturer" | "admin";

interface RegisterUserProps {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNo : string
  role: Role;
}

export async function registerUser({
  firstName,
  lastName,
  email,
  password,
  phoneNo,
  role,
}: RegisterUserProps) {
  const {
    data: { user },
    error,
  } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        first_name: firstName,
        last_name: lastName,
        phone_no : phoneNo,
        role,
      },
    },
  });

  if (error) throw error;

  if (!user) throw new Error("Unable to create account.");

  const { error: profileError } = await supabase.from("profiles").insert({
    id: user.id,
    first_name: firstName,
    last_name: lastName,
    phone_no: phoneNo,
    email,
    role,
  });

  if (profileError) throw profileError;

  return user;
}

export async function signIn(
  email: string,
  password: string,
  expectedRole: Role
) {
  const {
    data: { user, session },
    error,
  } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;

  if (!user) throw new Error("Invalid login.");

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (profileError) throw profileError;

  // Prevent login through the wrong portal
  if (profile.role !== expectedRole) {
    await supabase.auth.signOut();
    throw new Error(`This account is registered as a ${profile.role}.`);
  }

  return {
    user,
    session,
    profile,
  };
}


export async function signOut() {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;
}

export async function getCurrentUser() {
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) return null;

    const { data: profile, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

    if (error) throw error;

    return {
        user,
        profile,
    };
}

export async function resetPassword(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email);

    if (error) throw error;
}