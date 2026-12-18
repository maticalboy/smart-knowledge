import axios from 'axios'

// 示例使用内存 token：刷新页面后需要重新登录。
// 不持久化到 localStorage，降低长期令牌暴露风险，但无法防止所有 XSS。
let accessToken = null
let tokenVersion = 0
let unauthorizedHandler

export function setAccessToken(token) {
    accessToken = token
    tokenVersion++
}

export function onUnauthorized(handler) {
    unauthorizedHandler = handler
}

export const http = axios.create({
    baseURL: '/api/v1',
    timeout: 10000
})

http.interceptors.request.use((config) => {
    if (accessToken) {
        config.headers.Authorization = 'Bearer ' + accessToken
        config.tokenVersion = tokenVersion
    }
    return config
})

http.interceptors.response.use(
    (response) => response.data,
    (error) => {
        if (error.response?.status === 401 && accessToken && error.config?.tokenVersion === tokenVersion) {
            setAccessToken(null)
            unauthorizedHandler?.()
        }
        return Promise.reject(error)
    }
)
