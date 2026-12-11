<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <div class="footer-logo">拾味小馆</div>
        <p class="footer-slogan">一勺江湖烟火气，十二道看家菜。</p>
      </div>

      <div class="footer-col">
        <h4>到店</h4>
        <p>南充市顺庆区滨江中路 88 号</p>
        <p>11:00 — 14:00 / 17:00 — 22:00</p>
      </div>

      <div class="footer-col">
        <h4>联系</h4>
        <p>电话 0817-8888666</p>
        <p>邮箱 hi@shiwei-kitchen.demo</p>
      </div>

      <div class="footer-col">
        <h4>说明</h4>
        <p>本站为 Web 前端课程作业</p>
        <p>数据与图片仅用于演示</p>
      </div>
    </div>

    <div class="container footer-bottom">
      <span>© {{ year }} 拾味小馆 · 课程作业演示项目</span>
      <span>Vue 3 + Vite + Pinia + Vue Router</span>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: 60px;
  padding: 64px 0 28px;
  background: #241a13;
  color: rgba(255, 255, 255, 0.72);
}
.footer-inner {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1fr;
  gap: 32px;
  padding-bottom: 40px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}
.footer-logo {
  font-family: var(--serif);
  font-size: 22px;
  color: #fff;
  margin-bottom: 10px;
}
.footer-slogan {
  font-size: 13px;
  line-height: 1.9;
  color: rgba(255, 255, 255, 0.55);
}
.footer-col h4 {
  font-family: var(--sans);
  font-size: 12px;
  letter-spacing: 0.18em;
  color: var(--gold);
  margin-bottom: 14px;
}
.footer-col p {
  font-size: 13px;
  line-height: 1.9;
  margin: 0;
}
.footer-bottom {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-top: 22px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.42);
  flex-wrap: wrap;
}

@media (max-width: 760px) {
  .footer-inner {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
