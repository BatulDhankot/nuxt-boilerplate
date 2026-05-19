<script setup lang="ts">
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import { Mail, Loader2, KeyRound, ArrowLeft, CheckCircle2 } from 'lucide-vue-next'
import { useAuthStore } from "~/stores/auth";

const auth = useAuthStore()

definePageMeta({
    middleware: 'guest'
})

// Validation Schema
const schema = yup.object({
    email: yup.string().required('Email is required').email('Must be a valid email'),
})

const { handleSubmit, errors, defineField, isSubmitting } = useForm({
    validationSchema: schema,
})

const [email, emailAttrs] = defineField('email')

const serverError = ref('')
const successMessage = ref('')

const onSubmit = handleSubmit(async (values) => {
    serverError.value = ''
    successMessage.value = ''
    try {
        await auth.forgotPassword(values.email)
        successMessage.value = 'If an account exists with this email, you will receive a password reset link shortly.'
    } catch (error: any) {
        serverError.value = error.response?.data?.message || 'Something went wrong. Please try again later.'
    }
})

// Metadata
useHead({
    title: 'Forgot Password | Premium Nuxt Auth',
    meta: [
        { name: 'description', content: 'Reset your password securely.' }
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
                <h1 class="text-3xl font-bold text-white mb-2 tracking-tight">Forgot Password?</h1>
                <p class="text-slate-400">Enter your email and we'll send you a link to reset your password.</p>
            </div>

            <div v-if="successMessage" class="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div class="auth-success-alert">
                    <div class="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                        <CheckCircle2 class="w-6 h-6 text-emerald-400" />
                    </div>
                    <p class="text-sm text-emerald-400 font-medium leading-relaxed">{{ successMessage }}</p>
                </div>
                <NuxtLink to="/login" class="auth-btn-ghost">
                    <ArrowLeft class="w-4 h-4" />
                    Back to Login
                </NuxtLink>
            </div>

            <form v-else class="space-y-5" @submit="onSubmit">
                <!-- Email Field -->
                <div class="space-y-2">
                    <label for="email" class="auth-label">Email Address</label>
                    <div class="relative group">
                        <div class="auth-input-icon">
                            <Mail class="h-5 w-5" />
                        </div>
                        <input v-bind="emailAttrs" id="email" v-model="email" type="email"
                            placeholder="name@company.com" class="auth-input"
                            :class="{ 'auth-input-error': errors.email }">
                    </div>
                    <Transition enter-active-class="transition duration-200 ease-out"
                        enter-from-class="transform -translate-y-2 opacity-0"
                        enter-to-class="transform translate-y-0 opacity-100"
                        leave-active-class="transition duration-150 ease-in"
                        leave-from-class="transform translate-y-0 opacity-100"
                        leave-to-class="transform -translate-y-2 opacity-0">
                        <p v-if="errors.email" class="text-xs text-red-400 mt-1 ml-1">{{ errors.email }}</p>
                    </Transition>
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
                            Send Reset Link
                        </template>
                    </span>
                </button>

                <!-- Back to Login -->
                <NuxtLink to="/login"
                    class="flex items-center justify-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mt-4">
                    <ArrowLeft class="w-4 h-4" />
                    Back to Login
                </NuxtLink>
            </form>
        </div>
    </div>
</template>

<style scoped>
/* Scoped styles removed as they are now global in main.css */
</style>
