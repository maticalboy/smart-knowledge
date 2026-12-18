import { readonly, ref } from 'vue'

const message = ref('')
let timeout

export const flash = readonly(message)

export function clearFlash() {
    clearTimeout(timeout)
    message.value = ''
}

export function showFlash(text) {
    clearFlash()
    message.value = text
    timeout = setTimeout(clearFlash, 4500)
}
