<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useCartStore } from '../stores/cart'
import { activeDish, closeDish, showToast } from '../composables/useUi'

const cart = useCartStore()
const qty = ref(1)
const spicyLabel = computed(() => ['不辣', '微辣', '中辣', '特辣'][activeDish.value?.spicy ?? 0])

watch(activeDish, (dish) => {
  if (dish) qty.value = 1
})

function addToCart() {
  if (!activeDish.value) return
  cart.add(activeDish.value, qty.value)
  showToast(`已加入购物车 · ${activeDish.value.name} × ${qty.value}`)
  closeDish()
}

function onKeydown(event) {
  if (event.key === 'Escape' && activeDish.value) closeDish()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="activeDish" class="modal-mask" @click.self="closeDish">
        <div class="modal-card" role="dialog" aria-modal="true">
          <button class="close" type="button" aria-label="关闭" @click="closeDish">✕</button>

          <div class="modal-media">
            <img :src="activeDish.image" :alt="activeDish.name" />
          </div>

          <div class="modal-body">
            <span class="kicker">{{ activeDish.category }} · {{ spicyLabel }}</span>
            <h2 class="title">{{ activeDish.name }}</h2>
            <p class="en">{{ activeDish.en }}</p>

            <div class="meta">
              <span>★ {{ activeDish.rating }}</span>
              <span>月售 {{ activeDish.sold }}</span>
              <span v-if="activeDish.signature" class="signature">本店招牌</span>
            </div>

            <p class="desc">{{ activeDish.desc }}</p>

            <div class="ingredients">
              <h4>主要食材</h4>
              <div class="ing-list">
                <span v-for="item in activeDish.ingredients" :key="item">{{ item }}</span>
              </div>
            </div>

            <div class="modal-footer">
              <div class="price">
                <span class="symbol">¥</span>
                <span class="amount">{{ activeDish.price }}</span>
                <span v-if="activeDish.oldPrice" class="old">¥{{ activeDish.oldPrice }}</span>
              </div>

              <div class="stepper">
                <button type="button" aria-label="减少" @click="qty > 1 && (qty -= 1)">−</button>
                <span>{{ qty }}</span>
                <button type="button" aria-label="增加" @click="qty += 1">＋</button>
              </div>

              <button class="primary" type="button" @click="addToCart">加入购物车</button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-mask {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgba(24, 16, 11, 0.55);
  backdrop-filter: blur(6px);
}
.modal-card {
  position: relative;
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  width: min(920px, 100%);
  max-height: 86vh;
  overflow: auto;
  background: var(--paper);
  border-radius: 22px;
  box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.6);
}
.close {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 2;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  font-size: 13px;
  color: var(--ink-2);
}
.close:hover {
  background: #fff;
  color: var(--chili);
}
.modal-media {
  min-height: 320px;
}
.modal-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.modal-body {
  padding: 34px 32px 28px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.kicker {
  font-size: 11px;
  letter-spacing: 0.18em;
  color: var(--chili);
}
.title {
  font-size: 28px;
}
.en {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-3);
}
.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 12px;
  color: var(--ink-2);
}
.signature {
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(192, 57, 43, 0.1);
  color: var(--chili);
}
.desc {
  margin: 4px 0 0;
  font-size: 13.5px;
  line-height: 1.9;
  color: var(--ink-2);
}
.ingredients h4 {
  font-family: var(--sans);
  font-size: 12px;
  letter-spacing: 0.14em;
  color: var(--ink-3);
  margin: 8px 0 8px;
}
.ing-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.ing-list span {
  padding: 5px 10px;
  border-radius: 8px;
  background: rgba(36, 26, 19, 0.05);
  font-size: 12px;
  color: var(--ink-2);
}
.modal-footer {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: auto;
  padding-top: 18px;
  border-top: 1px dashed var(--line);
  flex-wrap: wrap;
}
.price {
  display: flex;
  align-items: baseline;
  gap: 2px;
  color: var(--chili);
}
.symbol {
  font-size: 14px;
}
.amount {
  font-family: var(--serif);
  font-size: 30px;
  font-weight: 700;
  line-height: 1;
}
.old {
  margin-left: 6px;
  font-size: 13px;
  color: var(--ink-3);
  text-decoration: line-through;
}
.stepper {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 4px 8px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: #fff;
  font-size: 13px;
}
.stepper button {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(36, 26, 19, 0.06);
  line-height: 1;
}
.stepper button:hover {
  background: var(--chili);
  color: #fff;
}
.primary {
  margin-left: auto;
  padding: 11px 22px;
  border-radius: 12px;
  background: var(--chili);
  color: #fff;
  font-size: 13.5px;
  transition: background 0.2s, transform 0.2s;
}
.primary:hover {
  background: var(--chili-deep);
  transform: translateY(-1px);
}
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.22s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-active .modal-card {
  transition: transform 0.28s cubic-bezier(0.2, 0.9, 0.3, 1);
}
.modal-enter-from .modal-card {
  transform: translateY(18px) scale(0.98);
}

@media (max-width: 780px) {
  .modal-card {
    grid-template-columns: 1fr;
    max-height: 90vh;
  }
  .modal-media {
    min-height: 220px;
    max-height: 240px;
  }
  .modal-body {
    padding: 24px 20px 20px;
  }
  .primary {
    margin-left: 0;
    width: 100%;
  }
}
</style>
