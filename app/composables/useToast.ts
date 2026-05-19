export type ToastType = "success" | "warn" | "info" | "failure";

export interface Toast {
    id: string;
    type: ToastType;
    message: string;
    duration?: number;
}

const toasts = ref<Toast[]>([]);

export function useToast() {
    function add(type: ToastType, message: string, duration = 4000) {
        const id = Math.random().toString(36).slice(2);
        toasts.value.push({ id, type, message, duration });

        if (duration > 0) {
            setTimeout(() => remove(id), duration);
        }
    }

    function remove(id: string) {
        const idx = toasts.value.findIndex((t) => t.id === id);
        if (idx !== -1) toasts.value.splice(idx, 1);
    }

    return {
        toasts: readonly(toasts),
        success: (msg: string, duration?: number) => add("success", msg, duration),
        warn: (msg: string, duration?: number) => add("warn", msg, duration),
        info: (msg: string, duration?: number) => add("info", msg, duration),
        failure: (msg: string, duration?: number) => add("failure", msg, duration),
        remove,
    };
}
