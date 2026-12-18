<script setup>
    import AppIcon from './AppIcon.vue'

    defineProps({
        page: { type: Number, required: true },
        pages: { type: Number, required: true },
        first: { type: Number, required: true },
        last: { type: Number, required: true },
        total: { type: Number, required: true }
    })
    defineEmits(['change'])
</script>

<template>
    <nav
        class="pagination"
        aria-label="文章分页"
    >
        <p>显示第 {{ first }}–{{ last }} 篇，共 {{ total }} 篇</p>
        <div
            v-if="pages > 1"
            class="page-controls"
        >
            <button
                class="button button-secondary icon-button"
                type="button"
                aria-label="上一页"
                :disabled="page <= 1"
                @click="$emit('change', page - 1)"
            >
                <AppIcon
                    name="left"
                    :size="17"
                />
            </button>
            <span>第 {{ page }} / {{ pages }} 页</span>
            <button
                class="button button-secondary icon-button"
                type="button"
                aria-label="下一页"
                :disabled="page >= pages"
                @click="$emit('change', page + 1)"
            >
                <AppIcon
                    name="right"
                    :size="17"
                />
            </button>
        </div>
    </nav>
</template>
