<script setup lang="ts">
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import { Mail, Lock, User, Loader2, UserPlus, Github, ArrowRight } from 'lucide-vue-next'
import { useAuthStore } from "~/stores/auth";

const auth = useAuthStore()
const router = useRouter()

definePageMeta({
    middleware: 'guest'
})

// Validation Schema
const schema = yup.object({
    name: yup.string().required('Full name is required').min(2, 'Name is too short'),
    email: yup.string().required('Email is required').email('Must be a valid email'),
    password: yup.string().required('Password is required').min(8, 'Password must be at least 8 characters'),
    confirmPassword: yup.string()
        .required('Please confirm your password')
        .oneOf([yup.ref('password')], 'Passwords must match'),
})

const { handleSubmit, errors, defineField, isSubmitting } = useForm({
    validationSchema: schema,
})

const [name, nameAttrs] = defineField('name')
const [email, emailAttrs] = defineField('email')
const [password, passwordAttrs] = defineField('password')
const [confirmPassword, confirmPasswordAttrs] = defineField('confirmPassword')

const serverError = ref('')

const onSubmit = handleSubmit(async (values) => {
    serverError.value = ''
    try {
        await auth.register(values)
        router.push('/')
    } catch (error: any) {
        serverError.value = error.response?.data?.message || 'Registration failed. Please try again.'
    }
})

// Metadata
useHead({
    title: 'Register | Premium Nuxt Auth',
    meta: [
        { name: 'description', content: 'Create a new account on our premium Nuxt application.' }
    ]
})
</script>

<template>
    <div class="auth-page">
        <!-- Abstract Background Orbs -->
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
            <div class="bg-orb bg-orb-bottom !bg-indigo-500/10" />
            <div class="bg-orb bg-orb-top !bg-purple-500/10" />
        </div>

        <div class="auth-card">
            <!-- Top accent gradient -->
            <div class="auth-card-accent !from-purple-500 !via-indigo-500" />

            <div class="mb-8 text-center">
                <div class="auth-icon-wrapper !bg-purple-500/10 !border-purple-500/20">
                    <UserPlus class="w-8 h-8 text-purple-400 group-hover:text-purple-300" />
                </div>
                <h1 class="text-3xl font-bold text-white mb-2 tracking-tight">Create Account</h1>
                <p class="text-slate-400">Join our premium community today</p>
            </div>

            <form class="space-y-4" @submit="onSubmit">
                <!-- Name Field -->
                <div class="space-y-1.5">
                    <label for="name" class="auth-label text-xs">Full Name</label>
                    <div class="relative group">
                        <div class="auth-input-icon !group-focus-within:text-purple-400">
                            <User class="h-4 w-4" />
                        </div>
                        <input v-bind="nameAttrs" id="name" v-model="name" type="text" placeholder="John Doe"
                            class="auth-input !py-2.5 !pl-10 !text-sm" :class="{ 'auth-input-error': errors.name }">
                    </div>
                    <p v-if="errors.name" class="text-[10px] text-red-400 ml-1">{{ errors.name }}</p>
                </div>

                <!-- Email Field -->
                <div class="space-y-1.5">
                    <label for="email" class="auth-label text-xs">Email Address</label>
                    <div class="relative group">
                        <div class="auth-input-icon !group-focus-within:text-purple-400">
                            <Mail class="h-4 w-4" />
                        </div>
                        <input v-bind="emailAttrs" id="email" v-model="email" type="email"
                            placeholder="name@company.com" class="auth-input !py-2.5 !pl-10 !text-sm"
                            :class="{ 'auth-input-error': errors.email }">
                    </div>
                    <p v-if="errors.email" class="text-[10px] text-red-400 ml-1">{{ errors.email }}</p>
                </div>

                <!-- Password Field -->
                <div class="space-y-1.5">
                    <label for="password" class="auth-label text-xs">Password</label>
                    <div class="relative group">
                        <div class="auth-input-icon !group-focus-within:text-purple-400">
                            <Lock class="h-4 w-4" />
                        </div>
                        <input v-bind="passwordAttrs" id="password" v-model="password" type="password"
                            placeholder="••••••••" class="auth-input !py-2.5 !pl-10 !text-sm"
                            :class="{ 'auth-input-error': errors.password }">
                    </div>
                    <p v-if="errors.password" class="text-[10px] text-red-400 ml-1">{{ errors.password }}</p>
                </div>

                <!-- Confirm Password Field -->
                <div class="space-y-1.5">
                    <label for="confirmPassword" class="auth-label text-xs">Confirm Password</label>
                    <div class="relative group">
                        <div class="auth-input-icon !group-focus-within:text-purple-400">
                            <Lock class="h-4 w-4" />
                        </div>
                        <input v-bind="confirmPasswordAttrs" id="confirmPassword" v-model="confirmPassword"
                            type="password" placeholder="••••••••" class="auth-input !py-2.5 !pl-10 !text-sm"
                            :class="{ 'auth-input-error': errors.confirmPassword }">
                    </div>
                    <p v-if="errors.confirmPassword" class="text-[10px] text-red-400 ml-1">{{ errors.confirmPassword }}
                    </p>
                </div>

                <!-- Server Error Message -->
                <div v-if="serverError" class="auth-error-alert">
                    <div class="auth-error-dot" />
                    <p class="text-xs text-red-400">{{ serverError }}</p>
                </div>

                <!-- Submit Button -->
                <button type="submit" :disabled="isSubmitting"
                    class="auth-btn-primary !bg-purple-600 hover:!bg-purple-500 !shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:!shadow-[0_0_25px_rgba(147,51,234,0.5)] !py-3">
                    <span class="relative z-10 flex items-center gap-2">
                        <Loader2 v-if="isSubmitting" class="w-5 h-5 animate-spin" />
                        <template v-else>
                            Create Account
                            <ArrowRight class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </template>
                    </span>
                </button>
            </form>

            <!-- Social Login Separator -->
            <div class="relative my-6">
                <div class="absolute inset-0 flex items-center">
                    <div class="w-full border-t border-white/5" />
                </div>
                <div class="relative flex justify-center text-[10px] uppercase">
                    <span class="px-2 bg-[#1e293b] text-slate-500 rounded-lg">Or join with</span>
                </div>
            </div>

            <!-- Social Login Button -->
            <button class="auth-btn-social !py-2.5 !text-sm">
                <Github class="w-5 h-5" />
                Github
            </button>

            <!-- Login Link -->
            <p class="mt-6 text-center text-sm text-slate-400">
                Already have an account?
                <NuxtLink to="/login" class="font-semibold text-purple-400 hover:text-purple-300 transition-colors">
                    Sign in
                </NuxtLink>
            </p>
        </div>
    </div>
</template>
