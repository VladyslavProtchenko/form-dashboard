"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { formSchema, type FormSchema } from "@/schemas/formSchema"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Form as FormType } from "@/lib/forms-store"

type Props = {
  form?: FormType
}

export default function FormEditor({ form }: Props) {
  const router = useRouter()
  const isEdit = !!form

  const rhfForm = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: form
      ? {
          title: form.title,
          description: form.description ?? "",
          fieldsCount: form.fieldsCount,
          status: form.status,
        }
      : { title: "", description: "", fieldsCount: 0, status: "draft" },
  })

  const onSubmit = async (data: FormSchema) => {
    const url = isEdit ? `/api/forms/${form.id}` : "/api/forms"
    const method = isEdit ? "PUT" : "POST"

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })

    if (!res.ok) {
      toast.error(isEdit ? "Failed to update form" : "Failed to create form")
      return
    }

    toast.success(isEdit ? `"${data.title}" updated` : `"${data.title}" created`)
    router.push("/forms")
    router.refresh()
  }

  return (
    <Form {...rhfForm}>
      <form onSubmit={rhfForm.handleSubmit(onSubmit)} className="space-y-5 max-w-lg" noValidate>
        <FormField
          control={rhfForm.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Form title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={rhfForm.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
              <FormControl>
                <Textarea placeholder="What is this form about?" rows={3} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={rhfForm.control}
          name="fieldsCount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Number of Fields</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  min={0}
                  max={50}
                  {...field}
                  onChange={(e) => field.onChange(e.target.valueAsNumber)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={rhfForm.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent position="popper">
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={rhfForm.formState.isSubmitting}>
            {rhfForm.formState.isSubmitting ? "Saving…" : isEdit ? "Save changes" : "Create form"}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  )
}
