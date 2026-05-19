<script setup lang="ts">
import { LogOut, Shield, Zap, Layout, Settings } from 'lucide-vue-next'
import { useAuthStore } from "~/stores/auth";

const auth = useAuthStore()
const toast = useToast();

// Protect this route
definePageMeta({
    // middleware: 'auth',
    layout: 'dashboard'
})

const logout = () => {
    auth.logout()
    toast.success("Logout")
}
</script>

<template>
    <div class="selection:bg-indigo-500/30">
        <!-- Main Content -->
        <div class="max-w-7xl mx-auto py-6">
            <div class="mb-12">
                <h1 class="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
                    Welcome back, <span class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">{{ auth.user?.name || 'User' }}</span>!
                </h1>
                <p class="text-slate-600 dark:text-slate-400 text-lg max-w-2xl leading-relaxed">
                    You've successfully authenticated with our premium Nuxt starter template.
                    Everything is set up with Pinia, Axios, and Tailwind CSS.
                </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div
                    class="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-6 hover:shadow-lg dark:hover:bg-white/[0.07] transition-all duration-300 group">
                    <div
                        class="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                        <Zap class="w-6 h-6" />
                    </div>
                    <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">Pinia Store</h3>
                    <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Persisted state management is enabled. Refresh the page and notice you're still logged in.</p>
                </div>
                <div
                    class="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-6 hover:shadow-lg dark:hover:bg-white/[0.07] transition-all duration-300 group">
                    <div
                        class="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 flex items-center justify-center mb-4 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                        <Layout class="w-6 h-6" />
                    </div>
                    <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">Tailwind UI</h3>
                    <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Beautiful glassmorphism and dark mode design implementation across all auth pages.</p>
                </div>

                <div
                    class="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-6 hover:shadow-lg dark:hover:bg-white/[0.07] transition-all duration-300 group">
                    <div
                        class="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 flex items-center justify-center mb-4 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                        <Settings class="w-6 h-6" />
                    </div>
                    <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">Axios Client</h3>
                    <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Global axios instance with automatic token
                        interceptors and error handling configured.</p>
                </div>
            </div>

            <div
                class="bg-white dark:bg-transparent bg-gradient-to-br dark:from-indigo-500/10 dark:to-purple-500/10 border border-slate-200 dark:border-white/10 rounded-3xl overflow-hidden relative shadow-xl dark:shadow-none">
                <div
                    class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 dark:opacity-20 pointer-events-none" />
                <div class="p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 relative z-10">
                    <div
                        class="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-indigo-100 dark:bg-white/10 flex items-center justify-center text-4xl md:text-5xl font-black text-indigo-600 dark:text-white border border-indigo-200 dark:border-white/20 shadow-xl dark:shadow-2xl">
                        {{ auth.user?.name?.charAt(0) || 'U' }}
                    </div>
                    <div class="text-center md:text-left">
                        <div
                            class="inline-flex items-center px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider mb-4 border border-indigo-200 dark:border-indigo-500/30">
                            Verified Profile
                        </div>
                        <h2 class="text-3xl font-bold text-slate-900 dark:text-white mb-2">{{ auth.user?.name || 'Test User' }}</h2>
                        <p class="text-slate-600 dark:text-slate-400 mb-6">{{ auth.user?.email || 'user@example.com' }}</p>
                        <div class="flex flex-wrap gap-3 justify-center md:justify-start">
                            <NuxtLink to="/profile" class="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl shadow-lg transition-all">Edit Profile</NuxtLink>
                            <button class="px-6 py-2.5 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-white font-semibold rounded-xl border border-slate-200 dark:border-white/10 transition-all">Account Settings</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>