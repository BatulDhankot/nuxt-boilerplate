<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useAuthStore } from '~/stores/auth';
import { useAppStore } from '~/stores/app';
import { useToast } from '~/composables/useToast';

const toast = useToast();

definePageMeta({
  // middleware: 'auth',
  layout: 'dashboard'
});

useHead({
  title: 'Profile Settings | NuxtAuth',
  meta: [
    { name: 'description', content: 'Manage your profile and account settings securely.' }
  ]
});

const authStore = useAuthStore();
const appStore = useAppStore();

const isSaving = ref(false);

const form = ref({
  name: '',
  email: ''
});

onMounted(() => {
  if (authStore.user) {
    form.value.name = authStore.user.name || '';
    form.value.email = authStore.user.email || '';
  }
});

const saveProfile = async () => {
  isSaving.value = true;

  // Simulate API call to save profile
  await new Promise(resolve => setTimeout(resolve, 800));

  if (authStore.user) {
    authStore.setUser({
      ...authStore.user,
      name: form.value.name,
      email: form.value.email
    });
  }

  isSaving.value = false;
  toast.success('Profile saved successfully!');
};
</script>

<template>
  <div class="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8 selection:bg-indigo-500/30">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-slate-900 dark:text-white">Profile Settings</h1>
      <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">Manage your account settings and preferences.</p>
    </div>

    <form @submit.prevent="saveProfile" class="space-y-6">

      <!-- Profile Picture Section -->
      <div class="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-sm">
        <h2 class="text-xl font-semibold text-slate-900 dark:text-white mb-6">Personal Information</h2>

        <div class="flex items-center gap-6 mb-8">
          <div
            class="w-24 h-24 rounded-full bg-indigo-100 dark:bg-indigo-500/20 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-center text-4xl font-bold text-indigo-600 dark:text-indigo-400">
            {{ form.name.charAt(0) || 'U' }}
          </div>
          <div>
            <button type="button"
              class="px-4 py-2 bg-white dark:bg-white/10 border border-slate-200 dark:border-white/20 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/20 transition-colors">
              Change Avatar
            </button>
            <p class="mt-2 text-xs text-slate-500 dark:text-slate-400">JPG, GIF or PNG. 1MB max.</p>
          </div>
        </div>

        <!-- Form Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="col-span-1 md:col-span-2">
            <label for="name" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full
              Name</label>
            <input id="name" v-model="form.name" type="text"
              class="w-full px-4 py-2.5 bg-slate-50 dark:bg-[#0f172a] border border-slate-300 dark:border-white/10 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              placeholder="Your full name" />
          </div>

          <div class="col-span-1 md:col-span-2">
            <label for="email" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email
              Address</label>
            <input id="email" v-model="form.email" type="email"
              class="w-full px-4 py-2.5 bg-slate-50 dark:bg-[#0f172a] border border-slate-300 dark:border-white/10 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              placeholder="you@example.com" />
          </div>

          <div>
            <label for="role" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Role</label>
            <input id="role" type="text" readonly value="Verified User"
              class="w-full px-4 py-2.5 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-xl text-slate-500 dark:text-slate-400 cursor-not-allowed" />
          </div>
        </div>
      </div>

      <!-- Theme Preferences (Using appStore here for demo) -->
      <div
        class="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-sm flex items-center justify-between">
        <div>
          <h2 class="text-lg font-semibold text-slate-900 dark:text-white">Appearance</h2>
          <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">Customize how the application looks on your device.
          </p>
        </div>
        <div class="flex bg-slate-100 dark:bg-[#0f172a] rounded-lg p-1 border border-slate-200 dark:border-white/10">
          <button type="button" @click="() => { appStore.setTheme('light'); toast.info('Switched to Light mode'); }"
            class="px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
            :class="appStore.theme === 'light' ? 'bg-white dark:bg-white/10 text-slate-900 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'">
            Light
          </button>
          <button type="button" @click="() => { appStore.setTheme('dark'); toast.info('Switched to Dark mode'); }"
            class="px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
            :class="appStore.theme === 'dark' ? 'bg-white dark:bg-white/10 text-slate-900 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'">
            Dark
          </button>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col-reverse sm:flex-row justify-end items-center gap-3">
        <button type="button"
          class="w-full sm:w-auto px-6 py-2.5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-slate-700 dark:text-white font-medium hover:bg-slate-50 dark:hover:bg-white/10 transition-colors">
          Cancel
        </button>
        <button type="submit" :disabled="isSaving"
          class="w-full sm:w-auto px-8 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl disabled:opacity-50 transition-colors flex justify-center items-center gap-2 shadow-lg shadow-indigo-500/20">
          <span v-if="isSaving"
            class="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"></span>
          Save Changes
        </button>
      </div>
    </form>
  </div>
</template>