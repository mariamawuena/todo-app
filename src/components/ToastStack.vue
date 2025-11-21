<script setup lang="ts">
import { useTodoStore } from "../composables/useTodoStore"

const store = useTodoStore()
const toast = store.toast
</script>

<template>
  <teleport to="body">
    <div
      class="fixed inset-0 pointer-events-none flex items-end justify-center pb-6 sm:items-start sm:justify-end sm:px-6 sm:pt-6 z-40"
    >
      <div
        v-if="toast"
        class="pointer-events-auto bg-[#161210] text-[#f4f5ee] py-3 px-4 rounded-xl shadow-lg ring-1 ring-[#454545] flex items-center gap-3"
      >
        <span class="text-sm">{{ toast.message }}</span>

        <button
          v-if="toast.undo"
          class="px-3 py-1 rounded-full border border-[#454545] text-xs hover:bg-[#f4f5ee] hover:text-[#161210] cursor-pointer transition duration-150"
          @click="store.undo"
        >
          Undo
        </button>
      </div>
    </div>
  </teleport>
</template>