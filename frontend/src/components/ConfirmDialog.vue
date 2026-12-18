<script setup>
    import { onBeforeUnmount, ref, watch } from 'vue'
    import AppIcon from './AppIcon.vue'

    const props = defineProps({
        open: Boolean,
        busy: Boolean,
        title: { type: String, required: true },
        description: { type: String, required: true },
        error: { type: String, default: '' }
    })
    const emit = defineEmits(['cancel', 'confirm'])
    const dialog = ref(null)

    watch(
        () => props.open,
        (open) => {
            if (open && !dialog.value.open) dialog.value.showModal()
            if (!open && dialog.value.open) dialog.value.close()
        },
        { flush: 'post' }
    )

    onBeforeUnmount(() => {
        if (dialog.value?.open) dialog.value.close()
    })

    function cancel() {
        if (!props.busy) emit('cancel')
    }
</script>

<template>
    <dialog
        ref="dialog"
        class="confirm-dialog"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-description"
        @cancel.prevent="cancel"
    >
        <span class="state-icon danger-icon"
            ><AppIcon
                name="trash"
                :size="22"
        /></span>
        <h2 id="confirm-title">{{ title }}</h2>
        <p id="confirm-description">{{ description }}</p>
        <p
            v-if="error"
            role="alert"
            class="feedback feedback-error"
        >
            {{ error }}
        </p>
        <div class="dialog-actions">
            <button
                class="button button-secondary"
                type="button"
                autofocus
                :disabled="busy"
                @click="cancel"
            >
                取消
            </button>
            <button
                class="button button-danger"
                type="button"
                :disabled="busy"
                @click="emit('confirm')"
            >
                {{ busy ? '正在删除…' : '确认删除' }}
            </button>
        </div>
    </dialog>
</template>
