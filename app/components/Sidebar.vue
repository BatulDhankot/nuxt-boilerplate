<template>
  <aside
    class="fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-[#0f172a] border-r border-slate-200 dark:border-white/10 transform transition-transform duration-300 ease-in-out md:translate-x-0 flex flex-col"
    :class="appStore.sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'">
    <!-- Brand -->
    <div class="h-16 flex items-center px-6 border-b border-slate-200 dark:border-white/10">
      <div
        class="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mr-3">
        <Shield class="w-5 h-5 text-white" />
      </div>
      <span class="font-bold text-xl tracking-tight text-slate-900 dark:text-white">Nuxt<span
          class="text-indigo-500">Auth</span></span>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 overflow-y-auto py-4 px-3 space-y-1">
      <NuxtLink to="/" class="flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
        :class="route.path === '/' ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'">
        <LayoutDashboard class="w-5 h-5 mr-3" />
        Dashboard
      </NuxtLink>

      <NuxtLink to="/profile" class="flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
        :class="route.path === '/profile' ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'">
        <User class="w-5 h-5 mr-3" />
        Profile
      </NuxtLink>

      <a href="#"
        class="flex items-center px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-colors">
        <Folder class="w-5 h-5 mr-3" />
        Projects
      </a>

      <a href="#"
        class="flex items-center px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-colors">
        <Users class="w-5 h-5 mr-3" />
        Team
      </a>
    </nav>

    <!-- Bottom Actions -->
    <div class="p-4 border-t border-slate-200 dark:border-white/10 space-y-3">
      <div class="flex items-center justify-between px-2">
        <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Theme</span>
        <ThemeToggle />
      </div>

      <button @click="logout"
        class="w-full flex items-center px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
        <LogOut class="w-5 h-5 mr-3" />
        Logout
      </button>
    </div>
  </aside>

  <!-- Mobile Overlay -->
  <div v-if="appStore.sidebarOpen" class="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden"
    @click="appStore.setSidebarOpen(false)"></div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import { LayoutDashboard, User, Folder, Users, LogOut, Shield } from 'lucide-vue-next';
import { useAuthStore } from '~/stores/auth';
import { useAppStore } from '~/stores/app';

const route = useRoute();
const authStore = useAuthStore();
const appStore = useAppStore();

const logout = () => {
  authStore.logout();
};
</script>
