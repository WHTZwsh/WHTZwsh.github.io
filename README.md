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
├── sync-state.json         已同步的项目版本、Release 与截图校验值（供定期检查比对）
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
- `sync-state.json` 记录各公开项目已同步到本站的版本、Release 资产与截图 SHA-256，更新时先读取它再与 GitHub 仓库比对。
- 站点由每周一 00:30 的「Rime 引擎周更与游戏同步」任务在游戏发布后自动同步；没有真实变化不产生提交。

## 更新记录

- **2026-12-26**：同步 Rime Breakout 3D **v1.6**（versionCode 7）——APK 与源码归档链接更新为 v1.6，刷新 OpenGL / Vulkan 预览截图；补充 v1.5 游戏内更新检测、v1.6 随机砖块颜色与空位、亮度 / 自发光耐久表示，并修正文章中旧版玩法与版本描述。 同日接入每周一 00:30 的自动同步流程。
