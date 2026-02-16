import { createClient } from "@supabase/supabase-js";

const logger = (...args) => console.log("[LoginService]", ...args);


import { supabase } from "./supabaseClient";

export async function login({ email, pass }) {
  logger("Attempting login", { email });
  logger("Attempting pass", { pass });

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password: pass,
  });

  if (error) {
    logger("Login error", error);
    throw error;
  }

  return data.user;
}

export async function signup({ email, pass }) {
  logger("Attempting signup", { email });

  const { data, error } = await supabase.auth.signUp({
    email,
    password: pass,
  });

  if (error) {
    logger("Signup error", error);
    throw error;
  }

  return data;
}