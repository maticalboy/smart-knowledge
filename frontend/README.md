# 知序 · 个人知识库

Vue 3 + Vite 前端，使用 Vue Router 和 Axios。

## 本地开发

在 `frontend` 目录运行：

```powershell
npm.cmd install
npm.cmd run dev
```

访问 `http://localhost:5173`。开发服务器将 `/api` 代理到 `http://127.0.0.1:8000`，请先确认 FastAPI 和数据库已启动。

## 主要页面

- `/login`、`/register`：登录与注册。
- `/articles`：文章列表、按标题搜索与分页。
- `/articles/new`、`/articles/:id/edit`：新建与编辑、正文预览、未保存提醒。
- `/articles/:id`：查看文章、确认删除。
- `/account`：查看当前登录账号和退出登录。

登录令牌只存在内存中，刷新页面需要重新登录。访问受保护页面时，登录后会回到原地址。

## 生产构建

```powershell
npm.cmd run build
```

构建结果在 `dist/`。部署时以同源路径将 `/api` 转发给后端，并将其他非文件的前端路由回退到 `index.html`。
