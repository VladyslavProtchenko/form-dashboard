import { z } from "zod"

export const formSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string(),
  fieldsCount: z.number().int("Must be a whole number").min(0, "Min 0").max(50, "Max 50"),
  status: z.enum(["draft", "active", "archived"], { message: "Select a status" }),
})

export type FormSchema = z.infer<typeof formSchema>
