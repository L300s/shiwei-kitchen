<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { cartOpen, closeCart, showToast } from '../composables/useUi'

const cart = useCartStore()
const router = useRouter()

function goMenu() {
  closeCart()
  router.push('/menu')
}

function checkout() {
  showToast('课程作业演示：未接入真实支付流程')
}

function clearAll() {
  cart.clear()
  showToast('购物车已清空')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="cartOpen" class="drawer-mask" @click.self="closeCart">
        <aside class="drawer">
          <header class="drawer-head">
            <div>
              <h3>我的点单</h3>
              <p>共 {{ cart.totalCount }} 份菜品</p>
            </div>
            <button class="close" type="button" aria-label="关闭购物车" @click="closeCart">✕</button>
          </header>

          <div v-if="cart.isEmpty" class="empty">
            <span class="empty-icon">🍽️</span>
            <p>购物车还是空的</p>
            <button class="link" type="button" @click="goMenu">去看看菜单 →</button>
          </div>

          <template v-else>
            <ul class="list">
              <li v-for="item in cart.detailed" :key="item.id" class="item">
                <img :src="item.image" :alt="item.name" />
                <div class="info">
                  <div class="row">
                    <span class="name">{{ item.name }}</span>
                    <button class="remove" type="button" @click="cart.remove(item.id)">删除</button>
                  </div>
                  <span class="meta">{{ item.category }} · {{ item.spicy > 0 ? '辣' : '不辣' }}</span>
                  <div class="row bottom">
                    <span class="price">¥{{ item.price }}</span>
                    <div class="stepper">
                      <button type="button" aria-label="减少" @click="cart.decrease(item.id)">−</button>
                      <span>{{ item.qty }}</span>
                      <button type="button" aria-label="增加" @click="cart.increase(item.id)">＋</button>
                    </div>
                  </div>
                </div>
              </li>
            </ul>

            <footer class="drawer-foot">
              <div class="total">
                <span>合计</span>
                <strong>¥{{ cart.totalPrice }}</strong>
              </div>
              <div class="foot-actions">
                <button class="ghost" type="button" @click="clearAll">清空</button>
                <button class="primary" type="button" @click="checkout">去结算</button>
              </div>
            </footer>
          </template>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-mask {
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(24, 16, 11, 0.45);
  backdrop-filter: blur(3px);
}
.drawer {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(400px, 92vw);
  display: flex;
  flex-direction: column;
  background: var(--paper);
  box-shadow: -30px 0 60px -30px rgba(0, 0, 0, 0.5);
}
.drawer-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 26px 24px 18px;
  border-bottom: 1px solid var(--line);
}
.drawer-head h3 {
  font-size: 20px;
}
.drawer-head p {
  margin: 6px 0 0;
  font-size: 12px;
  color: var(--ink-3);
}
.close {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(36, 26, 19, 0.06);
  font-size: 13px;
}
.close:hover {
  background: rgba(36, 26, 19, 0.12);
}

.empty {
  flex: 1;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 10px;
  color: var(--ink-3);
  font-size: 13px;
}
.empty-icon {
  font-size: 40px;
}
.link {
  color: var(--chili);
  font-size: 13px;
}

.list {
  list-style: none;
  margin: 0;
  padding: 8px 24px;
  flex: 1;
  overflow-y: auto;
}
.item {
  display: flex;
  gap: 14px;
  padding: 16px 0;
  border-bottom: 1px dashed var(--line);
}
.item img {
  width: 76px;
  height: 76px;
  border-radius: 12px;
  object-fit: cover;
  flex-shrink: 0;
}
.info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.name {
  font-size: 14px;
  font-weight: 500;
}
.remove {
  font-size: 11px;
  color: var(--ink-3);
}
.remove:hover {
  color: var(--chili);
}
.meta {
  font-size: 11px;
  color: var(--ink-3);
}
.bottom {
  margin-top: auto;
}
.price {
  font-family: var(--serif);
  font-size: 17px;
  color: var(--chili);
}
.stepper {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}
.stepper button {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: #fff;
  line-height: 1;
}
.stepper button:hover {
  border-color: var(--chili);
  color: var(--chili);
}

.drawer-foot {
  padding: 18px 24px 24px;
  border-top: 1px solid var(--line);
  background: #fff;
}
.total {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  font-size: 13px;
  color: var(--ink-2);
}
.total strong {
  font-family: var(--serif);
  font-size: 26px;
  color: var(--chili);
}
.foot-actions {
  display: flex;
  gap: 10px;
  margin-top: 14px;
}
.ghost,
.primary {
  padding: 12px 0;
  border-radius: 12px;
  font-size: 13.5px;
  flex: 1;
}
.ghost {
  border: 1px solid var(--line);
  background: #fff;
  color: var(--ink-2);
}
.ghost:hover {
  border-color: var(--ink-3);
}
.primary {
  background: var(--chili);
  color: #fff;
  flex: 2;
}
.primary:hover {
  background: var(--chili-deep);
}

.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.24s ease;
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-active .drawer {
  transition: transform 0.32s cubic-bezier(0.2, 0.9, 0.3, 1);
}
.drawer-enter-from .drawer {
  transform: translateX(100%);
}
</style>
