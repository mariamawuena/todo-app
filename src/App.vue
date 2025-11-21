<script setup lang="ts">
import { useTodoStore } from "./composables/useTodoStore"
import TaskList from "./components/TaskList.vue"
import TaskForm from "./components/TaskForm.vue"
import ToastStack from "./components/ToastStack.vue"

const store = useTodoStore()
const { filter, sortMode, searchQuery } = store
</script>

<template>
  <div class="min-h-screen bg-[#161210] text-[#f4f5ee] px-6 py-12 font-inter overflow-hidden">
    <main class="mx-auto max-w-3xl space-y-6 relative">
      
      <!-- Icons -->
      <svg class="absolute -top-[4rem] -right-[3rem] w-[6rem] h-[6rem] animate-[spin_50000ms_linear_infinite]" fill="#3868ff" enable-background="new 0 0 512 512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><g id="guide"></g><g id="GLYPH"><path d="m484.7 224c-8.6-8.6-19.9-13.3-32-13.3-45.8 0-91 7.4-134.4 22.1l-20.2 6.8c-1.2.4-1.9-1.3-.8-1.8l19.2-9.5c41.1-20.3 78.3-47 110.7-79.4 8.5-8.5 13.2-19.6 13.3-31.4.3-24.8-19.9-45.5-44.7-45.9-12.3-.2-23.9 4.6-32.6 13.3-32.4 32.4-59.1 69.6-79.4 110.7l-9.5 19.2c-.6 1.1-2.2.4-1.8-.8l6.8-20.2c14.7-43.4 22.1-88.6 22.1-134.4 0-12.1-4.7-23.5-13.3-32-8.6-8.6-19.9-13.3-32-13.3-12.1 0-23.5 4.7-32 13.3-8.6 8.6-13.3 19.9-13.3 32 0 45.8 7.4 91 22.1 134.4l6.8 20.2c.4 1.2-1.3 1.9-1.8.8l-9.5-19.2c-20.3-41.1-47-78.3-79.4-110.7l-1.4 1.4 1.4-1.4c-8.5-8.5-19.6-13.2-31.4-13.3-24.9-.3-45.6 19.9-45.9 44.7-.2 12.3 4.6 23.9 13.3 32.6 32.4 32.4 69.6 59.1 110.7 79.4l19.2 9.5c1.1.6.4 2.2-.8 1.8l-20.2-6.8c-43.4-14.7-88.6-22.1-134.4-22.1-12.1 0-23.5 4.7-32 13.3-17.7 17.7-17.7 46.4 0 64.1 8.6 8.6 19.9 13.3 32 13.3 45.8 0 91-7.4 134.4-22.1l20.2-6.8c1.2-.4 1.9 1.3.8 1.8l-19.2 9.5c-41.1 20.3-78.3 47-110.7 79.4-8.5 8.5-13.2 19.6-13.3 31.4-.3 24.8 19.9 45.5 44.7 45.9 12.3.2 23.9-4.6 32.6-13.3 32.4-32.4 59.1-69.6 79.4-110.7l9.5-19.2c.6-1.1 2.2-.4 1.8.8l-6.8 20.2c-14.7 43.4-22.1 88.6-22.1 134.4 0 12.1 4.7 23.5 13.3 32 8.6 8.6 19.9 13.3 32 13.3 12.1 0 23.5-4.7 32-13.3 8.6-8.6 13.3-19.9 13.3-32 0-45.8-7.4-91-22.1-134.4l-6.8-20.2c-.4-1.2 1.3-1.9 1.8-.8l9.5 19.2c20.3 41.1 47 78.3 79.4 110.7l1.4-1.4-1.4 1.4c8.5 8.5 19.6 13.2 31.4 13.3 24.8.3 45.5-19.9 45.9-44.7.2-12.3-4.6-23.9-13.3-32.6-32.4-32.4-69.6-59.1-110.7-79.4l-19.2-9.5c-1.1-.6-.4-2.2.8-1.8l20.2 6.8c43.4 14.7 88.6 22.1 134.4 22.1 12.1 0 23.5-4.7 32-13.3 17.7-17.7 17.7-46.5 0-64.1z"></path></g><g id="Number"></g></svg>
      <svg class="absolute -top-[3.4rem] right-[4rem] w-[2rem] h-[2rem] opacity-0 animate-[fade-in_2500ms_ease-out_forwards]" fill="#f4f5ee" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" id="fi_11618857"><clipPath id="clip0_0_665"><path d="m0 0h24v24h-24z"></path></clipPath><g clip-path="url(#clip0_0_665)"><path d="m12.9786 4.79414-.9786-4.651928-.9786 4.651928c-.3219 1.53025-1.08202 2.9338-2.18774 4.03952s-2.50927 1.86584-4.03952 2.18774l-4.651928.9786 4.651928.9786c1.53023.3219 2.93379 1.0821 4.03952 2.1878 1.10572 1.1057 1.86584 2.5092 2.18774 4.0395l.9786 4.6519.9786-4.6519c.3219-1.5303 1.082-2.9338 2.1877-4.0395 1.1058-1.1057 2.5093-1.8659 4.0396-2.1878l4.6519-.9786-4.6519-.9786c-1.5303-.3219-2.9339-1.08202-4.0396-2.18774s-1.8658-2.50927-2.1877-4.03952z"></path></g></svg>
      
      <!-- Header -->
      <header class="flex flex-col gap-6">
        <div class="space-y-2">
          <h1 class="text-5xl font-medium tracking-tight font-bricolage">My todo app</h1>
          <p class="text-[#e7d5fe] text-md">Fast, simple, and polished.</p>
        </div>

        <button
          @click="store.openCreateForm"
          class="rounded-xl bg-[#c6f277] text-[#161210] px-4 py-3 text-sm font-medium hover:bg-[#e7d5fe] cursor-pointer transition duration-150"
        >
          New task
        </button>
      </header>

      <!-- Filters + Search -->
      <section class="rounded-xl bg-[#1f1f1f] p-3 flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">

        <!-- Filters -->
        <div class="flex gap-2">
          <button
            v-for="f in ['all','active','done']"
            :key="f"
            @click="store.setFilter(f as any)"
            class="px-3 py-1 rounded-full text-xs font-medium capitalize transition"
            :class="filter === f ?
              'bg-[#f4f5ee] text-[#161210] border border-[#f4f5ee] cursor-pointer transition duration-150' :
              'border border-[#454545] hover:bg-[#f4f5ee] hover:text-[#161210] cursor-pointer transition duration-150'"
          >
            {{ f }}
          </button>
        </div>

        <!-- Sort + Search -->
        <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <select
            class="h-9 rounded-lg border border-[#454545] px-3 text-sm focus:outline-none focus:ring-0 focus:border-[#f4f5ee] appearance-none"
            :value="sortMode"
            @change="store.setSortMode(($event.target as HTMLSelectElement).value as any)"
          >
            <option value="updatedAt">Latest updated</option>
            <option value="priority">Priority</option>
          </select>

          <input
            type="search"
            class="h-9 rounded-lg border border-[#454545] px-3 text-sm focus:outline-none focus:ring-0 focus:border-[#f4f5ee]"
            placeholder="Search tasks…"
            :value="searchQuery"
            @input="store.setSearch(($event.target as HTMLInputElement).value)"
          />
        </div>
      </section>

      <!-- Tasks -->
      <TaskList />

      <!-- Dialog + Toast -->
      <TaskForm />
      <ToastStack />

    </main>
  </div>
</template>