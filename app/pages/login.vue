<script setup lang="ts">
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import { Mail, Lock, Loader2, LogIn, Github, ArrowRight } from 'lucide-vue-next'
import { useAuthStore } from "~/stores/auth";

const auth = useAuthStore()
const router = useRouter()

definePageMeta({
    middleware: 'guest'
})

// Validation Schema
const schema = yup.object({
    email: yup.string().required('Email is required').email('Must be a valid email'),
    password: yup.string().required('Password is required').min(8, 'Password must be at least 8 characters'),
})

const { handleSubmit, errors, defineField, isSubmitting } = useForm({
    validationSchema: schema,
})

const [email, emailAttrs] = defineField('email')
const [password, passwordAttrs] = defineField('password')

const serverError = ref('')

const onSubmit = handleSubmit(async (values) => {
    serverError.value = ''
    try {
        await auth.login(values)
        router.push('/')
    } catch (error: any) {
        serverError.value = error.response?.data?.message || 'Invalid credentials. Please try again.'
    }
})

// Metadata
useHead({
    title: 'Login | Premium Nuxt Auth',
    meta: [
        { name: 'description', content: 'Secure login page for our premium Nuxt application.' }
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
                    <LogIn class="w-8 h-8 text-indigo-400 group-hover:text-indigo-300" />
                </div>
                <h1 class="text-3xl font-bold text-white mb-2 tracking-tight">Welcome Back</h1>
                <p class="text-slate-400">Please enter your details to sign in</p>
            </div>

            <form class="space-y-5" @submit="onSubmit">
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

                <!-- Password Field -->
                <div class="space-y-2">
                    <div class="flex items-center justify-between ml-1">
                        <label for="password" class="auth-label">Password</label>
                        <NuxtLink to="/forgot-password"
                            class="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
                            Forgot password?</NuxtLink>
                    </div>
                    <div class="relative group">
                        <div class="auth-input-icon">
                            <Lock class="h-5 w-5" />
                        </div>
                        <input v-bind="passwordAttrs" id="password" v-model="password" type="password"
                            placeholder="••••••••" class="auth-input" :class="{ 'auth-input-error': errors.password }">
                    </div>
                    <Transition enter-active-class="transition duration-200 ease-out"
                        enter-from-class="transform -translate-y-2 opacity-0"
                        enter-to-class="transform translate-y-0 opacity-100"
                        leave-active-class="transition duration-150 ease-in"
                        leave-from-class="transform translate-y-0 opacity-100"
                        leave-to-class="transform -translate-y-2 opacity-0">
                        <p v-if="errors.password" class="text-xs text-red-400 mt-1 ml-1">{{ errors.password }}</p>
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
                            Sign in
                            <ArrowRight class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </template>
                    </span>
                </button>
            </form>

            <!-- Social Login Separator -->
            <div class="relative my-8">
                <div class="absolute inset-0 flex items-center">
                    <div class="w-full border-t border-white/5" />
                </div>
                <div class="relative flex justify-center text-xs uppercase">
                    <span class="px-2 bg-[#1e293b] text-slate-500 rounded-lg">Or continue with</span>
                </div>
            </div>

            <!-- Social Login Button -->
            <button class="auth-btn-social">
                <Github class="w-5 h-5" />
                Github
            </button>

            <!-- Register Link -->
            <p class="mt-8 text-center text-sm text-slate-400">
                Don't have an account?
                <NuxtLink to="/register" class="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
                    Create an account
                </NuxtLink>
            </p>
        </div>
    </div>
</template>

<style scoped>
/* Scoped styles removed as they are now global in main.css */
</style>
