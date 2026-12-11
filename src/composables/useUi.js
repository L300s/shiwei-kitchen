import { reactive, ref } from 'vue'

/** 全局轻提示 */
export const toast = reactive({ text: '', visible: false })
let toastTimer = null

export function showToast(text) {
  toast.text = text
  toast.visible = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.visible = false
  }, 1800)
}

/** 菜品详情弹窗 */
export const activeDish = ref(null)
export function openDish(dish) {
  activeDish.value = dish
}
export function closeDish() {
  activeDish.value = null
}

/** 购物车抽屉 */
export const cartOpen = ref(false)
export function openCart() {
  cartOpen.value = true
}
export function closeCart() {
  cartOpen.value = false
}
