<script setup lang="ts">
import { MailCheck, MailX, Loader2, Home, RefreshCw } from 'lucide-vue-next'
import { useAuthStore } from '~/stores/auth'

definePageMeta({
    middleware: 'guest'
})

useHead({
    title: 'Verify Email | Premium Nuxt Auth',
    meta: [
        { name: 'description', content: 'Email verification page for your account activation.' }
    ]
})

type Status = 'loading' | 'success' | 'error'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const status = ref<Status>('loading')
const message = ref('')

async function verifyEmail () {
    const token = route.query.token as string | undefined

    if (!token) {
        status.value = 'error'
        message.value = 'Verification token is missing or invalid. Please use the link from your email.'
        return
    }

    try {
        await auth.verifyEmail(token)
        status.value = 'success'
        message.value = 'Your email has been verified successfully! You can now sign in to your account.'
    } catch (err: any) {
        status.value = 'error'
        message.value =
            err?.response?.data?.message ||
            'The verification link is invalid or has expired. Please request a new one.'
    }
}

function goHome () {
    router.push('/')
}

function goToLogin () {
    router.push('/login')
}

onMounted(() => {
    verifyEmail()
})
</script>

<template>
    <div class="auth-page verify-page">
        <!-- Abstract Background Orbs -->
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
            <div class="bg-orb bg-orb-top" />
            <div class="bg-orb bg-orb-bottom" />
        </div>

        <div class="auth-card verify-card">
            <!-- Top accent gradient -->
            <div class="auth-card-accent" />

            <!-- Loading State -->
            <Transition
                enter-active-class="transition duration-300 ease-out"
                enter-from-class="opacity-0 scale-95"
                enter-to-class="opacity-100 scale-100"
                mode="out-in"
            >
                <div v-if="status === 'loading'" key="loading" class="flex flex-col items-center justify-center py-10 gap-6">
                    <div class="auth-icon-wrapper animate-pulse">
                        <Loader2 class="w-8 h-8 text-indigo-400 animate-spin" />
                    </div>
                    <div class="text-center space-y-2">
                        <h1 class="text-2xl font-bold text-white tracking-tight">Verifying your email…</h1>
                        <p class="text-slate-400 text-sm">Please wait while we confirm your address.</p>
                    </div>
                    <!-- Animated progress dots -->
                    <div class="flex gap-2 mt-2">
                        <span class="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:-0.3s]" />
                        <span class="w-2 h-2 rounded-full bg-purple-500 animate-bounce [animation-delay:-0.15s]" />
                        <span class="w-2 h-2 rounded-full bg-pink-500 animate-bounce" />
                    </div>
                </div>

                <!-- Success State -->
                <div v-else-if="status === 'success'" key="success" class="flex flex-col items-center text-center py-4 gap-6">
                    <div class="relative">
                        <div class="auth-icon-wrapper !bg-emerald-500/10 !border-emerald-500/20">
                            <MailCheck class="w-8 h-8 text-emerald-400" />
                        </div>
                        <!-- Radiate ring -->
                        <span class="absolute inset-0 rounded-2xl ring-2 ring-emerald-400/30 animate-ping" />
                    </div>

                    <div class="space-y-2">
                        <h1 class="text-3xl font-bold text-white tracking-tight">Email Verified!</h1>
                        <p class="text-slate-400 text-sm leading-relaxed max-w-xs mx-auto">{{ message }}</p>
                    </div>

                    <!-- Success badge -->
                    <div class="auth-success-alert w-full">
                        <div class="flex items-center gap-2 text-emerald-400">
                            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-slow" />
                            <span class="text-sm font-medium">Verification complete</span>
                        </div>
                    </div>

                    <!-- Action Buttons -->
                    <div class="flex flex-col gap-3 w-full pt-2">
                        <button class="auth-btn-primary group" @click="goToLogin">
                            <span class="relative z-10 flex items-center gap-2">
                                Sign In to Your Account
                            </span>
                        </button>
                        <button class="auth-btn-ghost gap-2" @click="goHome">
                            <Home class="w-4 h-4" />
                            Go to Home
                        </button>
                    </div>
                </div>

                <!-- Error State -->
                <div v-else key="error" class="flex flex-col items-center text-center py-4 gap-6">
                    <div class="relative">
                        <div class="auth-icon-wrapper !bg-red-500/10 !border-red-500/20">
                            <MailX class="w-8 h-8 text-red-400" />
                        </div>
                    </div>

                    <div class="space-y-2">
                        <h1 class="text-3xl font-bold text-white tracking-tight">Verification Failed</h1>
                        <p class="text-slate-400 text-sm leading-relaxed max-w-xs mx-auto">{{ message }}</p>
                    </div>

                    <!-- Error Alert -->
                    <div class="auth-error-alert w-full">
                        <div class="auth-error-dot" />
                        <p class="text-xs text-red-400">Link may be expired or already used.</p>
                    </div>

                    <!-- Action Buttons -->
                    <div class="flex flex-col gap-3 w-full pt-2">
                        <button class="auth-btn-primary group" @click="verifyEmail">
                            <span class="relative z-10 flex items-center gap-2">
                                <RefreshCw class="w-4 h-4" />
                                Try Again
                            </span>
                        </button>
                        <button class="auth-btn-ghost gap-2" @click="goHome">
                            <Home class="w-4 h-4" />
                            Go to Home
                        </button>
                    </div>
                </div>
            </Transition>

            <!-- Footer divider -->
            <div class="mt-6 pt-6 text-center">
                <p class="text-xs text-slate-500">
                    Didn't receive an email?
                    <NuxtLink
                        to="/register"
                        class="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                        Re-register
                    </NuxtLink>
                    or
                    <NuxtLink
                        to="/login"
                        class="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                        sign in
                    </NuxtLink>
                </p>
            </div>
        </div>
    </div>
</template>

<style scoped>
/* Force dark theme on this page regardless of system/html class */
.verify-page {
    background-color: #0f172a;
    background-image:
        radial-gradient(ellipse 60% 50% at 0% 0%, rgba(99, 102, 241, 0.12) 0%, transparent 70%),
        radial-gradient(ellipse 60% 50% at 100% 100%, rgba(168, 85, 247, 0.12) 0%, transparent 70%);
}

.verify-card {
    background: rgba(255, 255, 255, 0.04);
    border-color: rgba(255, 255, 255, 0.09);
    box-shadow:
        0 0 0 1px rgba(255, 255, 255, 0.06) inset,
        0 32px 64px -16px rgba(0, 0, 0, 0.6),
        0 0 60px -10px rgba(99, 102, 241, 0.08);
}

/* Ghost button dark override */
.verify-card :deep(.auth-btn-ghost) {
    background: rgba(255, 255, 255, 0.05);
    border-color: rgba(255, 255, 255, 0.09);
    color: #f1f5f9;
}
.verify-card :deep(.auth-btn-ghost):hover {
    background: rgba(255, 255, 255, 0.10);
}

/* Success alert dark override */
.verify-card :deep(.auth-success-alert) {
    background: rgba(16, 185, 129, 0.08);
    border-color: rgba(16, 185, 129, 0.18);
}

/* Error alert dark override */
.verify-card :deep(.auth-error-alert) {
    background: rgba(239, 68, 68, 0.08);
    border-color: rgba(239, 68, 68, 0.18);
}
</style>
