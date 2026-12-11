<script setup>
import { RouterLink } from 'vue-router'
import { dishes } from '../data/dishes'

const kitchenImage = dishes.find((d) => d.id === 'gongbao').image

const timeline = [
  { year: '2014', title: '六张桌子的小馆', desc: '在滨江中路的老巷子里开张，菜单只有十道菜，老板兼任厨师。' },
  { year: '2018', title: '搬到老码头对面', desc: '桌子加到十四张，添了明档厨房，客人能看见灶台上的火候。' },
  { year: '2022', title: '拿到本地餐饮口碑奖', desc: '被本地食客评为「最想带外地朋友去的小馆子」。' },
  { year: '2026', title: '还是那十二道菜', desc: '菜单更新过三次，最后留下的仍是最受欢迎的家常味。' }
]

const info = [
  { label: '店铺地址', value: '南充市顺庆区滨江中路 88 号', note: '老码头正对面，巷口有棵黄葛树' },
  { label: '营业时间', value: '11:00 — 14:00 / 17:00 — 22:00', note: '周一午市休息' },
  { label: '订座电话', value: '0817-8888666', note: '四人以上建议提前一天预订' },
  { label: '人均消费', value: '¥55 — ¥80', note: '含一份招牌菜与主食' }
]
</script>

<template>
  <div class="about-page">
    <div class="page-head">
      <div class="container">
        <span class="eyebrow">About</span>
        <h1 class="page-title">关于拾味小馆</h1>
        <p class="page-desc">
          我们不打算把川菜做得更花哨，只希望把「家常」两个字守住：
          火要够大，油要够香，分量要对得起价格。
        </p>
      </div>
    </div>

    <section class="container story-block">
      <div class="story-text">
        <h2>一家只做十二道菜的小馆子</h2>
        <p>
          老板是南充本地人，早年在成都的馆子里学了七年灶。
          2014 年回到南充，在滨江中路租下一间二十来平的门面，
          把学到的十道菜写在黑板上，就算开业了。
        </p>
        <p>
          这些年我们拒绝过加盟，也没有做外卖平台上的折扣套餐。
          原因很简单：一份水煮鱼从杀鱼到泼油要十七分钟，
          打包盒里焖二十分钟，就不是那个味道了。
        </p>
        <p>
          如果你第一次来，建议点一份招牌水煮鱼、一份蒜苗回锅肉，
          再配两块红糖糍粑解辣。人少的话，这两个菜就够了。
        </p>
        <RouterLink to="/menu" class="btn btn--primary">去看看菜单</RouterLink>
      </div>

      <div class="story-image">
        <img :src="kitchenImage" alt="灶台上的宫保鸡丁" />
        <span class="caption">灶台前的第 12 年</span>
      </div>
    </section>

    <section class="container timeline-block">
      <span class="eyebrow">Timeline</span>
      <h2 class="section-title">十二年，四件事</h2>

      <ol class="timeline">
        <li v-for="item in timeline" :key="item.year">
          <span class="year">{{ item.year }}</span>
          <div class="tl-body">
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </div>
        </li>
      </ol>
    </section>

    <section class="container info-block">
      <span class="eyebrow">Visit</span>
      <h2 class="section-title">到店信息</h2>

      <div class="info-grid">
        <div v-for="item in info" :key="item.label" class="info-card">
          <span class="info-label">{{ item.label }}</span>
          <strong>{{ item.value }}</strong>
          <span class="info-note">{{ item.note }}</span>
        </div>
      </div>
    </section>

    <section class="container chef-block">
      <div class="chef-card">
        <span class="chef-mark">灶</span>
        <div>
          <h3>主厨 · 老陈</h3>
          <p>
            二十三年灶龄，最拿手的是水煮鱼和回锅肉。
            他的规矩是：鱼片必须现片，回锅肉必须煸出灯盏窝，火小了宁可不做。
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-page {
  padding-bottom: 30px;
}
.page-head {
  padding: clamp(38px, 5vw, 64px) 0 26px;
}
.page-title {
  margin-top: 12px;
  font-size: clamp(32px, 4.6vw, 52px);
}
.page-desc {
  margin-top: 14px;
  max-width: 56ch;
  font-size: 14px;
  line-height: 1.95;
  color: var(--ink-2);
}

.story-block {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: clamp(28px, 4vw, 56px);
  align-items: center;
  padding: 26px 0 34px;
}
.story-text h2 {
  font-size: clamp(22px, 2.6vw, 30px);
  margin-bottom: 16px;
}
.story-text p {
  font-size: 14px;
  line-height: 2;
  color: var(--ink-2);
  margin-bottom: 14px;
}
.story-text .btn {
  margin-top: 10px;
}
.story-image {
  position: relative;
  border-radius: 22px;
  overflow: hidden;
  box-shadow: var(--shadow-md);
}
.story-image img {
  width: 100%;
  aspect-ratio: 4 / 3.4;
  object-fit: cover;
}
.caption {
  position: absolute;
  left: 16px;
  bottom: 16px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.9);
  font-size: 11px;
  color: var(--ink-2);
  letter-spacing: 0.06em;
}

.timeline-block {
  padding: 56px 0 38px;
}
.timeline {
  list-style: none;
  margin: 34px 0 0;
  display: grid;
  gap: 0;
  border-left: 1px solid var(--line);
  padding-left: 26px;
}
.timeline li {
  position: relative;
  padding: 0 0 30px;
}
.timeline li::before {
  content: '';
  position: absolute;
  left: -32px;
  top: 7px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--paper);
  border: 2px solid var(--chili);
}
.year {
  font-family: var(--serif);
  font-size: 13px;
  color: var(--chili);
  letter-spacing: 0.08em;
}
.tl-body h3 {
  font-family: var(--sans);
  font-size: 15px;
  margin: 6px 0 4px;
}
.tl-body p {
  font-size: 13px;
  line-height: 1.9;
  color: var(--ink-2);
  max-width: 62ch;
}

.info-block {
  padding: 26px 0 30px;
}
.info-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  margin-top: 26px;
}
.info-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 22px;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
}
.info-label {
  font-size: 11px;
  letter-spacing: 0.16em;
  color: var(--gold);
}
.info-card strong {
  font-size: 14px;
  line-height: 1.5;
}
.info-note {
  font-size: 12px;
  color: var(--ink-3);
  line-height: 1.7;
}

.chef-block {
  padding: 20px 0 40px;
}
.chef-card {
  display: flex;
  gap: 22px;
  align-items: center;
  padding: clamp(24px, 3vw, 36px);
  border-radius: 24px;
  background: #241a13;
  color: rgba(255, 255, 255, 0.78);
}
.chef-mark {
  flex-shrink: 0;
  width: 64px;
  height: 64px;
  display: grid;
  place-items: center;
  border-radius: 18px;
  background: var(--chili);
  color: #fff;
  font-family: var(--serif);
  font-size: 28px;
}
.chef-card h3 {
  font-size: 18px;
  color: #fff;
  margin-bottom: 8px;
}
.chef-card p {
  font-size: 13px;
  line-height: 1.95;
  max-width: 70ch;
}

@media (max-width: 960px) {
  .story-block {
    grid-template-columns: 1fr;
  }
  .info-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 560px) {
  .info-grid {
    grid-template-columns: 1fr;
  }
  .chef-card {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
