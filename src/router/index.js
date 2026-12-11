import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import MenuView from '../views/MenuView.vue'
import AboutView from '../views/AboutView.vue'

// 采用 hash 模式：打包后即使没有后端服务器，也能直接打开 dist/index.html 演示
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { title: '拾味小馆 · 川味家常菜' } },
    { path: '/menu', name: 'menu', component: MenuView, meta: { title: '全部菜单 · 拾味小馆' } },
    { path: '/about', name: 'about', component: AboutView, meta: { title: '关于我们 · 拾味小馆' } },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})

// 切换页面时同步浏览器标签标题
router.afterEach((to) => {
  if (to.meta?.title) document.title = to.meta.title
})

export default router
