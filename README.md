# 拾味小馆 · 川味家常菜（Web 前端课程大作业）

一个基于 **Vue 3 + Vite** 的餐饮美食展示与点单页面，主题为「拾味小馆」川味家常菜馆。

项目包含首页、全部菜单、关于我们三个页面，实现了菜品浏览、分类筛选、关键词搜索、排序、菜品详情弹窗、购物车增减与本地持久化等完整交互，并做了移动端适配。

---

## 技术栈

| 分类 | 选型 |
| --- | --- |
| 框架 | Vue 3（Composition API + `<script setup>`） |
| 构建工具 | Vite 5 |
| 路由 | Vue Router 4（hash 模式） |
| 状态管理 | Pinia 2 |
| 样式 | 原生 CSS（CSS 变量 + Flex/Grid 布局 + scoped 样式） |

## 功能点

- **首页**：品牌首屏、招牌推荐（4 道）、品牌故事、顾客评价、到店信息
- **全部菜单**：分类切换（热菜 / 汤羹 / 主食 / 甜品饮品）、关键词搜索、四种排序（综合推荐 / 价格升降 / 评分）、结果数量提示、空状态与一键重置
- **菜品卡片**：招牌标记、辣度标识、评分与销量、划线原价、快捷加入购物车
- **菜品详情弹窗**：大图、简介、主要食材、数量选择、加入购物车；支持 `Esc` 关闭、点击遮罩关闭
- **购物车抽屉**：数量增减、单项删除、清空、合计金额、结算提示
- **状态持久化**：购物车数据写入 `localStorage`，刷新页面不丢失
- **交互细节**：路由切换过渡动画、全局轻提示 Toast、卡片悬浮动效、响应式布局

## 目录结构

```
shiwei-kitchen
├── index.html                 # 入口 HTML（引入中文字体）
├── vite.config.js             # Vite 配置（base 设为 ./，便于本地直接打开打包结果）
├── package.json
└── src
    ├── main.js                # 应用入口：挂载 Pinia、Router
    ├── App.vue                # 根组件：页头 / 路由视图 / 页脚 / 购物车 / 弹窗
    ├── router
    │   └── index.js           # 路由表
    ├── stores
    │   └── cart.js            # 购物车 Pinia Store（含 localStorage 持久化）
    ├── composables
    │   └── useUi.js           # 弹窗、抽屉、Toast 的全局状态
    ├── data
    │   └── dishes.js          # 菜品 mock 数据
    ├── components
    │   ├── AppHeader.vue      # 吸顶导航 + 购物车入口
    │   ├── AppFooter.vue
    │   ├── DishCard.vue       # 菜品卡片
    │   ├── DishModal.vue      # 菜品详情弹窗
    │   └── CartDrawer.vue     # 购物车抽屉
    ├── views
    │   ├── HomeView.vue
    │   ├── MenuView.vue
    │   └── AboutView.vue
    └── styles
        └── main.css           # 全局样式与设计变量
```

## 本地运行

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器（默认 http://localhost:5173）
npm run dev

# 3. 打包生产版本
npm run build

# 4. 预览打包结果
npm run preview
```

打包后 `dist` 目录可以直接双击 `index.html` 打开（路由使用 hash 模式，无需服务器支持），方便答辩演示。

## 部署到 GitHub Pages（可选）

如果需要给老师一个在线地址：

1. 本地执行 `npm run build`，把生成的 `dist` 目录内容推到 `gh-pages` 分支；
2. 仓库 **Settings → Pages** 里把 Source 选为 `Deploy from a branch`，分支选 `gh-pages` / 根目录；
3. 稍等一两分钟，访问 `https://<用户名>.github.io/shiwei-kitchen/`。

因为 `vite.config.js` 里 `base: './'`，部署到子路径也不会出现资源 404。

## 说明

- 菜品文案、价格、评分、销量、门店信息均为课程作业演示用的虚构数据，不涉及真实交易。
- 菜品图片由 AI 生成，托管在外部图床地址（见 `src/data/dishes.js` 中的 `IMG` 常量），因此首次加载需要联网。
- 结算按钮为交互演示，未接入支付与后端接口。

---

课程：Web 前端开发 · 大作业作品
