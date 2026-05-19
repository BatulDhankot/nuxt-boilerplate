<script setup lang="ts">
import type { NuxtError } from '#app'
import { Home, RotateCcw, SearchX } from 'lucide-vue-next'

const props = defineProps<{ error: NuxtError }>()

useHead({
    title: `${props.error.statusCode ?? props.error.status} — Page Not Found | Premium Nuxt Auth`,
    meta: [
        { name: 'description', content: 'The page you are looking for does not exist.' }
    ]
})

const statusCode = computed(() => props.error.statusCode ?? (props.error as any).status ?? 404)
const is404 = computed(() => statusCode.value === 404)

const router = useRouter()

function goHome () {
    clearError({ redirect: '/' })
}

function goBack () {
    clearError()
    router.back()
}
</script>

<template>
    <div class="error-page">
        <!-- Abstract Background Orbs -->
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
            <div class="bg-orb bg-orb-top" />
            <div class="bg-orb bg-orb-bottom" />
        </div>

        <div class="error-card">
            <!-- Top accent gradient -->
            <div class="auth-card-accent" />

            <div class="flex flex-col items-center text-center py-4 gap-6">
                <!-- Icon -->
                <div class="relative">
                    <div class="auth-icon-wrapper !bg-indigo-500/10 !border-indigo-500/20">
                        <SearchX class="w-8 h-8 text-indigo-400" />
                    </div>
                    <span class="absolute inset-0 rounded-2xl ring-2 ring-indigo-400/20 animate-ping" />
                </div>

                <!-- Status Code + message -->
                <div class="space-y-3">
                    <p class="text-7xl font-black tracking-tighter bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent select-none">
                        {{ statusCode }}
                    </p>
                    <h1 class="text-2xl font-bold text-white tracking-tight">
                        {{ is404 ? 'Page Not Found' : 'Something Went Wrong' }}
                    </h1>
                    <p class="text-slate-400 text-sm leading-relaxed max-w-xs mx-auto">
                        {{ is404
                            ? "The page you're looking for doesn't exist or has been moved."
                            : (error.message || 'An unexpected error occurred. Please try again later.')
                        }}
                    </p>
                </div>

                <!-- Info badge -->
                <div class="error-info-badge w-full">
                    <div class="flex items-center gap-2 text-indigo-400">
                        <span class="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                        <span class="text-sm font-medium">
                            Error {{ statusCode }}{{ error.statusMessage ? ` · ${error.statusMessage}` : '' }}
                        </span>
                    </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex flex-col gap-3 w-full pt-2">
                    <button class="auth-btn-primary group" @click="goHome">
                        <span class="relative z-10 flex items-center gap-2">
                            <Home class="w-4 h-4" />
                            Go to Home
                        </span>
                    </button>
                    <button class="auth-btn-ghost gap-2" @click="goBack">
                        <RotateCcw class="w-4 h-4" />
                        Go Back
                    </button>
                </div>
            </div>

            <!-- Footer -->
            <div class="mt-6 pt-6 text-center border-t border-white/5">
                <p class="text-xs text-slate-500">
                    Need help?
                    <NuxtLink
                        to="/login"
                        class="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                        Sign in
                    </NuxtLink>
                    or go back to the
                    <NuxtLink
                        to="/"
                        class="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                        home page
                    </NuxtLink>
                </p>
            </div>
        </div>
    </div>
</template>

<style scoped>
.error-page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
    position: relative;
    background-color: #0f172a;
    background-image:
        radial-gradient(ellipse 60% 50% at 0% 0%, rgba(99, 102, 241, 0.12) 0%, transparent 70%),
        radial-gradient(ellipse 60% 50% at 100% 100%, rgba(168, 85, 247, 0.12) 0%, transparent 70%);
}

.error-card {
    width: 100%;
    max-width: 420px;
    padding: 2rem;
    border-radius: 1.25rem;
    border: 1px solid rgba(255, 255, 255, 0.09);
    background: rgba(255, 255, 255, 0.04);
    box-shadow:
        0 0 0 1px rgba(255, 255, 255, 0.06) inset,
        0 32px 64px -16px rgba(0, 0, 0, 0.6),
        0 0 60px -10px rgba(99, 102, 241, 0.08);
    position: relative;
    overflow: hidden;
}

.error-info-badge {
    padding: 0.625rem 1rem;
    border-radius: 0.625rem;
    border: 1px solid rgba(99, 102, 241, 0.18);
    background: rgba(99, 102, 241, 0.08);
}

/* Ghost button dark override */
.error-card :deep(.auth-btn-ghost) {
    background: rgba(255, 255, 255, 0.05);
    border-color: rgba(255, 255, 255, 0.09);
    color: #f1f5f9;
}
.error-card :deep(.auth-btn-ghost):hover {
    background: rgba(255, 255, 255, 0.10);
}
</style>
