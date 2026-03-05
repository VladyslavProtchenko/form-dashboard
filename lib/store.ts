import { create } from "zustand"
import type { FormStatus } from "@/lib/forms-store"

type FormsFilterStore = {
  statusFilter: FormStatus | "all"
  setStatusFilter: (v: FormStatus | "all") => void
}

export const useFormsFilterStore = create<FormsFilterStore>((set) => ({
  statusFilter: "all",
  setStatusFilter: (v) => set({ statusFilter: v }),
}))
