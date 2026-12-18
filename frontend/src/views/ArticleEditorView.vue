<script setup>
    import { computed, onScopeDispose, ref, watch } from 'vue'
    import { onBeforeRouteLeave, onBeforeRouteUpdate, useRoute, useRouter } from 'vue-router'
    import { createArticle, getArticle, updateArticle } from '@/api/knowledge'
    import AppIcon from '@/components/AppIcon.vue'
    import ArticleForm from '@/components/ArticleForm.vue'
    import PageState from '@/components/PageState.vue'
    import { showFlash } from '@/composables/flash'
    import { session } from '@/composables/session'
    import { useLoad } from '@/composables/useLoad'
    import { CONTENT_LIMIT, TITLE_LIMIT, preserveListQuery } from '@/utils/articles'
    import { getErrorMessage, textLength } from '@/utils/display'

    const route = useRoute()
    const router = useRouter()
    const id = route.params.id
    const editing = !!id
    const title = ref('')
    const content = ref('')
    const saved = ref({ title: '', content: '' })
    const saving = ref(false)
    const saveError = ref('')
    let active = true

    const query = computed(() => preserveListQuery(route.query))
    const listLocation = computed(() => ({ name: 'articles', query: query.value }))
    const cancelTo = computed(() =>
        editing ? { name: 'article-detail', params: { id }, query: query.value } : listLocation.value
    )
    const dirty = computed(() => title.value !== saved.value.title || content.value !== saved.value.content)
    const { data, loading, status, error, reload } = useLoad(
        () => id,
        (id) => (id ? getArticle(id) : null)
    )

    watch(data, (article) => {
        if (article) {
            title.value = article.title
            content.value = article.content
            saved.value = { title: article.title, content: article.content }
        }
    })

    function confirmLeave() {
        if (!session.user) return true
        if (saving.value) return false
        return !dirty.value || window.confirm('文章有未保存的修改，确定离开吗？')
    }

    function beforeUnload(event) {
        event.preventDefault()
        event.returnValue = ''
    }

    watch(dirty, (value) => {
        if (value) window.addEventListener('beforeunload', beforeUnload)
        else window.removeEventListener('beforeunload', beforeUnload)
    })
    onBeforeRouteLeave(confirmLeave)
    onBeforeRouteUpdate((to, from) => to.path === from.path || confirmLeave())
    onScopeDispose(() => {
        active = false
        window.removeEventListener('beforeunload', beforeUnload)
    })

    async function save() {
        if (saving.value) return
        const payload = { title: title.value.trim(), content: content.value }
        if (!payload.title || !payload.content.trim()) {
            saveError.value = '标题和正文不能为空。'
            return
        }
        if (textLength(payload.title) > TITLE_LIMIT || textLength(payload.content) > CONTENT_LIMIT) {
            saveError.value = `标题最多 ${TITLE_LIMIT} 个字符，正文最多 ${CONTENT_LIMIT} 个字符。`
            return
        }

        saving.value = true
        saveError.value = ''
        let article
        try {
            article = editing ? await updateArticle(id, payload) : await createArticle(payload)
        } catch (failure) {
            saveError.value = getErrorMessage(failure)
        } finally {
            saving.value = false
        }
        if (!article || !active || !session.user) return

        saved.value = { title: title.value, content: content.value }
        showFlash(editing ? '修改已保存' : '文章已创建')
        await router.replace({ name: 'article-detail', params: { id: article.id }, query: query.value })
    }
</script>

<template>
    <div class="content-wrap reading-wrap">
        <div class="page-actions">
            <RouterLink
                :to="editing && !error ? cancelTo : listLocation"
                class="back-link"
                ><AppIcon
                    name="back"
                    :size="17"
                />{{ editing && !error ? '返回文章' : '返回文章列表' }}</RouterLink
            >
        </div>
        <header class="standard-heading">
            <p class="eyebrow">写作空间</p>
            <h1>{{ editing ? '编辑文章' : '新建文章' }}</h1>
            <p>{{ editing ? '更新标题和正文，保存后即可在详情页查看。' : '写下想保留的知识、经验或灵感。' }}</p>
        </header>
        <PageState
            v-if="editing && loading"
            loading
            title="正在加载文章…"
        />
        <PageState
            v-else-if="error"
            error
            :title="status === 404 ? '文章不存在' : '加载文章失败'"
            :description="status === 404 ? '无法编辑这篇文章。' : error"
        >
            <RouterLink
                v-if="status === 404"
                :to="listLocation"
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
        <ArticleForm
            v-else
            v-model:title="title"
            v-model:content="content"
            :saving="saving"
            :editing="editing"
            :dirty="dirty"
            :error="saveError"
            :cancel-to="cancelTo"
            @save="save"
        />
    </div>
</template>
