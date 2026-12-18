<script setup>
    import BrandMark from '@/components/BrandMark.vue'
    import PageState from '@/components/PageState.vue'
</script>

<template>
    <main class="not-found">
        <BrandMark />
        <PageState
            error
            title="页面不存在"
            description="这个地址可能有误，或页面已被移除。"
        >
            <RouterLink
                :to="{ name: 'articles' }"
                class="button button-primary"
                >返回知识库</RouterLink
            >
        </PageState>
    </main>
</template>
