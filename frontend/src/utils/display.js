const dateFormatter = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'medium' })

export function formatDate(value) {
    if (!value) return '—'
    const date = new Date(value)
    return Number.isNaN(date.getTime()) ? '—' : dateFormatter.format(date)
}

export function getErrorMessage(error) {
    const status = error.response?.status
    const detail = error.response?.data?.detail
    if (status >= 500) return '服务暂时不可用，请稍后重试。'
    if (typeof detail === 'string' && detail.trim()) return detail
    if (status === 422) return '提交的内容不符合要求，请检查后重试。'
    if (status === 401) return '登录状态已失效，请重新登录。'
    if (status === 404) return '没有找到这篇文章。'
    if (!error.response) return '无法连接服务器，请检查网络后重试。'
    return '操作未完成，请稍后重试。'
}

export function textLength(value) {
    return Array.from(value).length
}
