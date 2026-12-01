# DEPLOYMENT — Apache 静态部署与运维指南

> 目标域名：`https://jichangvpn.my`  
> 构建产物目录：`.vitepress/dist/`

## 一、本地构建与预览命令

```bash
# 1. 安装依赖
npm install

# 2. 从最新原始资料重建统一 JSON 数据底座（可选，已预生成）
npm run data:build

# 3. 完整生产构建（数据校验 -> VitePress 静态生成 -> Pagefind 中文索引 -> 产物与断链校验）
npm run build

# 4. 本地生产预览
npm run preview
```

## 二、Apache 虚拟主机与 `.htaccess` 部署步骤

1. 将 `.vitepress/dist/` 内的全部文件（含隐藏文件 `.htaccess`）上传至 Apache 站点根目录（如 `/var/www/jichangvpn.my/public_html/`）。
2. 确保 Apache 已启用模块：`mod_rewrite`、`mod_headers`、`mod_expires`、`mod_deflate`、`mod_ssl`。
3. 虚拟主机配置中允许 `.htaccess` 生效（`AllowOverride All`）。
4. 已内置 `public/.htaccess`（构建后自动复制到 `.vitepress/dist/.htaccess`），完成以下规则：
   - HTTP 301 跳转 HTTPS
   - `www.jichangvpn.my` 301 规范化跳转至 `https://jichangvpn.my`
   - `DirectoryIndex index.html` 与 `cleanUrls` 兼容
   - 不存在的路径返回真实 `404` 状态码（`ErrorDocument 404 /404.html`），绝不错误重写至首页返回 200
   - 静态资源长期缓存与 Gzip 压缩、安全响应头

## 三、上线后必查地址

- `https://jichangvpn.my/`
- `https://jichangvpn.my/robots.txt`
- `https://jichangvpn.my/sitemap.xml`
- `https://jichangvpn.my/sitemap/`
- `https://jichangvpn.my/brands/airport/guangsu/`
- 任意不存在路径（如 `/non-existent-test-404/`）应返回 HTTP 404。
