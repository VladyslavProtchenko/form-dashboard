"use server"

import { signIn } from "@/auth"
import { AuthError } from "next-auth"
import { loginSchema, type LoginSchema } from "@/schemas/loginSchema"

export type LoginResult = { success: false; message: string }

export async function loginAction(data: LoginSchema): Promise<LoginResult> {
  const parsed = loginSchema.safeParse(data)
  if (!parsed.success) {
    return { success: false, message: "Invalid credentials" }
  }

  try {
    await signIn("credentials", { ...parsed.data, redirectTo: "/forms" })
  } catch (error) {
    if (error instanceof AuthError) {
      return { success: false, message: "Invalid credentials" }
    }
    throw error // re-throw redirect
  }

  return { success: false, message: "Unknown error" }
}
