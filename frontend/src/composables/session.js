import { reactive, readonly } from 'vue'
import { getMe, login, logout } from '@/api/knowledge'
import { onUnauthorized } from '@/api/http'
import { clearFlash } from './flash'

const state = reactive({ user: null, expired: 0 })

export const session = readonly(state)

onUnauthorized(() => {
    state.user = null
    state.expired++
    clearFlash()
})

export async function signIn(username, password) {
    await login(username, password)
    try {
        state.user = await getMe()
    } catch (error) {
        signOut()
        throw error
    }
}

export function signOut() {
    logout()
    state.user = null
    clearFlash()
}
