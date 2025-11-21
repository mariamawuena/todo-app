<script setup lang="ts">
import type { Subtask } from "../composables/useTodoStore"

defineProps<{
  items: Subtask[]
}>()

const emit = defineEmits<{
  add: []
  remove: [string]
}>()
</script>

<template>
  <div class="p-3 bg-[#1f1f1f] rounded-xl">
    <div class="flex justify-between items-center mb-1">
      <h3 class="text-xs font-medium">Subtasks</h3>
      <button
        type="button"
        @click="emit('add')"
        class="px-2 py-0.5 text-[11px] rounded-full bg-[#e7d5fe] text-[#161210] hover:bg-[#c6f277] cursor-pointer transition duration-150"
      >
        Add new
      </button>
    </div>

    <div v-if="items.length === 0" class="text-xs text-[#656565]">
      No subtasks yet.
    </div>

    <ul v-else class="space-y-2 mt-3">
      <li
        v-for="sub in items"
        :key="sub.id"
        class="flex items-center gap-2"
      >
        <input
          type="checkbox"
          v-model="sub.done"
          class="h-3 w-3 rounded border-[#454545] bg-[#161210] text-[#f4f5ee]"
        />
        <input
          type="text"
          v-model="sub.title"
          class="flex-1 h-7 rounded-lg border border-[#454545] focus:outline-none focus:ring-0 focus:border-[#f4f5ee] text-[11px] px-2"
          placeholder="Subtask name"
        />
        <button
          class="text-[11px] text-[#f4f5ee] hover:text-rose-400"
          type="button"
          @click="emit('remove', sub.id)"
        >
          ✕
        </button>
      </li>
    </ul>
  </div>
</template>