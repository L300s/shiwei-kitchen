import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { dishes } from '../data/dishes'

const STORAGE_KEY = 'shiwei-cart'

/**
 * 购物车状态管理
 * items 只存 { id, qty }，菜品信息按 id 从 mock 数据里查，避免数据冗余
 */
export const useCartStore = defineStore('cart', () => {
  const items = ref(loadFromStorage())

  function loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      const parsed = raw ? JSON.parse(raw) : []
      return Array.isArray(parsed) ? parsed : []
    } catch (e) {
      return []
    }
  }

  watch(
    items,
    (val) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
      } catch (e) {
        /* 忽略隐私模式下写入失败 */
      }
    },
    { deep: true }
  )

  /** 购物车明细（带上菜品完整信息） */
  const detailed = computed(() =>
    items.value
      .map((item) => {
        const dish = dishes.find((d) => d.id === item.id)
        return dish ? { ...dish, qty: item.qty } : null
      })
      .filter(Boolean)
  )

  const totalCount = computed(() => items.value.reduce((sum, item) => sum + item.qty, 0))
  const totalPrice = computed(() =>
    detailed.value.reduce((sum, item) => sum + item.price * item.qty, 0)
  )
  const isEmpty = computed(() => items.value.length === 0)

  function add(dish, qty = 1) {
    const target = items.value.find((item) => item.id === dish.id)
    if (target) {
      target.qty += qty
    } else {
      items.value.push({ id: dish.id, qty })
    }
  }

  function increase(id) {
    const target = items.value.find((item) => item.id === id)
    if (target) target.qty += 1
  }

  function decrease(id) {
    const target = items.value.find((item) => item.id === id)
    if (!target) return
    target.qty -= 1
    if (target.qty <= 0) remove(id)
  }

  function remove(id) {
    items.value = items.value.filter((item) => item.id !== id)
  }

  function clear() {
    items.value = []
  }

  return { items, detailed, totalCount, totalPrice, isEmpty, add, increase, decrease, remove, clear }
})
