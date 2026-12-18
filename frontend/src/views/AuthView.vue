<script setup>
    import { computed, onScopeDispose, ref, watch } from 'vue'
    import { useRoute, useRouter } from 'vue-router'
    import { register } from '@/api/knowledge'
    import AppIcon from '@/components/AppIcon.vue'
    import BrandMark from '@/components/BrandMark.vue'
    import { signIn } from '@/composables/session'
    import { afterLoginRoute } from '@/router'
    import { getErrorMessage, textLength } from '@/utils/display'

    const route = useRoute()
    const router = useRouter()
    const isRegister = computed(() => route.name === 'register')
    const username = ref('')
    const password = ref('')
    const confirmation = ref('')
    const passwordVisible = ref(false)
    const busy = ref(false)
    const error = ref('')
    let active = true

    const info = computed(() => {
        if (isRegister.value) return ''
        if (route.query.registered === '1') return '注册成功，请使用新账号登录。'
        if (route.query.reason === 'expired') return '登录状态已失效，请重新登录。'
        return ''
    })

    watch(isRegister, () => {
        password.value = ''
        confirmation.value = ''
        passwordVisible.value = false
        error.value = ''
    })
    onScopeDispose(() => {
        active = false
    })

    function validate() {
        if (!username.value || !password.value) return '请输入用户名和密码。'
        if (isRegister.value && !/^[a-z0-9_]{3,50}$/.test(username.value)) {
            return '用户名需为 3–50 个字符，仅可使用小写字母、数字及下划线。'
        }
        const length = textLength(password.value)
        if (length > 128 || (isRegister.value && length < 12)) {
            return isRegister.value ? '密码长度需为 12–128 个字符。' : '密码不能超过 128 个字符。'
        }
        if (isRegister.value && confirmation.value !== password.value) return '两次输入的密码不一致。'
        return ''
    }

    async function submit() {
        if (busy.value) return
        error.value = validate()
        if (error.value) return

        const redirect = route.query.redirect
        busy.value = true
        try {
            if (isRegister.value) {
                await register({ username: username.value, password: password.value })
                if (active) await router.replace({ name: 'login', query: { redirect, registered: '1' } })
            } else {
                await signIn(username.value, password.value)
                if (active) await router.replace(afterLoginRoute(router, redirect))
            }
        } catch (failure) {
            error.value = getErrorMessage(failure)
        } finally {
            busy.value = false
        }
    }
</script>

<template>
    <main class="auth-layout">
        <section
            class="auth-hero"
            aria-label="关于知序"
        >
            <BrandMark />
            <div class="auth-hero-main">
                <p class="eyebrow">你的私人知识库</p>
                <p class="auth-tagline">把日常所得，<br />写进自己的知识库。</p>
                <p class="auth-copy">学习笔记、技术文档、随手记录的想法，<br />都能在这里整理，想用时随手找到。</p>
            </div>
            <div
                class="auth-decoration"
                aria-hidden="true"
            >
                <AppIcon
                    name="brand"
                    :size="284"
                />
            </div>
            <p class="auth-footnote">知序 · 个人知识库</p>
        </section>
        <section class="auth-form-area">
            <div class="auth-panel">
                <p class="eyebrow">{{ isRegister ? '新账号' : '个人工作区' }}</p>
                <h1>{{ isRegister ? '创建账号' : '登录知序' }}</h1>
                <p class="muted auth-intro">
                    {{ isRegister ? '创建自己的知识库，开始记录。' : '登录后即可查看和管理你的文章。' }}
                </p>
                <p
                    v-if="info"
                    role="status"
                    class="feedback feedback-info"
                >
                    {{ info }}
                </p>
                <form
                    class="auth-form"
                    @submit.prevent="submit"
                >
                    <div class="field">
                        <label for="username">用户名</label>
                        <input
                            id="username"
                            v-model.trim="username"
                            name="username"
                            placeholder="输入用户名"
                            autocomplete="username"
                            maxlength="50"
                            required
                            :disabled="busy"
                            :aria-describedby="isRegister ? 'username-hint' : undefined"
                        />
                        <small
                            v-if="isRegister"
                            id="username-hint"
                            >3–50 个字符，仅限小写字母、数字和下划线</small
                        >
                    </div>
                    <div class="field">
                        <label for="password">密码</label>
                        <div class="password-field">
                            <input
                                id="password"
                                v-model="password"
                                name="password"
                                :type="passwordVisible ? 'text' : 'password'"
                                :autocomplete="isRegister ? 'new-password' : 'current-password'"
                                placeholder="输入密码"
                                required
                                :disabled="busy"
                                :aria-describedby="isRegister ? 'password-hint' : undefined"
                            />
                            <button
                                type="button"
                                class="password-toggle"
                                :aria-label="passwordVisible ? '隐藏密码' : '显示密码'"
                                :disabled="busy"
                                @click="passwordVisible = !passwordVisible"
                            >
                                <AppIcon
                                    :name="passwordVisible ? 'eyeOff' : 'eye'"
                                    :size="19"
                                />
                            </button>
                        </div>
                        <small
                            v-if="isRegister"
                            id="password-hint"
                            >12–128 个字符，建议使用不易猜到的密码</small
                        >
                    </div>
                    <div
                        v-if="isRegister"
                        class="field"
                    >
                        <label for="confirm-password">确认密码</label>
                        <input
                            id="confirm-password"
                            v-model="confirmation"
                            type="password"
                            autocomplete="new-password"
                            placeholder="再次输入密码"
                            required
                            :disabled="busy"
                        />
                    </div>
                    <p
                        v-if="error"
                        role="alert"
                        class="feedback feedback-error"
                    >
                        {{ error }}
                    </p>
                    <button
                        type="submit"
                        class="button button-primary auth-submit"
                        :disabled="busy"
                    >
                        {{ busy ? (isRegister ? '正在注册…' : '正在登录…') : isRegister ? '注册' : '登录' }}
                        <AppIcon
                            v-if="!busy"
                            name="arrow"
                            :size="18"
                        />
                    </button>
                </form>
                <p class="auth-switch">
                    {{ isRegister ? '已有账号？' : '还没有账号？' }}
                    <RouterLink
                        v-if="!busy"
                        :to="{ name: isRegister ? 'login' : 'register', query: { redirect: route.query.redirect } }"
                    >
                        {{ isRegister ? '返回登录' : '创建账号' }}
                    </RouterLink>
                    <span v-else>{{ isRegister ? '返回登录' : '创建账号' }}</span>
                </p>
            </div>
        </section>
    </main>
</template>
