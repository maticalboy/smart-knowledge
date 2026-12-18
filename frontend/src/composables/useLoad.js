import { onScopeDispose, ref, shallowRef, watch } from 'vue'
import { getErrorMessage } from '@/utils/display'

// Each route/query change supersedes the previous fetch, even if it finishes later.
export function useLoad(source, fetchData) {
    const data = shallowRef(null)
    const loading = ref(false)
    const error = ref('')
    const status = ref(null)
    let revision = 0

    async function reload() {
        const current = ++revision
        loading.value = true
        error.value = ''
        status.value = null
        data.value = null

        try {
            const result = await fetchData(source())
            if (current === revision) data.value = result
        } catch (failure) {
            if (current === revision) {
                error.value = getErrorMessage(failure)
                status.value = failure.response?.status ?? null
            }
        } finally {
            if (current === revision) loading.value = false
        }
    }

    watch(source, reload, { immediate: true })
    onScopeDispose(() => revision++)

    return { data, loading, error, status, reload }
}
