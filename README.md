# wsh.dev · 个人博客

[WHTZwsh.github.io](https://github.com/WHTZwsh/WHTZwsh.github.io) 的静态站点源码。纯 HTML / CSS / JavaScript，无框架、无构建依赖，托管于 GitHub Pages。

## 目录

```
.
├── index.html              首页
├── projects.html           项目
├── blog.html               文章列表（支持标签筛选）
├── about.html              关于
├── 404.html                404 页面
├── posts/                  4 篇技术文章
├── assets/
│   ├── css/style.css       全部样式（深色 / 浅色主题）
│   ├── js/main.js          主题、导航、滚动显现、Canvas 演示等交互
│   └── img/                头像、项目截图与 favicon
├── sitemap.xml / robots.txt
└── .nojekyll
```

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

页面使用相对路径，可直接用本地 HTTP 服务或任意静态服务器打开；`404.html` 用于 GitHub Pages 的自定义错误页。

## 部署

推送到 `WHTZwsh/WHTZwsh.github.io` 的 `main` 分支根目录，GitHub Pages 会自动构建。访问：<https://whtzwsh.github.io/>

## 说明

- 首页 Canvas 是原生 JS 写的二维球体碰撞小演示，用于示意碰撞与冲量，并非 Rime 引擎本身。
- 截图来自 Rime Breakout 3D 仓库（Mesa 离屏软件渲染预览）。
