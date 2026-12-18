<script setup>
    import { useRoute } from 'vue-router'
    import AppIcon from '@/components/AppIcon.vue'
    import BrandMark from '@/components/BrandMark.vue'
    import { session } from '@/composables/session'
    import { flash, clearFlash } from '@/composables/flash'

    const route = useRoute()
</script>

<template>
    <div class="workspace">
        <a
            class="skip-link"
            href="#main-content"
            >跳到主要内容</a
        >
        <aside class="sidebar">
            <RouterLink
                :to="{ name: 'articles' }"
                class="sidebar-brand"
                ><BrandMark
            /></RouterLink>
            <div class="side-workspace">
                <p class="side-label">工作区</p>
                <nav
                    class="side-nav"
                    aria-label="工作区"
                >
                    <RouterLink
                        :to="{ name: 'articles' }"
                        :class="{ active: ['articles', 'article-detail', 'article-edit'].includes(route.name) }"
                    >
                        <AppIcon
                            name="stack"
                            :size="19"
                        /><span>全部文章</span>
                    </RouterLink>
                    <RouterLink
                        :to="{ name: 'article-new' }"
                        :class="{ active: route.name === 'article-new' }"
                    >
                        <AppIcon
                            name="plus"
                            :size="19"
                        /><span>新建文章</span>
                    </RouterLink>
                    <RouterLink
                        :to="{ name: 'account' }"
                        :class="{ active: route.name === 'account' }"
                    >
                        <AppIcon
                            name="user"
                            :size="18"
                        /><span>我的账号</span>
                    </RouterLink>
                </nav>
            </div>
            <div class="side-footer">
                <div
                    v-if="session.user"
                    class="side-user"
                >
                    <span
                        class="avatar"
                        aria-hidden="true"
                        >{{ session.user.username.slice(0, 1).toUpperCase() }}</span
                    >
                    <span class="side-user-name">{{ session.user.username }}<small>个人工作区</small></span>
                </div>
                <RouterLink
                    :to="{ name: 'logout' }"
                    replace
                    class="sign-out"
                    aria-label="退出登录"
                    title="退出登录"
                >
                    <AppIcon
                        name="exit"
                        :size="19"
                    />
                </RouterLink>
            </div>
        </aside>
        <div class="workspace-body">
            <header class="topbar">
                <span>个人工作区</span
                ><AppIcon
                    name="right"
                    :size="14"
                /><strong>{{ route.meta.title }}</strong>
            </header>
            <main
                id="main-content"
                class="workspace-main"
                tabindex="-1"
            >
                <RouterView v-slot="{ Component, route: childRoute }">
                    <component
                        :is="Component"
                        :key="childRoute.path"
                    />
                </RouterView>
            </main>
        </div>
        <div
            v-if="flash"
            class="toast"
        >
            <AppIcon
                name="check"
                :size="19"
            />
            <span role="status">{{ flash }}</span>
            <button
                type="button"
                aria-label="关闭通知"
                @click="clearFlash"
            >
                ×
            </button>
        </div>
    </div>
</template>
