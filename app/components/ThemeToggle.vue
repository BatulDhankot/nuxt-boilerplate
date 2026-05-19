<template>
  <button
    @click="appStore.toggleTheme()"
    class="relative inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all duration-300 hover:bg-slate-300 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
    aria-label="Toggle theme"
  >
    <div class="relative w-5 h-5">
      <SunIcon
        class="absolute inset-0 w-5 h-5 transition-all duration-300"
        :class="isDark ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'"
      />
      <MoonIcon
        class="absolute inset-0 w-5 h-5 transition-all duration-300"
        :class="isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'"
      />
    </div>
  </button>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { SunIcon, MoonIcon } from 'lucide-vue-next';
import { useAppStore } from '~/stores/app';

const appStore = useAppStore();

const isDark = computed(() => appStore.theme === 'dark');

onMounted(() => {
  // Ensure the theme applies correctly right after mount (for SSR hydration)
  appStore.applyTheme();
});
</script>
