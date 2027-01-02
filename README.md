# wsh.dev · 个人博客

[WHTZwsh.github.io](https://github.com/WHTZwsh/WHTZwsh.github.io) 的静态站点源码。纯 HTML / CSS / JavaScript，无框架、无构建依赖，托管于 GitHub Pages。

## 目录

```
.
├── index.html              首页
├── projects.html           项目索引
├── projects/               5 个项目的独立简介页
├── deep/                   5 个项目 × 5 页的深度专题（入口 deep/index.html，共 26 页）
├── blog.html               文章列表（支持标签筛选）
├── about.html              关于
├── 404.html                404 页面
├── posts/                  5 篇技术文章
├── assets/
│   ├── css/style.css       全部样式（深色 / 浅色主题）
│   ├── js/main.js          主题、导航、代码复制、标签筛选与截图切换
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

- 站点采用纸感浅色 / 墨色深色两套配色、系统衬线标题与窄栏单列排版，没有外部字体、CDN 或装饰性滚动动效。
- `deep/` 下是本次新增的多页项目深度专题：每个项目 5 页（思路总览 / 架构流程 / 原理算法 / 设计取舍 / 优化创新），加 1 个入口页共 26 页；专题页共用页头与样式，带本页目录、5 页标签栏与上下页翻页，无 JS 也可完整阅读。
- 截图来自 Rime Breakout 3D 仓库（Mesa 离屏软件渲染预览），游戏项目详情页可切换 OpenGL ES 与 Vulkan 两张图。
- `sync-state.json` 记录各公开项目已同步到本站的版本、Release 资产与截图 SHA-256，更新时先读取它再与 GitHub 仓库比对。
- 站点由每周一 00:30 的「Rime 引擎周更与游戏同步」任务在游戏发布后自动同步；没有真实变化不产生提交。

## 更新记录

- **2027-01-02（十八续）**：新增「项目深度解析」多页专题 `deep/`（5 个项目 × 5 页 + 入口页，共 26 页）——每个项目按「01 思路总览 / 02 架构与流程 / 03 原理与算法 / 04 设计与取舍 / 05 优化与创新」组织，逐项拆解 Rime Physics Engine、Rime Breakout 3D、MiniML、WHTZ Minecraft Server Web 与本站的定位、模块分层、核心算法、设计决策、真实缺陷复盘、性能与测试、创新点与边界；新增 `deep-head` / `deep-tabs` / `toc` / `deep-pager` / `deep-hub` 样式（`style.css` 512 → 582 行），全站导航与页脚加入「深度」入口，项目索引、五个项目简介页、`blog.html`、首页最近日志与 `sitemap.xml` 同步加入口与 40 条 URL；站点 HTML 页面由 15 增至 41。
- **2027-01-02（十七续）**：新增文章 <a href="posts/rime-mod-loader.html">《从零写一个模组加载器：清单、解释器与事件总线》</a>——拆解《Rime Breakout 3D》模组运行时（约 4,900 行纯 Java）：`mod.txt` / `mod.json` 双格式清单与校验、`mod.js` 树遍历解释器与 20,000 步 / 96 层递归预算、Rust 核心 16 位钩子掩码与场景 4,084 float 双派发路径、Kahn 依赖拓扑与 zip 导入防护，以及 API v3 帧末派发的事件总线（队列 64 / 每帧 16）；`blog.html` 篇数改为 5、首页「最近 / 笔记」、`sitemap.xml` 与站点说明同步更新。
- **2027-01-02（十六续）**：Rime Breakout 3D **v6.7**（versionCode 56，APK 2,985,019 字节，SHA-256 `a6931b11…`；修复球体偶尔突然变向——限速渐进转向、停滞救援 0.55 s 且保留朝上方向；模组加载器 API v3——事件总线 broadcast/send、清单 permissions/homepage/license、场景 paddleHalfX/specular/ballRadius/ballShape/球色字段）上线——首页、项目索引、游戏项目页同步更新。
- **2027-01-02（十五续）**：Rime Breakout 3D **v6.6**（versionCode 54，APK 2,980,923 字节，SHA-256 `a0accca6…`；UI 流畅化与「界面插帧」开关、独立「模型」设置分类（球体形状/颜色/大小与滑块长度/挡板颜色）、反光强度滑条（0%–200%，GLES/Vulkan 着色器统一镜面反射乘数））上线——首页、项目索引、游戏项目页同步更新。
- **2027-01-02（十四续）**：Rime Breakout 3D **v6.5**（versionCode 53，APK 2,980,923 字节，SHA-256 `f33f7102…`；设置「画面」新增抗锯齿开关（默认关）与抗锯齿强度滑条（2× / 4× / 8× MSAA，默认 4×），GLES 3.0 用多重采样 FBO + `glBlitFramebuffer` 解析到默认帧缓冲，Vulkan 1.0 用多重采样颜色 / 深度附件与子通道 resolve 解析到交换链，按设备能力自动回退采样数；桌面回归新增抗锯齿常量与夹紧断言，Rust 32 项与 Vulkan 离屏 1×/4× 对比通过）上线——首页、项目索引、游戏项目页与双渲染文章、`sync-state.json` 同步更新。
- **2027-01-02（十三续）**：Rime Breakout 3D **v6.4**（versionCode 52，APK 2,976,827 字节，SHA-256 `63fecb52…`；设置「操控」新增滑块长度滑条（挡板半宽 0.55–1.55，步进 0.05，默认 0.95，显示总宽），实时改写挡板运动学刚体碰撞盒 / 惯量 / AABB，活动范围 `limit = TABLE_HALF_X − halfX − 0.15`，同步触摸映射、越界回收、残影宽度与关卡重载，经场景尾槽同时驱动 GLES 3.0 与 Vulkan 1.0；设置「画面」新增发光强度滑条（0%–200%，步进 10%，默认 100%），`TAIL_GLOW` 改为连续强度并受动态光影开关门控，GLES 点光源 / 自发光与 Vulkan `setLighting` 连续缩放；场景打包 `FLOATS` 扩至 4084，新增 `v64_tests` 4 项回归，Rust 32 项、桌面 `RimeGameTest` 与 Vulkan 离屏三帧目检全部通过）上线——首页、项目索引、游戏项目页与双渲染文章、`sync-state.json` 同步更新。
- **2027-01-02（十二续）**：Rime Breakout 3D **v6.3**（versionCode 51，APK 2,972,731 字节，SHA-256 `6c19a63f…`；应用图标改为自适应矢量图标并重绘全密度 PNG；球体按水平速度积分四元数实现物理滚转；Vulkan 改用 FIFO 呈现、按 `caps.currentExtent` 与请求尺寸判定重建交换链、忽略 SUBOPTIMAL、复用 JNI 行缓冲，并改进帧调度精度消除卡顿与抽帧；设置新增「插帧」开关，60Hz 固定步长模拟配合位置 / 姿态插值把画面补到显示刷新率；新增 `v63_tests` 2 项回归，Rust 28 项与桌面 `RimeGameTest` 全量通过）上线——首页、项目索引、游戏项目页与双渲染文章、`sync-state.json` 同步更新。
- **2027-01-02（十一续）**：Rime Breakout 3D **v6.2**（versionCode 50，APK 2,972,373 字节，SHA-256 `81188d20…`；球体锁高不再被撞飞、清除角速度不再自转、侧撞救援只改速度不搬位置从而不再瞬移；帧率设置新增 120 档并按显示刷新率申请高刷模式，帧槽容差随帧间隔收缩至 2.78ms；新增 `v62_tests` 4 项回归，Rust 25 项与桌面 `RimeGameTest` 全量通过）上线——首页、项目索引、游戏项目页与双渲染文章、`sync-state.json` 同步更新。
- **2027-01-02（十续）**：Rime Physics Engine **v1.1.0**（Release `v1.1.0`，源码归档 230,345 字节，SHA-256 `cfa33012…`；CCD 扫掠球目标端扩展到全部形状族——静态三角网格 BVH + 凸距离黄金分割/二分、凸包 GJK 距离最小化、复合逐部件分发，恢复扫掠 AABB 预筛与碰撞过滤，新增 `ccd_assets_v110` 6 项回归，128 项 Rust 测试，C ABI 177 个函数不变）与 Rime Breakout 3D **v6.1**（versionCode 49，APK 2,972,373 字节，SHA-256 `ec3d0919…`；同步引擎 1.1.0 的 Java 绑定、双 ABI `librime_jni.so` 与 `CURRENT_ENGINE`，新增 `v61_tests` 2 项回归，Rust 21 项与桌面 `RimeGameTest` 全量通过）同步上线——首页、项目索引、两个项目页、引擎专题文章与双渲染文章、`sync-state.json` 一并更新。
- **2027-01-02（九续）**：Rime Physics Engine **v1.0.1**（Release `v1.0.1`，源码归档 228,265 字节，SHA-256 `c3c8785c…`；修复合形状对静态三角网格的窄相分发缺陷，新增 `compound_mesh_v101` 测试，122 项 Rust 测试）与 Rime Breakout 3D **v6.0**（versionCode 48，APK 2,947,797 字节，SHA-256 `c192a1cf…`；全面适配引擎 1.0.1：10 种球体形状改为真实物理形状、`com.rime.physics` 绑定同步全部 177 个 C ABI / JNI 入口、`CURRENT_ENGINE = "1.0.1"`；新增「物理」设置分类——三角网格地面 / CCD / 岛屿并行 / raycast 瞄准辅助线 / debug_lines 调视线框，GLES 与 Vulkan 双后端渲染调试线框；核心发球 / 过关自动保存快照 v4 检查点，模组脚本新增 40+ 引擎接口；`core-rs` Rust 19 项与桌面 `RimeGameTest` 全量通过）同步上线——首页、项目索引、两个项目页、引擎专题文章与双渲染文章、`sync-state.json` 一并更新。
- **2027-01-02（八续）**：同步 Rime Physics Engine **v1.0.0**（Release `v1.0.0`，源码归档 226,963 字节，SHA-256 `0fbfb87c…`；新增 GJK/EPA 通用凸体窄相与完整形状族——圆柱、凸包点集资产、带 BVH 的静态三角网格、复合体，凸体对三角网格解析碰撞；铰链与滑动关节（限位 / 马达）；接触岛屿确定性并行求解（与串行逐位一致）；快照 v4 将形状资产与铰链 / 滑动关节纳入序列化；调试线框 `debug_lines` 与原点重定位 `rebase`；C ABI 增至 177 个函数、`rime_abi_version() = 10`，Rust / C / C++ / Python / Java(JNI) / Lua 五套绑定与示例全部同步；Rust 121 项 + 五语言示例与 `example_v10.lua` 全部通过，游戏 `core-rs` 零改动编译验证兼容）——首页、项目索引、引擎项目页、引擎专题文章与 `sync-state.json` 同步更新。
- **2027-01-02（七续）**：Rime Physics Engine **v0.9.0** 对照大厂引擎分析完成系统性升级：新增胶囊体（精确体积/惯量解析 + 全对窄相 + 查询/CCD 全链路）、固定关节与球窝关节（三点锚点 + 连续四元数误差修正，每子步校正限幅）、`raycast_all` 多命中 / `overlap_sphere` / `overlap_aabb` 重叠查询与传感器 begin/end 事件流；世界快照 `snapshot/restore` 支持含热启动缓存的逐位回放；宽相改时间相干增量 SAP、热启动二分匹配、CCD AABB 预筛，基准 800 体 2.257 → 1.854 ms/step（-18%）；release 移除 `panic=abort` 并在 FFI 入口加 `catch_unwind` 守卫，新增 `rime_abi_version()` 与 ABI 版本承诺；GitHub Actions 三平台 CI 与 40 体 20 秒随机压力测试；README 新增「已知限制与路线图」。Rust 92 项 + 五语言示例全部通过，游戏 core-rs 零改动编译验证兼容。
- **2027-01-02（六续）**：Rime Breakout 3D **v5.12**（versionCode 47）把球体形状从 4 种扩展到 10 种，新增圆柱体、圆锥体、胶囊体、星形（星形八面体）、正二十面体与钻石（双锥），GLES 3.0 与 Vulkan 1.0 同步新增程序化网格，设置中的形状选择改为三列换行网格并按英文词长自适应字号（漫画主题下长词不截断）；Rust 12 项 + Robolectric 58 项 + 桌面回归与离屏渲染 / 窄宽屏三主题截图通过，首页、项目索引、游戏详情页、文章与 `sync-state.json` 同步更新。
- **2027-01-02（五续）**：Rime Breakout 3D **v5.11**（versionCode 46）在「操控」新增「球体外观」自定义：形状（球体 / 立方体 / 八面体 / 圆环）、8 种颜色与 0.16–0.42 大小滑块；半径改动同步物理球体形状、质量、转动惯量与持球位置并保留关卡进度，形状与颜色同时驱动 OpenGL ES 3.0 与 Vulkan 后端（碰撞仍按球体计算）；Rust 12 项 + Robolectric 53 项 + 桌面回归通过，首页、项目索引、游戏详情页、文章与 `sync-state.json` 同步更新。
- **2027-01-02（四续）**：Rime Breakout 3D **v5.10**（versionCode 45）默认启动图标改为亮色（应用图标选项亮色在前），「关于」页面文案重写为分段结构并随当前语言切换，语言设置新增「跟随系统」；首页、项目索引、游戏详情页与 `sync-state.json` 同步更新。
- **2027-01-02（再续）**：Rime Breakout 3D **v5.9**（versionCode 44）在设置「外观与显示」新增「应用图标」选项，可在深色 / 浅色两套启动图标间切换并持久化（activity-alias + setComponentEnabledSetting，5 档密度 mipmap），首页、项目索引与游戏项目详情页同步更新；`sync-state.json` 已更新至 v5.9 的 APK 与源码归档哈希。
- **2027-01-02（续）**：项目介绍改为读完各项目源码后重写的简介，拆成 `projects/` 下 5 个独立页面（Rime Physics Engine、Rime Breakout 3D、MiniML、WHTZ Minecraft Server Web、本站），`projects.html` 改为项目索引；同步更新首页、文章内链、`sitemap.xml` 与仓库说明。
- **2027-01-02**：整体重做站点视觉与文案，去掉霓虹光晕、跑马灯、滚动显现、统计卡、假终端与口号式 CTA，改为纸感窄栏的工程笔记排版；首页改为「最近 / 项目 / 笔记」日志式列表，版本变更日志收进项目页折叠区，文章正文去掉逐版本流水账；样式表由 2186 行缩至 512 行，交互脚本由 440 行缩至 121 行，9 个页面共 94 KB，桌面与移动端、深浅主题和全部交互回归通过。
- **2027-01-01（二十二）**：Rime Breakout 3D **v5.8**（versionCode 43）同步 Rime Physics Engine **0.8.0**：`RimeNative.java` / `RimeWorld.java` 与 Android 双 ABI `librime_jni.so` 同步至 140 个 C ABI 入口，`ModManifest.CURRENT_ENGINE` 升至 `0.8.0`，`core-rs` 升版 `5.8.0` 并编译引擎 0.8.0 物理核心；引擎 Rust 63 项 + C / C++ / Python / Java / Lua 示例与 Android 双 ABI 构建、游戏 Rust 10 项、Robolectric 43 项与桌面 `RimeGameTest`（`rime version 0.8.0`）全部通过；APK / 源码归档链接、大小与 SHA-256 更新为 v5.8。
- **2027-01-01（二十一）**：同步 Rime Physics Engine **0.8.0**（Release `v0.8.0`，63 项 Rust 测试；新增移动实体动作优化器——CFL 自适应子步、解析粘性积分、隐式二次阻力稳定、动能感知休眠、速度上限与非有限值守卫，以及 5 个物理定律：欧拉刚体旋转方程/角动量守恒、伯努利压差升力、理想气体状态方程温度修正空气密度、牛顿冷却定律、斯特藩-玻尔兹曼热辐射定律；C ABI 增至 140 个导出函数，Rust / C / C++ / Python / Java(JNI) / Lua 六套入口与示例全部同步并通过回归）——首页、项目页、引擎专题文章与 `sync-state.json` 均已更新；源码归档链接、大小与 SHA-256 更新为 v0.8.0。
- **2027-01-01（二十）**：Rime Breakout 3D **v5.7**（versionCode 42）按原生 Material 3 规范进一步打磨开关细节：M3 开态轨道去除多余描边（消除白色 thumb 周围偏厚的深棕环）、关态 1dp outline 随过渡平滑淡出；thumb 增加 1dp elevation 柔和阴影，态层改为以 thumb 为中心的 40dp 强调色圆并裁剪在 View 边界内；三套风格 View 统一扩展至 48dp 最小触摸目标，Hyper 轨道补淡描边、Comic 阴影居中，设置开关行新增整行 ripple 反馈；`V56SwitchTest` 新增 48dp 热区与 ripple 断言，Robolectric 全量 43 项 + Rust + 桌面回归通过，APK / 源码归档链接与 SHA-256 更新为 v5.7。
- **2027-01-01（十九）**：Rime Breakout 3D **v5.6**（versionCode 41）修复设置中开关按钮在按压与切换动画期间的渲染异常（越界灰黑按压圈、轨道激活色缩成竖条、边框闪烁与瞬间跳位）：M3 / Hyper 按压态层裁剪在轨道路径内且位于 thumb 下方，三套风格统一改为圆角轨道 Path 裁剪 + 整体色彩插值、描边常驻、210ms 平滑减速插值且不受「灵动视效」开关抑制，并让设置开关整行可点；新增 `V56SwitchTest` 2 项（三风格 × 开/关/4 档中间态 × 按压/非按压 30 张像素断言 + 交互回归）通过，Robolectric 全量 43 项 + Rust 10 项 + 桌面回归全部通过；APK / 源码归档链接与 SHA-256 更新为 v5.6。
- **2027-01-01（十八）**：Rime Breakout 3D **v5.5**（versionCode 40）同步 Rime Physics Engine **0.7.1**（0.7.0 真实世界物理套件 + 全语言绑定，并修复 Java `RimeWorld.wrap(long)` 所有权包装），设置中的模组分区改为可折叠卡片（全部展开 / 收起、重载、卸载、按设置分组、choice 自动换行），模组加载器实质升级为 **API v2**（清单 v2 KV / JSON、依赖拓扑排序、冲突与循环检测、版本约束、assets 资源、热重载、诊断报告与折叠持久化），大幅扩充 `game` / `scene` / `mod` 脚本接口并修复 `Md3.chip()` 文本为空等缺陷；引擎 53 项 + 游戏 Rust 10 项 + Robolectric 40 项测试、桌面回归与三风格 × 折叠/展开视觉截图自检全部通过；APK / 源码归档链接、大小与 SHA-256 更新为 v5.5。
- **2027-01-01（十七）**：同步 Rime Physics Engine **0.7.1**（Release `v0.7.1`，53 项 Rust 测试；补丁恢复 Java/JNI 绑定 `RimeWorld.wrap(long)` 外部指针包装并引入 `ownsHandle` 所有权标记，避免与 Rust 游戏核心共享物理世界时双重释放；C ABI 版本宏与 Rust / Python / Lua / Java 版本输出同步至 0.7.1，物理核心与 0.7.0 二进制行为一致；`make test` + `make lua` + `make android` 全部通过）——首页、项目页、引擎专题文章与 `sync-state.json` 均已更新；源码归档链接、大小与 SHA-256 更新为 v0.7.1。
- **2027-01-01（十六）**：同步 Rime Physics Engine **0.7.0**（Release `v0.7.0`，53 项 Rust 测试；新增真实世界物理套件——12 种材料预设、塑性冲击阈值与恢复衰减、Stribeck 摩擦曲线、风场 / 空气粘滞 / 指数大气 / 马格努斯效应、流体流动 / 粘滞 / 附加质量、旋转参考系科里奥利与离心力、弹簧-阻尼关节与固定子步；C ABI 增至 113 个导出函数，Rust / C / C++ / Python / Java(JNI) / Lua 六套入口与示例全部同步并通过回归）——首页、项目页、引擎专题文章与 `sync-state.json` 均已更新；源码归档链接、大小与 SHA-256 更新为 v0.7.0。
- **2027-01-01（十五）**：Rime Breakout 3D **v5.4**（versionCode 39）修复球在墙角/挡板夹缝偶尔卡住（低速与非有限速度主动救援 + 连续位移停滞检测，不扣生命），灵敏度上限由 2.5× 提升至 4.0×，「操控」新增 6 色挡板颜色自定义（联动 GLES/Vulkan 挡板本体、点光源与残影），残影改为 10 时间片按扫过距离拉伸、继承挡板色与二次衰减的真实运动模糊，README 顶部展示游戏商标与引擎标识图片，并全仓修复 `clampf` 非有限输入、NaN 灵敏度、`VulkanView` 线程重启竞态与 `UpdateChecker` 资源关闭/解析溢出等隐患；Rust 10 项 + UI 32 项测试、桌面回归与三风格视觉截图自检全部通过；APK / 源码归档链接、大小与 SHA-256 更新为 v5.4。
- **2027-01-01（十四）**：Rime Breakout 3D **v5.3**（versionCode 38）修复右下角 logo 被屏幕边缘裁切（`Gravity.BOTTOM|END` 窗口内缩方向修正、移除 `FLAG_LAYOUT_NO_LIMITS`）、积分跳字字体/描边颜色 chip 换行裁切（改为等分单行布局）与帧率调节精度/线程安全（帧槽容差与相位对齐、跨线程同步、HUD 初始占位文本）；Rust 7 项 + UI 29 项测试及三风格视觉截图自检全部通过；APK / 源码归档链接、大小与 SHA-256 更新为 v5.3。
- **2027-01-01（十三）**：Rime Breakout 3D **v5.2**（versionCode 37）解决 logo 模糊（右下角原版引擎标识改为 Android VectorDrawable 矢量渲染、关于页官方商标改用 1024×1024 高清 PNG），在「画面」设置新增显示帧率、帧率上限（30 / 45 / 60 / 不限）与渲染清晰度（流畅 / 均衡 / 高清 / 超清），并接入双后端帧槽节流、低辉光着色器短路、跳字 ticker 节流与无三角函数背景抖动哈希；Rust 7 项 + UI 27 项测试全部通过；APK / 源码归档链接、大小与 SHA-256 更新为 v5.2。
- **2027-01-01（十二）**：Rime Breakout 3D **v5.1**（versionCode 36）修复长时游玩闪退风险（native Session 调用全部收敛到渲染线程、共享集合同步、FFI 边界防御、单帧异常兜底与显式释放）、收尾 Comic 角部黑块与底纹断层细节，并将「关于」与检测更新并入设置左侧列表（右侧上方官方 logo+字样、下方关于内容与检测更新）；新增 10 分钟长时稳定性与 FFI 边界回归，Rust 7 项 + UI 23 项测试全部通过；APK / 源码归档链接、大小与 SHA-256 更新为 v5.1。
- **2027-01-01（十一）**：Rime Breakout 3D **v5.0**（versionCode 35）启用资料库官方游戏商标 SVG（砖块 + 蓝球 + 橙色挡板 + RIME 徽记），设为 Android 全密度启动图标并在仓库 README 顶部展示；20 项 UI 自动化测试与 5 项 Rust 核心测试全部通过；APK / 源码归档链接、大小与 SHA-256 更新为 v5.0。
- **2027-01-01（十）**：Rime Breakout 3D **v4.12**（versionCode 34）修复「外观与显示」三张风格预览缩略图左上角 / 左下角被选项卡片大圆角轮廓裁切的问题（按风格收敛卡片圆角、内边距增至 6dp、预览自身圆角裁剪），新增圆角安全几何断言，UI 自动化测试扩充至 20 项全部通过；APK / 源码归档链接、大小与 SHA-256 更新为 v4.12。
- **2027-01-01（九）**：Rime Breakout 3D **v4.11**（versionCode 33）修复横屏 / 小高度下「外观与显示」UI 风格预览卡片裁剪穿模与底部「关于 / 关闭」操作栏被挤出的问题（`boundedHeightSpec()` 同时尊重父级 AT_MOST 约束与自身上限，左右两栏共用滚动上限，外壳与滚动容器限高），新增横屏专项回归，UI 自动化测试扩充至 19 项全部通过；APK / 源码归档链接、大小与 SHA-256 更新为 v4.11。
- **2027-01-01（八）**：Rime Breakout 3D **v4.10**（versionCode 32）右下角原版 RIME 标识缩小至 108dp 宽并移除背景底衬（透明背景直接透出下层画面），继续以顶层面板常驻且不可遮挡、不可关闭、触摸穿透；17 项 UI 自动化测试全部通过；APK / 源码归档链接、大小与 SHA-256 更新为 v4.10。
- **2027-01-01（七）**：Rime Breakout 3D **v4.9**（versionCode 31）右下角常驻标识换为资料库原版 `rime-logo-dark.svg`（RIME 图形 +「RIME」+「PHYSICS ENGINE」），改以独立顶层面板窗口挂载，层级高于 Activity、全部应用内 Dialog 及其变暗遮罩，常驻不可遮挡、不可关闭、触摸穿透；UI 自动化测试扩充至 17 项；APK / 源码归档链接、大小与 SHA-256 更新为 v4.9。
- **2027-01-01（六）**：Rime Breakout 3D **v4.8**（versionCode 30）设置界面改为左右双栏（左侧分类列表 + 右侧选项内容），并在右下角常驻显示引擎 logo +「RIME / 霜砖 · BREAKOUT」字样（无关闭入口、触摸穿透、不受主题与动效影响）；UI 自动化测试扩充至 16 项；APK / 源码归档链接、大小与 SHA-256 更新为 v4.8。
- **2027-01-01（五）**：Rime Breakout 3D **v4.7**（versionCode 29）修复 UI 与灵动视效的 8 类缺陷——重写 `ui/Motion.java` 动画生命周期（限幅、取消/结束/detach 强制归位、不抢占 `setOnTouchListener`、HUD 脉冲 240ms 节流），主题连点改为无延迟轻量过渡并合并重建请求，三横杠菜单按下改为提亮；新增 5 项动效回归测试（合计 12 项）；APK / 源码归档链接、大小与 SHA-256 更新为 v4.7。
- **2027-01-01（四）**：Rime Breakout 3D **v4.6**（versionCode 28）将设置入口改为右上角纯三横杠菜单（无背景 / 圆底），「外观与显示」新增「灵动视效 / Lively motion」开关（默认关、持久化），开启后统一启用弹性按压、卡片交错入场、对话框弹性弹出、Switch 过冲过渡与 HUD / 跳字脉冲；APK / 源码归档链接、大小与 SHA-256 更新为 v4.6。
- **2027-01-01（三）**：按公开设计规范重做 Rime Breakout 3D **v4.5**（versionCode 27）三套界面主题（Clean Material 3 浅色 Material You / Inked comic panels 印刷漫画 / Hyper UI Tailwind 风格），修复主题切换按钮点击无响应与界面打不开（同一对话框内重建内容）；APK / 源码归档链接、大小与 SHA-256 更新为 v4.5。
- **2027-01-01（续）**：修复 Rime Breakout 3D **v4.4**（versionCode 26）主题切换问题——重做三套风格预览缩略图、修复强调色对比色计算、切换改为先断开旧面板引用再同步重建（不再依赖 dismiss 异步回调，修复切换后 UI 打不开）；APK / 源码归档链接、大小与 SHA-256 更新为 v4.4。
- **2027-01-01**：同步 Rime Physics Engine **0.6.0**（43 项测试；新增射线投射 / 点查询 / 传感器刚体 / 碰撞过滤，修复 step 后 AABB 滞后、槽位复用事件丢失、TOI 空子步与关节热启动开关，接触事件查重与 CCD 粗扫优化）与 Rime Breakout 3D **v4.3**（versionCode 25，同步引擎 0.6.0，移除全部内置模组，新增 Hyper UI / Clean Material 3 / Inked comic panels 三套界面主题 + 5 种主题色与「进入游戏时检测更新」开关，更新光影模型）——APK / 源码归档链接、大小与 SHA-256 更新为 v4.3；项目页与文章补充相应事实（截图场景未变，沿用 v4.1 预览）。
- **2026-12-30（续）**：同步 Rime Physics Engine **0.5.0**（30 项测试；经典物理定律套件——牛顿万有引力、库仑定律 / 洛伦兹力、牛顿二次空气阻力、阿基米德浮力，默认关闭，C ABI 新增 16 个函数）与 Rime Breakout 3D **v4.2**（versionCode 24，同步引擎 0.5.0 并按 Clean Material 3 重构全部界面）——APK / 源码归档链接、大小与 SHA-256 更新为 v4.2；项目页与文章补充定律 API 与 Clean Material 3 说明；截图场景未变，沿用 v4.1 预览。
- **2026-12-30**：同步 Rime Physics Engine **0.4.0**（24 项测试；运行时休眠 / 热启动开关，关闭休眠立即唤醒）与 Rime Breakout 3D **v4.1**（versionCode 23）——APK / 源码归档链接、文件大小与 SHA-256 更新为 v4.1，刷新 OpenGL / Vulkan 预览截图；项目页与文章补充 v4.0 Rust 游戏核心、v3.3 无尽程序化关卡、v3.0 Material Design 3 UI 与 OpenGL ES 3.0 实例化、扩展模组、积分跳字、挡板残影及更新检测回退等事实，并同步引擎 0.2.0–0.4.0 的 CCD、静 / 动摩擦、距离关节与运行时开关说明。
- **2026-12-26**：同步 Rime Breakout 3D **v1.6**（versionCode 7）——APK 与源码归档链接更新为 v1.6，刷新 OpenGL / Vulkan 预览截图；补充 v1.5 游戏内更新检测、v1.6 随机砖块颜色与空位、亮度 / 自发光耐久表示，并修正文章中旧版玩法与版本描述。 同日接入每周一 00:30 的自动同步流程。
