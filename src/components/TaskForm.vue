<script setup lang="ts">
import { ref, watch, nextTick } from "vue"
import { useTodoStore, type Priority, type Subtask } from "../composables/useTodoStore"
import SubtaskList from "./SubtaskList.vue"

const store = useTodoStore()
const { isFormOpen, editingTask } = store

// Form state
const title = ref("")
const subtitle = ref("")
const notes = ref("")
const priority = ref<Priority>("medium")
const subtasks = ref<Subtask[]>([])

const titleInput = ref<HTMLInputElement | null>(null)

// Sync form whenever dialog opens
watch(
  isFormOpen,
  async open => {
    if (open) {
      const t = editingTask.value
      if (t) {
        title.value = t.title
        subtitle.value = t.subtitle
        notes.value = t.notes
        priority.value = t.priority
        subtasks.value = t.subtasks.map(s => ({ ...s }))
      } else {
        title.value = ""
        subtitle.value = ""
        notes.value = ""
        priority.value = "medium"
        subtasks.value = []
      }

      // Focus after render
      await nextTick()
      titleInput.value?.focus()
    }
  }
)

function submit() {
  if (!title.value.trim()) return

  store.upsertTask({
    id: editingTask.value?.id,
    title: title.value,
    subtitle: subtitle.value,
    notes: notes.value,
    priority: priority.value,
    subtasks: subtasks.value.filter(s => s.title.trim()),
  })
}

function addSubtask() {
  subtasks.value.push(store.createEmptySubtask())
}

function removeSubtask(id: string) {
  subtasks.value = subtasks.value.filter(s => s.id !== id)
}
</script>

<template>
  <teleport to="body">
    <div
      v-if="isFormOpen"
      class="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center px-6 py-8 z-30 animate-[fade-in_150ms_ease-out_forwards]"
      @keydown.esc="store.closeForm"
    >
      <form
        class="bg-[#161210] text-[#f4f5ee] w-full max-w-lg rounded-2xl p-5 space-y-4 ring-1 ring-[#454545]"
        @submit.prevent="submit"
      >
        <header class="flex justify-between items-center">
          <h2 class="text-xl font-medium font-bricolage">
            {{ editingTask ? "Edit task" : "New task" }}
          </h2>
          <button @click="store.closeForm" type="button" class="text-md cursor-pointer">
            ✕
          </button>
        </header>

        <!-- Title -->
        <div class="flex flex-col gap-1">
          <label class="text-xs font-medium">
            Title <span class="text-rose-400">*</span>
          </label>
          <input
            ref="titleInput"
            v-model="title"
            class="h-9 rounded-lg border border-[#454545] px-3 text-sm focus:outline-none focus:ring-0 focus:border-[#f4f5ee]"
            placeholder="Task title"
          />
        </div>

        <!-- Subtitle -->
        <div class="flex flex-col gap-1">
          <label class="text-xs font-medium">Subtitle</label>
          <input
            v-model="subtitle"
            class="h-9 rounded-lg border border-[#454545] px-3 text-sm focus:outline-none focus:ring-0 focus:border-[#f4f5ee]"
            placeholder="Optional"
          />
        </div>

        <!-- Notes -->
        <div class="flex flex-col gap-1">
          <label class="text-xs font-medium">Notes</label>
          <textarea
            v-model="notes"
            rows="3"
            class="rounded-lg border border-[#454545] px-3 py-2 text-sm focus:outline-none focus:ring-0 focus:border-[#f4f5ee]"
            placeholder="Details..."
          ></textarea>
        </div>

        <!-- Priority -->
        <div class="flex flex-col gap-1">
          <label class="text-xs font-medium">Priority</label>
          <select
            v-model="priority"
            class="h-9 rounded-lg border border-[#454545] px-3 text-sm focus:outline-none focus:ring-0 focus:border-[#f4f5ee] appearance-none"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <!-- Subtasks -->
        <SubtaskList
          :items="subtasks"
          @add="addSubtask"
          @remove="removeSubtask"
        />

        <!-- Buttons -->
        <footer class="flex justify-end gap-2 pt-2">
          <button
            type="button"
            class="px-4 py-1.5 rounded-lg border border-[#454545] text-xs hover:bg-[#f4f5ee] hover:text-[#161210] cursor-pointer transition duration-150"
            @click="store.closeForm"
          >
            Cancel
          </button>

          <button
            type="submit"
            :disabled="!title.trim()"
            class="px-4 py-1.5 rounded-lg bg-[#c6f277] text-[#161210] text-xs font-medium disabled:bg-[#454545] disabled:text-[#757575] hover:bg-[#e7d5fe] cursor-pointer transition duration-150"
          >
            {{ editingTask ? "Save" : "Create" }}
          </button>
        </footer>
      </form>
    </div>
  </teleport>
</template>