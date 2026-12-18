<script setup>
    import AppIcon from '@/components/AppIcon.vue'
    import { session } from '@/composables/session'
</script>

<template>
    <div class="content-wrap reading-wrap">
        <header class="standard-heading">
            <p class="eyebrow">个人工作区</p>
            <h1>我的账号</h1>
            <p>查看当前登录的账号信息。</p>
        </header>
        <section
            v-if="session.user"
            class="account-paper"
            aria-label="账号信息"
        >
            <header>
                <span
                    class="avatar account-avatar"
                    aria-hidden="true"
                    >{{ session.user.username.slice(0, 1).toUpperCase() }}</span
                >
                <div>
                    <h2>{{ session.user.username }}</h2>
                    <p>个人账号</p>
                </div>
            </header>
            <dl>
                <div>
                    <dt>用户名</dt>
                    <dd>{{ session.user.username }}</dd>
                </div>
                <div>
                    <dt>账号 ID</dt>
                    <dd>{{ session.user.id }}</dd>
                </div>
                <div>
                    <dt>账号状态</dt>
                    <dd>
                        <span :class="['account-status', { enabled: session.user.is_active }]">{{
                            session.user.is_active ? '正常' : '未启用'
                        }}</span>
                    </dd>
                </div>
            </dl>
            <div class="account-actions">
                <RouterLink
                    :to="{ name: 'logout' }"
                    replace
                    class="button button-secondary"
                    ><AppIcon
                        name="exit"
                        :size="17"
                    />退出登录</RouterLink
                >
            </div>
        </section>
    </div>
</template>
