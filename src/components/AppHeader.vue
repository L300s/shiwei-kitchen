<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { openCart } from '../composables/useUi'

const cart = useCartStore()
const navOpen = ref(false)

const links = [
  { to: '/', label: '首页' },
  { to: '/menu', label: '全部菜单' },
  { to: '/about', label: '关于我们' }
]
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink to="/" class="brand" @click="navOpen = false">
        <span class="brand-mark">拾</span>
        <span class="brand-text">
          <span class="brand-name">拾味小馆</span>
          <span class="brand-sub">SHIWEI KITCHEN</span>
        </span>
      </RouterLink>

      <nav class="nav" :class="{ 'is-open': navOpen }">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="nav-link"
          @click="navOpen = false"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <div class="header-actions">
        <button class="cart-btn" type="button" @click="openCart">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              d="M3 4h2.2l2.2 11.2a2 2 0 0 0 2 1.6h8.3a2 2 0 0 0 2-1.6L21 7H6"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <circle cx="10" cy="20" r="1.4" fill="currentColor" />
            <circle cx="18" cy="20" r="1.4" fill="currentColor" />
          </svg>
          <span>购物车</span>
          <span v-if="cart.totalCount" class="cart-badge">{{ cart.totalCount }}</span>
        </button>

        <a class="phone" href="tel:0817-8888666">0817-8888666</a>

        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="navOpen"
          aria-label="打开导航"
          @click="navOpen = !navOpen"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(251, 246, 238, 0.86);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--line);
}
.header-inner {
  height: var(--header-h);
  display: flex;
  align-items: center;
  gap: 28px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
}
.brand-mark {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: var(--chili);
  color: #fff;
  font-family: var(--serif);
  font-size: 20px;
  font-weight: 700;
  box-shadow: 0 6px 14px -6px rgba(192, 57, 43, 0.9);
}
.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}
.brand-name {
  font-family: var(--serif);
  font-size: 17px;
  font-weight: 700;
}
.brand-sub {
  font-size: 9px;
  letter-spacing: 0.26em;
  color: var(--ink-3);
}

.nav {
  display: flex;
  gap: 6px;
  margin-left: auto;
}
.nav-link {
  position: relative;
  padding: 8px 14px;
  font-size: 14px;
  color: var(--ink-2);
  border-radius: 999px;
  transition: color 0.2s, background 0.2s;
}
.nav-link:hover {
  color: var(--ink);
  background: rgba(36, 26, 19, 0.05);
}
.nav-link.router-link-exact-active {
  color: var(--chili);
  font-weight: 500;
}
.nav-link.router-link-exact-active::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 2px;
  width: 16px;
  height: 2px;
  background: var(--chili);
  border-radius: 2px;
  transform: translateX(-50%);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 14px;
}
.cart-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 16px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: #fff;
  font-size: 13px;
  transition: border-color 0.2s, transform 0.2s;
}
.cart-btn:hover {
  border-color: var(--chili);
  transform: translateY(-1px);
}
.cart-badge {
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: var(--chili);
  color: #fff;
  font-size: 11px;
  line-height: 18px;
  text-align: center;
}
.phone {
  font-size: 13px;
  color: var(--ink-2);
  letter-spacing: 0.02em;
}
.menu-toggle {
  display: none;
  flex-direction: column;
  gap: 4px;
  padding: 8px;
}
.menu-toggle span {
  width: 18px;
  height: 2px;
  background: var(--ink);
  border-radius: 2px;
}

@media (max-width: 860px) {
  .phone {
    display: none;
  }
  .menu-toggle {
    display: flex;
  }
  .nav {
    position: absolute;
    top: var(--header-h);
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 0;
    padding: 8px 5vw 16px;
    background: var(--paper);
    border-bottom: 1px solid var(--line);
    display: none;
  }
  .nav.is-open {
    display: flex;
  }
  .nav-link {
    padding: 12px 6px;
    border-radius: 0;
    border-bottom: 1px dashed var(--line);
  }
  .nav-link.router-link-exact-active::after {
    display: none;
  }
}
</style>
