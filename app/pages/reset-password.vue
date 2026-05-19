<script setup lang="ts">
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import { Lock, Loader2, KeyRound, CheckCircle2, ArrowRight } from 'lucide-vue-next'
import { useAuthStore } from "~/stores/auth";

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

definePageMeta({
    middleware: 'guest'
})

const token = route.query.token as string

// Redirect if no token is present
onMounted(() => {
    if (!token) {
        router.push('/login')
    }
})

// Validation Schema
const schema = yup.object({
    password: yup.string().required('Password is required').min(8, 'Password must be at least 8 characters'),
    confirmPassword: yup.string()
        .required('Please confirm your password')
        .oneOf([yup.ref('password')], 'Passwords must match'),
})

const { handleSubmit, errors, defineField, isSubmitting } = useForm({
    validationSchema: schema,
})

const [password, passwordAttrs] = defineField('password')
const [confirmPassword, confirmPasswordAttrs] = defineField('confirmPassword')

const serverError = ref('')
const isSuccess = ref(false)

const onSubmit = handleSubmit(async (values) => {
    serverError.value = ''
    try {
        await auth.resetPassword({
            token,
            password: values.password
        })
        isSuccess.value = true
        // Redirect to login after a short delay
        setTimeout(() => {
            router.push('/login')
        }, 3000)
    } catch (error: any) {
        serverError.value = error.response?.data?.message || 'Failed to reset password. The link may have expired.'
    }
})

// Metadata
useHead({
    title: 'Reset Password | Premium Nuxt Auth',
    meta: [
        { name: 'description', content: 'Set a new password for your account.' }
    ]
})
</script>

<template>
    <div class="auth-page">
        <!-- Abstract Background Orbs -->
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
            <div class="bg-orb bg-orb-top" />
            <div class="bg-orb bg-orb-bottom" />
        </div>

        <div class="auth-card">
            <!-- Top accent gradient -->
            <div class="auth-card-accent" />

            <div class="mb-10 text-center">
                <div class="auth-icon-wrapper">
                    <KeyRound class="w-8 h-8 text-indigo-400 group-hover:text-indigo-300" />
                </div>
                <h1 class="text-3xl font-bold text-white mb-2 tracking-tight">Set New Password</h1>
                <p class="text-slate-400">Choose a strong password to secure your account.</p>
            </div>

            <div v-if="isSuccess" class="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div
                    class="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6 flex flex-col items-center text-center gap-4">
                    <div class="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center">
                        <CheckCircle2 class="w-8 h-8 text-emerald-400" />
                    </div>
                    <div>
                        <h3 class="text-lg font-semibold text-white mb-1">Password Reset Successfully</h3>
                        <p class="text-sm text-emerald-400/80">Your password has been updated. Redirecting you to
                            login...</p>
                    </div>
                </div>
                <NuxtLink to="/login" class="auth-btn-primary">
                    Login Now
                    <ArrowRight class="w-4 h-4" />
                </NuxtLink>
            </div>

            <form v-else class="space-y-5" @submit="onSubmit">
                <!-- Password Field -->
                <div class="space-y-2">
                    <label for="password" class="auth-label">New Password</label>
                    <div class="relative group">
                        <div class="auth-input-icon">
                            <Lock class="h-5 w-5" />
                        </div>
                        <input v-bind="passwordAttrs" id="password" v-model="password" type="password"
                            placeholder="••••••••" class="auth-input" :class="{ 'auth-input-error': errors.password }">
                    </div>
                    <p v-if="errors.password" class="text-xs text-red-400 mt-1 ml-1">{{ errors.password }}</p>
                </div>

                <!-- Confirm Password Field -->
                <div class="space-y-2">
                    <label for="confirmPassword" class="auth-label">Confirm Password</label>
                    <div class="relative group">
                        <div class="auth-input-icon">
                            <Lock class="h-5 w-5" />
                        </div>
                        <input v-bind="confirmPasswordAttrs" id="confirmPassword" v-model="confirmPassword"
                            type="password" placeholder="••••••••" class="auth-input"
                            :class="{ 'auth-input-error': errors.confirmPassword }">
                    </div>
                    <p v-if="errors.confirmPassword" class="text-xs text-red-400 mt-1 ml-1">{{ errors.confirmPassword }}
                    </p>
                </div>

                <!-- Server Error Message -->
                <div v-if="serverError" class="auth-error-alert">
                    <div class="auth-error-dot" />
                    <p class="text-xs text-red-400">{{ serverError }}</p>
                </div>

                <!-- Submit Button -->
                <button type="submit" :disabled="isSubmitting" class="auth-btn-primary">
                    <span class="relative z-10 flex items-center gap-2">
                        <Loader2 v-if="isSubmitting" class="w-5 h-5 animate-spin" />
                        <template v-else>
                            Reset Password
                        </template>
                    </span>
                </button>
            </form>
        </div>
    </div>
</template>

<style scoped>
/* Scoped styles removed as they are now global in main.css */
</style>
