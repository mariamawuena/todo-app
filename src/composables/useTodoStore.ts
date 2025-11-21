// Central state management using a lightweight composable.
// This keeps the project simple (no Vuex/Pinia) while keeping business logic centralized.
// Includes undo, persistence, sorting, search, subtasks, and clean structure.

import { ref, computed } from "vue"

export type Priority = "low" | "medium" | "high"

export interface Subtask {
  id: string
  title: string
  done: boolean
}

export interface Task {
  id: string
  title: string
  subtitle: string
  notes: string
  priority: Priority
  done: boolean
  subtasks: Subtask[]
  createdAt: number
  updatedAt: number
}

type Filter = "all" | "active" | "done"
type SortMode = "updatedAt" | "priority"

type UndoAction =
  | { type: "delete"; task: Task; index: number }
  | { type: "toggle"; taskId: string; previous: boolean }

const tasks = ref<Task[]>([])
const filter = ref<Filter>("all")
const sortMode = ref<SortMode>("updatedAt")
const searchQuery = ref("")

// Dialog state
const isFormOpen = ref(false)
const editingTask = ref<Task | null>(null)

// Toast / undo
const toast = ref<{ id: number; message: string; undo: boolean } | null>(null)
const undoAction = ref<UndoAction | null>(null)
let undoTimer: number | null = null

const STORAGE = "todo-app-data"

// ---- Persistence ----
// Includes corruption fallback → UX should never break from bad JSON.
// All task changes are automatically persisted to LocalStorage.
function isLocalStorageAvailable(): boolean {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return false
    }
    // Test if localStorage is actually usable
    const test = "__localStorage_test__"
    localStorage.setItem(test, test)
    localStorage.removeItem(test)
    return true
  } catch {
    return false
  }
}

function load() {
  if (!isLocalStorageAvailable()) {
    console.warn("LocalStorage is not available")
    return
  }
  
  try {
    const raw = localStorage.getItem(STORAGE)
    if (!raw) {
      console.log("No existing data in LocalStorage")
      return
    }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) throw new Error("format")
    tasks.value = parsed
    console.log(`Loaded ${tasks.value.length} task(s) from LocalStorage`)
  } catch (error) {
    console.error("Error loading from LocalStorage:", error)
    tasks.value = []
    showToast("Local data was corrupted and reset.", false)
  }
}

function save() {
  if (!isLocalStorageAvailable()) {
    console.warn("LocalStorage is not available - cannot save")
    showToast("Cannot save: LocalStorage is disabled in this browser.", false)
    return
  }
  
  try {
    const dataToSave = JSON.stringify(tasks.value)
    localStorage.setItem(STORAGE, dataToSave)
    console.log(`Saved ${tasks.value.length} task(s) to LocalStorage`)
  } catch (error) {
    // Handle localStorage quota exceeded or other errors
    console.error("Failed to save to LocalStorage:", error)
    showToast("Failed to save changes. Please check your browser storage.", false)
  }
}

// ---- Toast + Undo ----
function showToast(message: string, undo = false) {
  toast.value = { id: Date.now(), message, undo }
}

function clearUndo() {
  undoAction.value = null
  toast.value = null
  if (undoTimer) clearTimeout(undoTimer)
}

function scheduleUndoClear() {
  if (undoTimer) clearTimeout(undoTimer)
  undoTimer = window.setTimeout(clearUndo, 5000)
}

// ---- Dialog Actions ----
function openCreateForm() {
  editingTask.value = null
  isFormOpen.value = true
}

function openEditForm(task: Task) {
  editingTask.value = { ...task, subtasks: task.subtasks.map(s => ({ ...s })) }
  isFormOpen.value = true
}

function closeForm() {
  editingTask.value = null
  isFormOpen.value = false
}

