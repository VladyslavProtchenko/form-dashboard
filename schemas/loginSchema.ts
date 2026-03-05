import { z } from "zod"


export const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email" }),
  role: z.enum(["Individual", "Admin"], { 
    message: "Role is required"
  }),
})


export type LoginSchema = z.infer<typeof loginSchema>