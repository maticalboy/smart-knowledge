<script setup>
    import { computed, ref, watch } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import { getArticles } from '@/api/knowledge'
    import AppIcon from '@/components/AppIcon.vue'
    import ArticleCard from '@/components/ArticleCard.vue'
    import PageState from '@/components/PageState.vue'
    import PaginationBar from '@/components/PaginationBar.vue'
    import { useLoad } from '@/composables/useLoad'
    import { KEYWORD_LIMIT, PAGE_SIZE, listQuery, readListQuery } from '@/utils/articles'

    const route = useRoute()
    const router = useRouter()
    const filters = computed(() => readListQuery(route.query))
    const currentQuery = computed(() => listQuery(filters.value.page, filters.value.keyword))
    const newArticle = computed(() => ({ name: 'article-new', query: currentQuery.value }))
    const search = ref('')

    watch(
        () => filters.value.keyword,
        (value) => {
            search.value = value
        },
        { immediate: true }
    )

    const { data, loading, error, reload } = useLoad(
        () => filters.value,
        ({ page, keyword }) => getArticles({ page, page_size: PAGE_SIZE, keyword: keyword || undefined })
    )

    const pageCount = computed(() =>
        Math.max(1, Math.ceil((data.value?.total ?? 0) / (data.value?.page_size ?? PAGE_SIZE)))
    )
    const correctingPage = computed(() => !!data.value && data.value.page > pageCount.value)

    watch(correctingPage, (needed) => {
        if (needed) void router.replace({ name: 'articles', query: listQuery(pageCount.value, filters.value.keyword) })
    })

    function submitSearch() {
        const keyword = Array.from(search.value.trim()).slice(0, KEYWORD_LIMIT).join('')
        search.value = keyword
        if (keyword !== filters.value.keyword || filters.value.page !== 1) {
            void router.push({ name: 'articles', query: listQuery(1, keyword) })
        } else if (error.value) {
            void reload()
        }
    }

    function clearSearch() {
        search.value = ''
        submitSearch()
    }

    function goToPage(page) {
        return router.push({ name: 'articles', query: listQuery(page, filters.value.keyword) })
    }
</script>

<template>
    <div class="content-wrap articles-page">
        <header class="collection-hero">
            <div>
                <p class="eyebrow">我的知识库</p>
                <h1>全部文章</h1>
                <p>存放和整理你的学习笔记、技术文档与日常记录。</p>
            </div>
            <AppIcon
                class="collection-art"
                name="stack"
                :size="190"
            />
            <RouterLink
                :to="newArticle"
                class="button button-primary"
                ><AppIcon
                    name="plus"
                    :size="18"
                />新建文章</RouterLink
            >
        </header>

        <div class="collection-toolbar">
            <h2>
                文章列表
                <span
                    v-if="data && !correctingPage"
                    class="count-pill"
                    >{{ data.total }} 篇</span
                >
            </h2>
            <form
                role="search"
                class="search-form"
                @submit.prevent="submitSearch"
            >
                <div class="search-field">
                    <AppIcon
                        name="search"
                        :size="18"
                    />
                    <input
                        v-model="search"
                        type="search"
                        aria-label="搜索文章标题"
                        placeholder="搜索文章标题…"
                    />
                </div>
                <button
                    type="submit"
                    class="button button-secondary"
                >
                    搜索
                </button>
                <button
                    v-if="filters.keyword"
                    type="button"
                    class="button button-quiet"
                    @click="clearSearch"
                >
                    清除
                </button>
            </form>
        </div>

        <PageState
            v-if="loading || correctingPage"
            loading
            title="正在加载文章…"
        />
        <PageState
            v-else-if="error"
            error
            title="加载文章失败"
            :description="error"
        >
            <button
                class="button button-secondary"
                type="button"
                @click="reload"
            >
                重新加载
            </button>
        </PageState>
        <template v-else-if="data">
            <PageState
                v-if="!data.data.length"
                :icon="filters.keyword ? 'search' : 'file'"
                :title="filters.keyword ? '没有匹配的文章' : '还没有文章'"
                :description="
                    filters.keyword
                        ? `没有找到标题包含「${filters.keyword}」的文章。`
                        : '从一篇笔记开始，把值得记住的内容留在这里。'
                "
            >
                <button
                    v-if="filters.keyword"
                    class="button button-secondary"
                    type="button"
                    @click="clearSearch"
                >
                    清除搜索
                </button>
                <RouterLink
                    v-else
                    :to="newArticle"
                    class="button button-primary"
                    ><AppIcon
                        name="plus"
                        :size="18"
                    />写第一篇文章</RouterLink
                >
            </PageState>
            <template v-else>
                <div class="article-grid">
                    <ArticleCard
                        v-for="article in data.data"
                        :key="article.id"
                        :article="article"
                        :list-query="currentQuery"
                    />
                </div>
                <PaginationBar
                    :page="data.page"
                    :pages="pageCount"
                    :first="(data.page - 1) * data.page_size + 1"
                    :last="(data.page - 1) * data.page_size + data.data.length"
                    :total="data.total"
                    @change="goToPage"
                />
            </template>
        </template>
    </div>
</template>
