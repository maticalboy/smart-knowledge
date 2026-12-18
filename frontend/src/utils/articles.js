export const PAGE_SIZE = 9
export const KEYWORD_LIMIT = 100
export const TITLE_LIMIT = 200
export const CONTENT_LIMIT = 10000

export function readListQuery(query) {
    const page = typeof query.page === 'string' && /^\d+$/.test(query.page) ? Number(query.page) : 1
    return {
        page:
            Number.isSafeInteger(page) && page >= 1 && page <= Math.floor(Number.MAX_SAFE_INTEGER / PAGE_SIZE)
                ? page
                : 1,
        keyword:
            typeof query.keyword === 'string' ? Array.from(query.keyword.trim()).slice(0, KEYWORD_LIMIT).join('') : ''
    }
}

export function listQuery(page, keyword) {
    return { ...(keyword ? { keyword } : {}), ...(page > 1 ? { page: String(page) } : {}) }
}

export function preserveListQuery(query) {
    const { page, keyword } = readListQuery(query)
    return listQuery(page, keyword)
}
