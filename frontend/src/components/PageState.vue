<script setup>
    import AppIcon from './AppIcon.vue'

    defineProps({
        loading: Boolean,
        error: Boolean,
        title: { type: String, required: true },
        description: { type: String, default: '' },
        icon: { type: String, default: 'file' }
    })
</script>

<template>
    <section class="page-state">
        <span
            v-if="loading"
            class="spinner"
            aria-hidden="true"
        ></span>
        <span
            v-else
            class="state-icon"
            ><AppIcon
                :name="error ? 'alert' : icon"
                :size="24"
        /></span>
        <div :role="error ? 'alert' : 'status'">
            <h2>{{ title }}</h2>
            <p v-if="description">{{ description }}</p>
        </div>
        <div
            v-if="$slots.default"
            class="state-actions"
        >
            <slot />
        </div>
    </section>
</template>
