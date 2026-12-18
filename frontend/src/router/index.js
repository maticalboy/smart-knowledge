import { createRouter, createWebHistory } from 'vue-router'
import { watch } from 'vue'
import { session, signOut } from '@/composables/session'
import WorkspaceLayout from '@/layouts/WorkspaceLayout.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) return savedPosition
        if (to.path !== from.path || to.query.page !== from.query.page || to.query.keyword !== from.query.keyword) {
            return { top: 0 }
        }
    },
    routes: [
        { path: '/', redirect: { name: 'articles' } },
        {
            path: '/login',
            name: 'login',
            component: () => import('@/views/AuthView.vue'),
            meta: { guestOnly: true, title: '登录' }
        },
        {
            path: '/register',
            name: 'register',
            component: () => import('@/views/AuthView.vue'),
            meta: { guestOnly: true, title: '注册' }
        },
        {
            path: '/logout',
            name: 'logout',
            component: () => import('@/views/AuthView.vue'),
            beforeEnter() {
                signOut()
                return { name: 'login', replace: true }
            }
        },
        {
            path: '/',
            component: WorkspaceLayout,
            meta: { requiresAuth: true },
            children: [
                {
                    path: 'articles',
                    name: 'articles',
                    component: () => import('@/views/ArticlesView.vue'),
                    meta: { title: '全部文章' }
                },
                {
                    path: 'articles/new',
                    name: 'article-new',
                    component: () => import('@/views/ArticleEditorView.vue'),
                    meta: { title: '新建文章' }
                },
                {
                    path: 'articles/:id([1-9]\\d*)',
                    name: 'article-detail',
                    component: () => import('@/views/ArticleDetailView.vue'),
                    meta: { title: '文章详情' }
                },
                {
                    path: 'articles/:id([1-9]\\d*)/edit',
                    name: 'article-edit',
                    component: () => import('@/views/ArticleEditorView.vue'),
                    meta: { title: '编辑文章' }
                },
                {
                    path: 'account',
                    name: 'account',
                    component: () => import('@/views/AccountView.vue'),
                    meta: { title: '我的账号' }
                }
            ]
        },
        {
            path: '/:pathMatch(.*)*',
            component: () => import('@/views/NotFoundView.vue'),
            meta: { title: '页面不存在' }
        }
    ]
})

router.beforeEach((to) => {
    if (to.meta.requiresAuth && !session.user) {
        return { name: 'login', query: { redirect: to.fullPath } }
    }
    if (to.meta.guestOnly && session.user) {
        return afterLoginRoute(router, to.query.redirect)
    }
})

router.afterEach((to, from, failure) => {
    if (!failure) document.title = `${to.meta.title || '个人知识库'} · 知序`
})

watch(
    () => session.expired,
    () => {
        const current = router.currentRoute.value
        if (current.meta.requiresAuth) {
            void router.replace({ name: 'login', query: { redirect: current.fullPath, reason: 'expired' } })
        }
    }
)

export function afterLoginRoute(router, redirect) {
    if (typeof redirect === 'string' && /^\/(?![\\/])/.test(redirect) && !redirect.includes('\\')) {
        const target = router.resolve(redirect)
        if (target.meta.requiresAuth) return target.fullPath
    }
    return { name: 'articles' }
}

export default router
