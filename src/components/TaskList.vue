<script setup lang="ts">
import { useTodoStore } from "../composables/useTodoStore"
import TaskItem from "./TaskItem.vue"

const store = useTodoStore()
</script>

<template>
  <section class="space-y-1">
    
    <!-- Empty State -->
    <div
      v-if="store.visibleTasks.value.length === 0"
      class="p-6 text-center text-sm rounded-xl bg-[#1f1f1f] text-[#f4f5ee]"
    >
      <p class="font-medium mb-4">
        {{ store.searchQuery ? 'No results found.' : 'Your list is empty.' }}
      </p>
      <p v-if="!store.searchQuery" class="text-slate-400 mb-4">
        Add your first task to get started.
      </p>

      <button
        @click="store.openCreateForm"
        class="px-4 py-2 rounded-full bg-[#e7d5fe] text-[#161210] text-xs font-medium hover:bg-[#c6f277] transition cursor-pointer transition duration-150"
      >
        New task
      </button>
    </div>

    <!-- List -->
    <TaskItem
      v-for="t in store.visibleTasks.value"
      :key="t.id"
      :task="t"
    />
  </section>
</template>