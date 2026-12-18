<script setup>
    import { computed, ref } from 'vue'
    import AppIcon from './AppIcon.vue'
    import { CONTENT_LIMIT, TITLE_LIMIT } from '@/utils/articles'
    import { textLength } from '@/utils/display'

    const title = defineModel('title', { type: String, required: true })
    const content = defineModel('content', { type: String, required: true })
    defineProps({
        saving: Boolean,
        editing: Boolean,
        dirty: Boolean,
        error: { type: String, default: '' },
        cancelTo: { type: Object, required: true }
    })
    defineEmits(['save'])

    const preview = ref(false)
    const titleLength = computed(() => textLength(title.value.trim()))
    const contentLength = computed(() => textLength(content.value))
</script>

<template>
    <form
        class="editor-paper"
        @submit.prevent="$emit('save')"
    >
        <div class="field editor-title">
            <label for="article-title">标题</label>
            <input
                id="article-title"
                v-model="title"
                placeholder="为这篇文章写个标题"
                required
                :disabled="saving"
                aria-describedby="title-count"
            />
            <small
                id="title-count"
                class="char-count"
                :class="{ over: titleLength > TITLE_LIMIT }"
                >{{ titleLength }} / {{ TITLE_LIMIT }}</small
            >
        </div>
        <div class="editor-section">
            <div class="editor-section-head">
                <label
                    for="article-content"
                    class="field-label"
                    >正文</label
                >
                <div
                    class="segmented"
                    role="group"
                    aria-label="正文显示模式"
                >
                    <button
                        type="button"
                        :aria-pressed="!preview"
                        @click="preview = false"
                    >
                        <AppIcon
                            name="edit"
                            :size="15"
                        />编辑
                    </button>
                    <button
                        type="button"
                        :aria-pressed="preview"
                        @click="preview = true"
                    >
                        <AppIcon
                            name="eye"
                            :size="16"
                        />预览
                    </button>
                </div>
            </div>
            <textarea
                v-show="!preview"
                id="article-content"
                v-model="content"
                placeholder="在这里写下你的想法、笔记或文档…"
                rows="12"
                :required="!preview"
                :disabled="saving"
                aria-describedby="content-count"
            ></textarea>
            <div
                v-if="preview"
                class="article-text editor-preview"
                aria-label="正文预览"
            >
                <template v-if="content.trim()">{{ content }}</template>
                <p
                    v-else
                    class="muted"
                >
                    还没有正文，切回编辑开始写作。
                </p>
            </div>
            <small
                id="content-count"
                class="char-count"
                :class="{ over: contentLength > CONTENT_LIMIT }"
                >{{ contentLength }} / {{ CONTENT_LIMIT }}</small
            >
        </div>
        <p
            v-if="error"
            role="alert"
            class="feedback feedback-error"
        >
            {{ error }}
        </p>
        <footer class="editor-footer">
            <span class="muted save-status">{{
                dirty ? '有未保存的修改' : editing ? '没有未保存的修改' : '保存后可以继续编辑'
            }}</span>
            <div class="action-group">
                <RouterLink
                    v-if="!saving"
                    :to="cancelTo"
                    class="button button-secondary"
                    >取消</RouterLink
                >
                <button
                    type="submit"
                    class="button button-primary"
                    :disabled="saving"
                >
                    <AppIcon
                        name="check"
                        :size="18"
                    />{{ saving ? '正在保存…' : editing ? '保存修改' : '保存文章' }}
                </button>
            </div>
        </footer>
    </form>
</template>
