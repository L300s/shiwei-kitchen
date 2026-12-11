<script setup>
import { computed, ref } from 'vue'
import DishCard from '../components/DishCard.vue'
import { categories, dishes } from '../data/dishes'

const activeCategory = ref('全部')
const keyword = ref('')
const sortBy = ref('recommend')

const sortOptions = [
  { value: 'recommend', label: '综合推荐' },
  { value: 'price-asc', label: '价格从低到高' },
  { value: 'price-desc', label: '价格从高到低' },
  { value: 'rating', label: '评分最高' }
]

const filtered = computed(() => {
  const key = keyword.value.trim().toLowerCase()

  let list = dishes.filter((dish) => activeCategory.value === '全部' || dish.category === activeCategory.value)

  if (key) {
    list = list.filter((dish) =>
      [dish.name, dish.en, dish.desc, ...dish.tags].join(' ').toLowerCase().includes(key)
    )
  }

  const sorted = [...list]
  switch (sortBy.value) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating)
      break
    default:
      // 综合推荐：按菜单排定的顺序（招牌菜在前，主食甜品在后）
      sorted.sort((a, b) => dishes.indexOf(a) - dishes.indexOf(b))
  }
  return sorted
})

function resetFilters() {
  activeCategory.value = '全部'
  keyword.value = ''
  sortBy.value = 'recommend'
}
</script>

<template>
  <div class="menu-page">
    <div class="page-head">
      <div class="container">
        <span class="eyebrow">Menu</span>
        <h1 class="page-title">全部菜单</h1>
        <p class="page-desc">
          十二道看家菜，按热菜、汤羹、主食和甜品饮品分类。辣度从「不辣」到「特辣」，
          不吃辣的朋友也有得选。
        </p>
      </div>
    </div>

    <div class="container">
      <!-- 筛选工具栏 -->
      <div class="toolbar">
        <div class="search">
          <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.7" />
            <path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
          </svg>
          <input v-model="keyword" type="search" placeholder="搜索菜名、口味、食材…" />
          <button v-if="keyword" type="button" class="clear" @click="keyword = ''">✕</button>
        </div>

        <div class="cats">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="cat"
            :class="{ 'is-active': activeCategory === cat }"
            @click="activeCategory = cat"
          >
            {{ cat }}
          </button>
        </div>

        <label class="sort">
          <span>排序</span>
          <select v-model="sortBy">
            <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">
              {{ opt.label }}
            </option>
          </select>
        </label>
      </div>

      <div class="result-bar">
        <span>共 {{ filtered.length }} 道菜</span>
        <span v-if="activeCategory !== '全部' || keyword" class="filters">
          {{ activeCategory !== '全部' ? activeCategory : '' }}
          {{ keyword ? `“${keyword}”` : '' }}
          <button type="button" @click="resetFilters">清除筛选</button>
        </span>
      </div>

      <!-- 菜品列表 -->
      <div v-if="filtered.length" class="dish-grid">
        <DishCard v-for="dish in filtered" :key="dish.id" :dish="dish" />
      </div>

      <div v-else class="empty">
        <span class="empty-icon">🥢</span>
        <p>没有找到匹配的菜品</p>
        <button type="button" class="btn btn--ghost" @click="resetFilters">重置筛选条件</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.menu-page {
  padding-bottom: 40px;
}
.page-head {
  padding: clamp(38px, 5vw, 64px) 0 28px;
}
.page-title {
  margin-top: 12px;
  font-size: clamp(32px, 4.6vw, 52px);
}
.page-desc {
  margin-top: 14px;
  max-width: 58ch;
  font-size: 14px;
  line-height: 1.95;
  color: var(--ink-2);
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  padding: 16px 18px;
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid var(--line);
  border-radius: 18px;
  backdrop-filter: blur(8px);
}
.search {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 220px;
  padding: 9px 14px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: #fff;
  color: var(--ink-3);
}
.search input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 13px;
  color: var(--ink);
}
.search input::placeholder {
  color: var(--ink-3);
}
.clear {
  font-size: 11px;
  color: var(--ink-3);
}
.clear:hover {
  color: var(--chili);
}

.cats {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.cat {
  padding: 8px 15px;
  border-radius: 999px;
  font-size: 13px;
  color: var(--ink-2);
  border: 1px solid transparent;
  transition: all 0.2s ease;
}
.cat:hover {
  background: rgba(36, 26, 19, 0.05);
}
.cat.is-active {
  background: var(--ink);
  color: #fff;
}

.sort {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--ink-3);
}
.sort select {
  padding: 8px 10px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: #fff;
  font-size: 12.5px;
  color: var(--ink);
  font-family: var(--sans);
  outline: none;
}

.result-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 22px 2px 18px;
  font-size: 12.5px;
  color: var(--ink-3);
  flex-wrap: wrap;
}
.filters {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.filters button {
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(192, 57, 43, 0.08);
  color: var(--chili);
  font-size: 11.5px;
}

.dish-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.empty {
  display: grid;
  place-items: center;
  gap: 14px;
  padding: 80px 0 100px;
  color: var(--ink-3);
  font-size: 13.5px;
}
.empty-icon {
  font-size: 42px;
}

@media (max-width: 1080px) {
  .dish-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 820px) {
  .dish-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 560px) {
  .dish-grid {
    grid-template-columns: 1fr;
  }
}
</style>
