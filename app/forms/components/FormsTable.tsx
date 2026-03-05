"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import type { Form, FormStatus } from "@/lib/forms-store"
import { useFormsFilterStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

const STATUS_LABELS: Record<FormStatus, string> = {
  draft: "Draft",
  active: "Active",
  archived: "Archived",
}

const STATUS_COLORS: Record<FormStatus, string> = {
  draft: "bg-yellow-100 text-yellow-700",
  active: "bg-green-100 text-green-700",
  archived: "bg-muted text-muted-foreground",
}

type Props = {
  forms: Form[]
  isAdmin: boolean
}

export default function FormsTable({ forms, isAdmin }: Props) {
  const router = useRouter()
  const { statusFilter, setStatusFilter } = useFormsFilterStore()
  const [deleteTarget, setDeleteTarget] = useState<Form | null>(null)
  const [deleting, setDeleting] = useState(false)

  const filtered = statusFilter === "all"
    ? forms
    : forms.filter((f) => f.status === statusFilter)

  const handleExportCsv = () => {
    const rows = [
      ["Title", "Status", "Fields", "Updated"],
      ...filtered.map((f) => [
        `"${f.title}"`,
        f.status,
        String(f.fieldsCount),
        new Date(f.updatedAt).toLocaleDateString(),
      ]),
    ]
    const csv = rows.map((r) => r.join(",")).join("\n")
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }))
    const a = document.createElement("a")
    a.href = url
    a.download = "forms.csv"
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      const res = await fetch(`/api/forms/${deleteTarget.id}`, { method: "DELETE" })
      if (!res.ok) throw new Error()
      toast.success(`"${deleteTarget.title}" deleted`)
      setDeleteTarget(null)
      router.refresh()
    } catch {
      toast.error("Failed to delete form")
    } finally {
      setDeleting(false)
    }
  }

  return (
    <>
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Filter:</span>
          <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as FormStatus | "all")}>
            <SelectTrigger className="w-full sm:!w-36 !h-8 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper">
              {(["all", "active", "draft", "archived"] as const).map((s) => (
                <SelectItem key={s} value={s}>
                  {s === "all" ? "All" : STATUS_LABELS[s]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2 sm:ml-auto">
          <Button variant="outline" size="sm" onClick={handleExportCsv} disabled={filtered.length === 0} className="flex-1 sm:flex-none">
            Export CSV
          </Button>
          {isAdmin && (
            <Link href="/forms/new" className="flex-1 sm:flex-none">
              <Button size="sm" className="w-full">+ New Form</Button>
            </Link>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground py-8 text-center">No forms found.</p>
      ) : (
        <>
          {/* Mobile cards */}
          <div className="flex flex-col gap-3 sm:hidden">
            {filtered.map((form) => (
              <div key={form.id} className="border rounded-lg p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-medium text-sm leading-snug">{form.title}</span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ${STATUS_COLORS[form.status]}`}>
                    {STATUS_LABELS[form.status]}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>{form.fieldsCount} fields</span>
                  <span>{new Date(form.updatedAt).toLocaleDateString()}</span>
                </div>
                {isAdmin && (
                  <div className="flex gap-2 pt-1">
                    <Link href={`/forms/${form.id}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">Edit</Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-destructive hover:text-destructive"
                      onClick={() => setDeleteTarget(form)}
                    >
                      Delete
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden sm:block border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 border-b">
                <tr>
                  {["Title", "Status", "Fields", "Updated"].map((col) => (
                    <th key={col} className="text-left px-4 py-2.5 font-medium text-muted-foreground">{col}</th>
                  ))}
                  {isAdmin && <th className="px-4 py-2.5" />}
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.map((form) => (
                  <tr key={form.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{form.title}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[form.status]}`}>
                        {STATUS_LABELS[form.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{form.fieldsCount}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {new Date(form.updatedAt).toLocaleDateString()}
                    </td>
                    {isAdmin && (
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <Link href={`/forms/${form.id}`}>
                            <Button variant="ghost" size="sm">Edit</Button>
                          </Link>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive"
                            onClick={() => setDeleteTarget(form)}
                          >
                            Delete
                          </Button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <Dialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Form</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground py-2">
            Are you sure you want to delete{" "}
            <span className="font-medium text-foreground">"{deleteTarget?.title}"</span>?
            This action cannot be undone.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)} disabled={deleting}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete} disabled={deleting}>
              {deleting ? "Deleting…" : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
