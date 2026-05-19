<script setup lang="ts">
import { CheckCircle, AlertTriangle, Info, XCircle, X } from 'lucide-vue-next';
import { useToast } from '~/composables/useToast';

const { toasts, remove } = useToast();

const config = {
    success: {
        icon: CheckCircle,
        bg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
        border: 'border-emerald-500/30',
        icon_color: 'text-emerald-500',
        title_color: 'text-emerald-700 dark:text-emerald-400',
        bar: 'bg-emerald-500',
        label: 'Success',
    },
    warn: {
        icon: AlertTriangle,
        bg: 'bg-amber-500/10 dark:bg-amber-500/15',
        border: 'border-amber-500/30',
        icon_color: 'text-amber-500',
        title_color: 'text-amber-700 dark:text-amber-400',
        bar: 'bg-amber-500',
        label: 'Warning',
    },
    info: {
        icon: Info,
        bg: 'bg-sky-500/10 dark:bg-sky-500/15',
        border: 'border-sky-500/30',
        icon_color: 'text-sky-500',
        title_color: 'text-sky-700 dark:text-sky-400',
        bar: 'bg-sky-500',
        label: 'Info',
    },
    failure: {
        icon: XCircle,
        bg: 'bg-red-500/10 dark:bg-red-500/15',
        border: 'border-red-500/30',
        icon_color: 'text-red-500',
        title_color: 'text-red-700 dark:text-red-400',
        bar: 'bg-red-500',
        label: 'Error',
    },
};
</script>

<template>
    <Teleport to="body">
        <div class="fixed top-5 right-5 z-[9999] flex flex-col gap-3 w-full max-w-sm pointer-events-none"
            aria-live="polite" aria-label="Notifications">
            <TransitionGroup name="toast" tag="div" class="flex flex-col gap-3">
                <div v-for="toast in toasts" :key="toast.id" :class="[
                    'pointer-events-auto relative flex items-start gap-3 rounded-xl border px-4 py-3.5',
                    'backdrop-blur-md shadow-xl overflow-hidden',
                    config[toast.type].bg,
                    config[toast.type].border,
                ]" role="alert">
                    <!-- Left accent bar -->
                    <span :class="['absolute left-0 top-0 bottom-0 w-1 rounded-l-xl', config[toast.type].bar]" />

                    <!-- Icon -->
                    <component :is="config[toast.type].icon"
                        :class="['mt-0.5 shrink-0 w-5 h-5', config[toast.type].icon_color]" />

                    <!-- Text -->
                    <div class="flex-1 min-w-0">
                        <p :class="['text-sm font-semibold leading-tight', config[toast.type].title_color]">
                            {{ config[toast.type].label }}
                        </p>
                        <p class="text-sm text-slate-600 dark:text-slate-300 mt-0.5 break-words">
                            {{ toast.message }}
                        </p>
                    </div>

                    <!-- Close button -->
                    <button
                        class="shrink-0 mt-0.5 p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-150"
                        aria-label="Dismiss notification" @click="remove(toast.id)">
                        <X class="w-4 h-4" />
                    </button>
                </div>
            </TransitionGroup>
        </div>
    </Teleport>
</template>

<style scoped>
/* Enter */
.toast-enter-active {
    transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* Leave */
.toast-leave-active {
    transition: all 0.25s ease-in;
    position: absolute;
    width: 100%;
}

/* Move (when list re-orders) */
.toast-move {
    transition: transform 0.3s ease;
}

.toast-enter-from {
    opacity: 0;
    transform: translateX(110%) scale(0.92);
}

.toast-enter-to {
    opacity: 1;
    transform: translateX(0) scale(1);
}

.toast-leave-from {
    opacity: 1;
    transform: translateX(0) scale(1);
}

.toast-leave-to {
    opacity: 0;
    transform: translateX(110%) scale(0.92);
}
</style>
