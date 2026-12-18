<script setup>
    import AppIcon from './AppIcon.vue'
    import { formatDate } from '@/utils/display'

    defineProps({
        article: { type: Object, required: true },
        listQuery: { type: Object, required: true }
    })
</script>

<template>
    <RouterLink
        class="article-card"
        :to="{ name: 'article-detail', params: { id: article.id }, query: listQuery }"
    >
        <div class="card-top">
            <span class="card-icon"
                ><AppIcon
                    name="file"
                    :size="19"
            /></span>
            <AppIcon
                class="card-arrow"
                name="arrow"
                :size="18"
            />
        </div>
        <h2>{{ article.title }}</h2>
        <p>{{ article.content }}</p>
        <div class="card-meta">
            <AppIcon
                name="calendar"
                :size="15"
            />
            <time :datetime="article.created_at">{{ formatDate(article.created_at) }}</time>
        </div>
    </RouterLink>
</template>
