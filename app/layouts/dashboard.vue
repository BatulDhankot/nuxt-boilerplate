<script setup lang="ts">
import { Menu, Shield } from 'lucide-vue-next';
import { useAppStore } from '~/stores/app';

const appStore = useAppStore();
</script>

<template>
  <div
    class="min-h-screen bg-slate-50 dark:bg-[#0f172a] text-slate-800 dark:text-slate-200 transition-colors duration-300">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Main Content Wrapper -->
    <div class="md:pl-64 flex flex-col min-h-screen">

      <!-- Mobile Header -->
      <header
        class="sticky top-0 z-30 md:hidden bg-white/80 dark:bg-[#0f172a]/80 backdrop-blur-md border-b border-slate-200 dark:border-white/10 h-16 flex items-center justify-between px-4">
        <div class="flex items-center gap-2">
          <div
            class="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Shield class="w-5 h-5 text-white" />
          </div>
          <span class="font-bold text-lg text-slate-900 dark:text-white">Nuxt<span
              class="text-indigo-500">Auth</span></span>
        </div>

        <button @click="appStore.toggleSidebar()"
          class="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
          <Menu class="w-6 h-6" />
        </button>
      </header>

      <!-- Page Content -->
      <main class="flex-1 p-4 sm:p-6 lg:p-8">
        <slot />
      </main>
    </div>
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  @apply bg-slate-300 dark:bg-slate-700 rounded-full;
}

::-webkit-scrollbar-thumb:hover {
  @apply bg-slate-400 dark:bg-slate-600;
}
</style>
