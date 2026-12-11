<script setup>
import { computed } from 'vue'
import { useCartStore } from '../stores/cart'
import { openDish, showToast } from '../composables/useUi'

const props = defineProps({
  dish: { type: Object, required: true }
})

const cart = useCartStore()
const spicyLabel = computed(() => ['不辣', '微辣', '中辣', '特辣'][props.dish.spicy] ?? '不辣')

function addToCart() {
  cart.add(props.dish)
  showToast(`已加入购物车 · ${props.dish.name}`)
}
</script>

<template>
  <article class="dish-card" tabindex="0" @click="openDish(dish)" @keyup.enter="openDish(dish)">
    <div class="thumb">
      <img :src="dish.image" :alt="dish.name" loading="lazy" decoding="async" />
      <span v-if="dish.signature" class="ribbon">招牌</span>
      <span class="spicy" :class="{ 'is-none': dish.spicy === 0 }">
        <template v-if="dish.spicy > 0">
          <span v-for="n in dish.spicy" :key="n">🌶</span>
        </template>
        <template v-else>{{ spicyLabel }}</template>
      </span>
    </div>

    <div class="body">
      <div class="title-row">
        <h3 class="name">{{ dish.name }}</h3>
        <span class="rating">★ {{ dish.rating }}</span>
      </div>
      <p class="en">{{ dish.en }}</p>
      <p class="desc">{{ dish.desc }}</p>

      <div class="tags">
        <span v-for="tag in dish.tags" :key="tag" class="tag">{{ tag }}</span>
      </div>

      <div class="footer">
        <div class="price">
          <span class="symbol">¥</span>
          <span class="amount">{{ dish.price }}</span>
          <span v-if="dish.oldPrice" class="old">¥{{ dish.oldPrice }}</span>
        </div>
        <button class="add-btn" type="button" @click.stop="addToCart">加入购物车</button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.dish-card {
  display: flex;
  flex-direction: column;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}
.dish-card:hover {
  transform: translateY(-6px);
  border-color: rgba(192, 57, 43, 0.28);
  box-shadow: var(--shadow-md);
}
.dish-card:focus-visible {
  outline: 2px solid var(--chili);
  outline-offset: 3px;
}

.thumb {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--paper-deep);
}
.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}
.dish-card:hover .thumb img {
  transform: scale(1.05);
}
.ribbon {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--chili);
  color: #fff;
  font-size: 11px;
  letter-spacing: 0.08em;
}
.spicy {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  font-size: 11px;
  letter-spacing: 1px;
  backdrop-filter: blur(4px);
}
.spicy.is-none {
  color: var(--ink-3);
}

.body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px 18px 16px;
  flex: 1;
}
.title-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}
.name {
  font-size: 18px;
}
.rating {
  font-size: 12px;
  color: var(--gold);
  white-space: nowrap;
}
.en {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-3);
}
.desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.75;
  color: var(--ink-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.tag {
  padding: 3px 8px;
  border-radius: 6px;
  background: rgba(198, 154, 75, 0.12);
  color: #8a6a2a;
  font-size: 11px;
}
.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px dashed var(--line);
}
.price {
  display: flex;
  align-items: baseline;
  gap: 2px;
  color: var(--chili);
}
.symbol {
  font-size: 13px;
}
.amount {
  font-family: var(--serif);
  font-size: 24px;
  font-weight: 700;
  line-height: 1;
}
.old {
  margin-left: 6px;
  font-size: 12px;
  color: var(--ink-3);
  text-decoration: line-through;
}
.add-btn {
  padding: 9px 14px;
  border-radius: 10px;
  background: var(--ink);
  color: #fff;
  font-size: 12.5px;
  transition: background 0.2s, transform 0.2s;
}
.add-btn:hover {
  background: var(--chili);
  transform: translateY(-1px);
}
</style>