// ---- Create / Update ----
// One function = DRY. Avoid duplicate create/update logic.
function upsertTask(data: {
  id?: string
  title: string
  subtitle: string
  notes: string
  priority: Priority
  subtasks: Subtask[]
}) {
  if (!data.title.trim()) return

  const now = Date.now()

  if (data.id) {
    // Update
    const idx = tasks.value.findIndex(t => t.id === data.id)
    if (idx !== -1) {
      const prev = tasks.value[idx]!
      const updated: Task = {
        ...prev,
        title: data.title.trim(),
        subtitle: data.subtitle.trim(),
        notes: data.notes.trim(),
        priority: data.priority,
        subtasks: data.subtasks,
        updatedAt: now,
      }
      tasks.value[idx] = updated
      showToast("Task updated")
    }
  } else {
    // Create
    const t: Task = {
      id: crypto.randomUUID(),
      title: data.title.trim(),
      subtitle: data.subtitle.trim(),
      notes: data.notes.trim(),
      priority: data.priority,
      subtasks: data.subtasks,
      done: false,
      createdAt: now,
      updatedAt: now,
    }
    tasks.value.unshift(t)
    showToast("Task created")
  }

  save()
  closeForm()
}

// ---- Delete ----
function deleteTask(id: string) {
  const idx = tasks.value.findIndex(t => t.id === id)
  if (idx === -1) return

  const [deleted] = tasks.value.splice(idx, 1)
  if (!deleted) return

  undoAction.value = { type: "delete", task: deleted, index: idx }
  showToast("Task deleted", true)
  save()
  scheduleUndoClear()
}

// ---- Toggle Done ----
function toggleDone(id: string) {
  const t = tasks.value.find(t => t.id === id)
  if (!t) return

  const previous = t.done
  t.done = !t.done
  t.updatedAt = Date.now()

  // Subtasks inherit parent state
  t.subtasks = t.subtasks.map(s => ({ ...s, done: t.done }))

  undoAction.value = { type: "toggle", taskId: id, previous }
  showToast(t.done ? "Marked done" : "Restored", true)
  save()
  scheduleUndoClear()
}

// ---- Undo handler ----
function undo() {
  if (!undoAction.value) return
  const a = undoAction.value

  if (a.type === "delete") {
    tasks.value.splice(a.index, 0, a.task)
  }

  if (a.type === "toggle") {
    const t = tasks.value.find(t => t.id === a.taskId)
    if (t) {
      t.done = a.previous
      t.updatedAt = Date.now()
    }
  }

  save()
  clearUndo()
}

// ---- Filtering / Sorting / Search ----
// Single computed keeps UI lean and declarative.
const visibleTasks = computed(() => {
  let list = [...tasks.value]

  if (filter.value === "active") list = list.filter(t => !t.done)
  if (filter.value === "done") list = list.filter(t => t.done)

  const q = searchQuery.value.trim().toLowerCase()
  if (q) {
    list = list.filter(t =>
      [t.title, t.subtitle, t.notes]
        .filter(Boolean)
        .some(v => v!.toLowerCase().includes(q))
    )
  }

  if (sortMode.value === "updatedAt") {
    // Reasoning: users typically want recently-touched tasks first
    list.sort((a, b) => b.updatedAt - a.updatedAt)
  } else {
    const rank: Record<Priority, number> = { high: 0, medium: 1, low: 2 }
    list.sort((a, b) => rank[a.priority] - rank[b.priority])
  }

  return list
})

// ---- Subtask Helper ----
function createEmptySubtask(): Subtask {
  return { id: crypto.randomUUID(), title: "", done: false }
}

// ---- Initialization ----
let isInitialized = false

// ---- Export API ----
export function useTodoStore() {
  // Initialize only once when store is first used
  if (!isInitialized && typeof window !== "undefined") {
    load()
    isInitialized = true
  }
  
  return {
    // state
    tasks,
    visibleTasks,
    filter,
    sortMode,
    searchQuery,
    isFormOpen,
    editingTask,
    toast,

    // CRUD
    upsertTask,
    deleteTask,
    toggleDone,

    // dialog
    openCreateForm,
    openEditForm,
    closeForm,

    // UX helpers
    undo,
    setFilter: (v: Filter) => (filter.value = v),
    setSortMode: (v: SortMode) => (sortMode.value = v),
    setSearch: (v: string) => (searchQuery.value = v),
    createEmptySubtask,
  }
}