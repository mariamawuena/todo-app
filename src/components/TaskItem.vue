<script setup lang="ts">
import type { Task } from "../composables/useTodoStore"
import { useTodoStore } from "../composables/useTodoStore"

const { task } = defineProps<{ task: Task }>()
const store = useTodoStore()

const priorityColors: Record<string, string> = {
  low: "bg-[#c6f277] text-[#161210]",
  medium: "bg-[#ff8904] text-[#f4f5ee]",
  high: "bg-[#ec003f] text-[#f4f5ee]",
}
</script>

<template>
  <div class="p-4 flex items-center gap-3 rounded-xl bg-[#1f1f1f] text-[#f4f5ee] cursor-pointer">

    <!-- Done toggle -->
    <button
      class="h-4 w-4 mt-1 rounded-sm border border-[#454545] flex items-center justify-center text-xs text-[#f4f5ee] cursor-pointer"
      @click="store.toggleDone(task.id)"
      :aria-pressed="task.done"
    >
      <span v-if="task.done">✓</span>
    </button>

    <!-- Content -->
    <button
      class="flex flex-col flex-1 text-left cursor-pointer min-w-0"
      @click="store.openEditForm(task)"
    >
      <div class="flex items-center gap-2 min-w-0">
        <p
          class="text-sm font-medium line-clamp-1 min-w-0 flex-1"
          :class="task.done ? 'line-through text-[#757575]' : 'text-[#f4f5ee]'"
        >
          {{ task.title }}
        </p>
        <span
          class="px-2 py-0.5 text-[10px] uppercase rounded-full font-medium flex-shrink-0"
          :class="priorityColors[task.priority]"
        >
          {{ task.priority }}
        </span>
      </div>

      <p v-if="task.subtitle" class="text-xs text-[#757575] mt-0.5 line-clamp-1 min-w-0">
        {{ task.subtitle }}
      </p>

      <p v-if="task.notes" class="text-[11px] text-[#757575] mt-1 line-clamp-2 min-w-0">
        {{ task.notes }}
      </p>
    </button>

    <!-- Delete -->
    <button
      class="text-sm cursor-pointer text-[#f4f5ee]"
      @click="store.deleteTask(task.id)"
    >
      ✕
    </button>

  </div>
</template>