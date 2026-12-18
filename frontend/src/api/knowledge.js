import { http, setAccessToken } from './http'

export const register = (data) => http.post('/auth/register', data)

export async function login(username, password) {
    const form = new URLSearchParams({ username, password })
    const result = await http.post('/auth/login', form, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    })
    setAccessToken(result.access_token)
    return result
}

export const getMe = () => http.get('/auth/me')
export const getArticles = (params) => http.get('/articles', { params })
export const getArticle = (id) => http.get('/articles/' + id)
export const createArticle = (data) => http.post('/articles', data)
export const updateArticle = (id, data) => http.put('/articles/' + id, data)
export const deleteArticle = (id) => http.delete('/articles/' + id)
export const logout = () => setAccessToken(null)
