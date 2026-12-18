<script setup>
    import { computed, onScopeDispose, ref } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import { deleteArticle, getArticle } from '@/api/knowledge'
    import AppIcon from '@/components/AppIcon.vue'
    import ConfirmDialog from '@/components/ConfirmDialog.vue'
    import PageState from '@/components/PageState.vue'
    import { useLoad } from '@/composables/useLoad'
    import { showFlash } from '@/composables/flash'
    import { preserveListQuery } from '@/utils/articles'
    import { formatDate, getErrorMessage, textLength } from '@/utils/display'

    const route = useRoute()
    const router = useRouter()
    const id = route.params.id
    const query = computed(() => preserveListQuery(route.query))
    const backToList = computed(() => ({ name: 'articles', query: query.value }))
    const { data: article, loading, status, error, reload } = useLoad(() => id, getArticle)
    const confirmOpen = ref(false)
    const deleting = ref(false)
    const deleteError = ref('')
    let active = true
    onScopeDispose(() => {
        active = false
    })

    function openDelete() {
        deleteError.value = ''
        confirmOpen.value = true
    }

    async function remove() {
        if (deleting.value) return
        deleting.value = true
        deleteError.value = ''
        try {
            await deleteArticle(id)
            if (!active) return
            confirmOpen.value = false
            showFlash('文章已删除')
            await router.replace(backToList.value)
        } catch (failure) {
            deleteError.value = getErrorMessage(failure)
        } finally {
            deleting.value = false
        }
    }
</script>

<template>
    <div class="content-wrap reading-wrap">
        <div class="page-actions">
            <RouterLink
                :to="backToList"
                class="back-link"
                ><AppIcon
                    name="back"
                    :size="17"
                />返回文章列表</RouterLink
            >
            <div
                v-if="article"
                class="action-group"
            >
                <RouterLink
                    :to="{ name: 'article-edit', params: { id }, query }"
                    class="button button-secondary"
                    ><AppIcon
                        name="edit"
                        :size="16"
                    />编辑</RouterLink
                >
                <button
                    class="button button-danger-quiet"
                    type="button"
                    @click="openDelete"
                >
                    <AppIcon
                        name="trash"
                        :size="16"
                    />删除
                </button>
            </div>
        </div>
        <PageState
            v-if="loading"
            loading
            title="正在加载文章…"
        />
        <PageState
            v-else-if="error"
            error
            :title="status === 404 ? '文章不存在' : '加载文章失败'"
            :description="status === 404 ? '文章可能已被删除，或不属于当前账号。' : error"
        >
            <RouterLink
                v-if="status === 404"
                :to="backToList"
                class="button button-secondary"
                >返回列表</RouterLink
            >
            <button
                v-else
                class="button button-secondary"
                type="button"
                @click="reload"
            >
                重新加载
            </button>
        </PageState>
        <article
            v-else-if="article"
            class="reading-paper"
        >
            <header>
                <p class="eyebrow">
                    <AppIcon
                        name="file"
                        :size="17"
                    />文章
                </p>
                <h1>{{ article.title }}</h1>
                <div class="reading-meta">
                    <span
                        ><AppIcon
                            name="calendar"
                            :size="16"
                        />创建于 <time :datetime="article.created_at">{{ formatDate(article.created_at) }}</time></span
                    >
                    <span>{{ textLength(article.content) }} 字符</span>
                </div>
            </header>
            <div class="article-text">{{ article.content }}</div>
        </article>
        <ConfirmDialog
            :open="confirmOpen"
            :busy="deleting"
            :error="deleteError"
            title="删除这篇文章？"
            :description="`「${article?.title ?? ''}」删除后无法恢复。`"
            @cancel="confirmOpen = false"
            @confirm="remove"
        />
    </div>
</template>
