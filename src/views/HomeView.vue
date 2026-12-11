<script setup>
import { RouterLink } from 'vue-router'
import DishCard from '../components/DishCard.vue'
import { dishes, signatureDishes } from '../data/dishes'

const heroDish = dishes[0]
const storyImage = dishes.find((d) => d.id === 'huiguorou').image

const stats = [
  { value: '12', unit: '年', label: '只做川味家常菜' },
  { value: '12', unit: '道', label: '菜单上的看家本领' },
  { value: '4.9', unit: '分', label: '本地食客平均评分' }
]

const features = [
  { title: '每日现炒', desc: '所有热菜现点现炒，拒绝提前预制，出锅即上桌。' },
  { title: '本地食材', desc: '花椒、豆瓣、二荆条固定从川内老作坊拿货，味道不走样。' },
  { title: '明档厨房', desc: '灶台对客开放，火候和用油看得见。' }
]

const reviews = [
  {
    name: '阿 岚',
    tag: '本地食客',
    text: '水煮鱼的鱼片是真的嫩，花椒味很正，不是那种只有辣没有香的。两个人点一份鱼加一个素菜刚好。',
    score: '★★★★★'
  },
  {
    name: '陈同学',
    tag: '带朋友来过 3 次',
    text: '店里位置不多，饭点要等一会儿。红糖糍粑必点，外壳脆的，红糖不齁。',
    score: '★★★★★'
  },
  {
    name: '老 周',
    tag: '每周来一次',
    text: '回锅肉炒得地道，肉片有灯盏窝，蒜苗断生不塌。下饭程度：两碗起步。',
    score: '★★★★☆'
  }
]
</script>

<template>
  <div class="home">
    <!-- 首屏 -->
    <section class="hero">
      <div class="container hero-inner">
        <div class="hero-copy">
          <span class="eyebrow">川味家常菜 · 南充老店</span>
          <h1 class="hero-title">
            一勺江湖<br />
            <em>烟火气</em>
          </h1>
          <p class="hero-desc">
            拾味小馆开在滨江中路的老巷子里，只做十二道川味家常菜。
            花椒从汉源来，豆瓣从郫县来，火候交给灶台前那口用了七年的铁锅。
          </p>

          <div class="hero-actions">
            <RouterLink to="/menu" class="btn btn--primary">看看菜单</RouterLink>
            <RouterLink to="/about" class="btn btn--ghost">小馆故事</RouterLink>
          </div>

          <dl class="stats">
            <div v-for="item in stats" :key="item.label" class="stat">
              <dt>
                <span class="stat-value">{{ item.value }}</span>
                <span class="stat-unit">{{ item.unit }}</span>
              </dt>
              <dd>{{ item.label }}</dd>
            </div>
          </dl>
        </div>

        <div class="hero-media">
          <div class="frame">
            <img :src="heroDish.image" :alt="heroDish.name" />
          </div>
          <div class="floating-card">
            <span class="dot"></span>
            <div>
              <strong>今日现炒</strong>
              <span>招牌水煮鱼 · ¥{{ heroDish.price }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 招牌推荐 -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Signature</span>
            <h2 class="section-title">来了都点的四道</h2>
            <p class="section-desc">
              从点单率最高的菜里挑出四道，第一次来照着点不会出错。
            </p>
          </div>
          <RouterLink to="/menu" class="more-link">全部菜单 →</RouterLink>
        </div>

        <div class="dish-grid">
          <DishCard v-for="dish in signatureDishes" :key="dish.id" :dish="dish" />
        </div>
      </div>
    </section>

    <!-- 品牌故事 -->
    <section class="section story">
      <div class="container story-inner">
        <div class="story-media">
          <img :src="storyImage" alt="蒜苗回锅肉" />
        </div>
        <div class="story-copy">
          <span class="eyebrow">Our Kitchen</span>
          <h2 class="section-title">把家常菜做得像家里的味道</h2>
          <p class="section-desc">
            2014 年开业时只有六张桌子，菜单上写着十道菜。
            十二年过去，桌子加到了十四张，菜还是那几道——我们相信，
            一家小馆子的体面，是把同一道菜重复做好一万次。
          </p>

          <ul class="feature-list">
            <li v-for="item in features" :key="item.title">
              <h3>{{ item.title }}</h3>
              <p>{{ item.desc }}</p>
            </li>
          </ul>

          <RouterLink to="/about" class="text-link">读完整的故事 →</RouterLink>
        </div>
      </div>
    </section>

    <!-- 顾客评价 -->
    <section class="section reviews">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">Reviews</span>
            <h2 class="section-title">食客怎么说</h2>
          </div>
        </div>

        <div class="review-grid">
          <figure v-for="review in reviews" :key="review.name" class="review-card">
            <span class="score">{{ review.score }}</span>
            <blockquote>{{ review.text }}</blockquote>
            <figcaption>
              <span class="avatar">{{ review.name.slice(0, 1) }}</span>
              <span>
                <strong>{{ review.name }}</strong>
                <em>{{ review.tag }}</em>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- 到店信息 -->
    <section class="section cta-section">
      <div class="container cta">
        <div class="cta-copy">
          <span class="eyebrow">Visit Us</span>
          <h2 class="section-title">今晚来吃点什么？</h2>
          <p class="section-desc">
            南充市顺庆区滨江中路 88 号（老码头对面）<br />
            午市 11:00 — 14:00 · 晚市 17:00 — 22:00
          </p>
        </div>
        <div class="cta-actions">
          <a class="btn btn--primary" href="tel:0817-8888666">电话订座 0817-8888666</a>
          <RouterLink to="/menu" class="btn btn--ghost">先看看菜单</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ---------- 首屏 ---------- */
.hero {
  position: relative;
  padding: clamp(40px, 7vw, 84px) 0 clamp(32px, 5vw, 64px);
  overflow: hidden;
}
.hero::before {
  content: '';
  position: absolute;
  top: -180px;
  right: -140px;
  width: 520px;
  height: 520px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(192, 57, 43, 0.14), transparent 68%);
  pointer-events: none;
}
.hero-inner {
  position: relative;
  display: grid;
  grid-template-columns: 1.02fr 0.98fr;
  gap: clamp(32px, 5vw, 64px);
  align-items: center;
}
.hero-title {
  margin-top: 18px;
  font-size: clamp(42px, 6vw, 78px);
  line-height: 1.1;
  letter-spacing: 0.02em;
}
.hero-title em {
  font-style: normal;
  color: var(--chili);
  position: relative;
}
.hero-title em::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 6px;
  height: 10px;
  background: rgba(198, 154, 75, 0.35);
  z-index: -1;
}
.hero-desc {
  margin-top: 22px;
  max-width: 46ch;
  font-size: 15px;
  line-height: 2;
  color: var(--ink-2);
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
}

.stats {
  display: flex;
  gap: clamp(20px, 4vw, 46px);
  margin: 40px 0 0;
  padding-top: 26px;
  border-top: 1px solid var(--line);
}
.stat dt {
  display: flex;
  align-items: baseline;
  gap: 2px;
  color: var(--ink);
}
.stat-value {
  font-family: var(--serif);
  font-size: 32px;
  font-weight: 700;
}
.stat-unit {
  font-size: 12px;
  color: var(--ink-3);
}
.stat dd {
  margin: 4px 0 0;
  font-size: 12px;
  color: var(--ink-3);
}

.hero-media {
  position: relative;
}
.frame {
  position: relative;
  border-radius: 26px;
  overflow: hidden;
  aspect-ratio: 4 / 4.4;
  box-shadow: var(--shadow-md);
}
.frame::after {
  content: '';
  position: absolute;
  inset: 14px;
  border: 1px solid rgba(255, 255, 255, 0.42);
  border-radius: 18px;
  pointer-events: none;
}
.frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.floating-card {
  position: absolute;
  left: -18px;
  bottom: 26px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  background: rgba(255, 255, 255, 0.94);
  border-radius: 14px;
  box-shadow: var(--shadow-md);
  backdrop-filter: blur(8px);
}
.floating-card .dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #38a169;
  box-shadow: 0 0 0 4px rgba(56, 161, 105, 0.18);
}
.floating-card div {
  display: flex;
  flex-direction: column;
  line-height: 1.4;
}
.floating-card strong {
  font-size: 13px;
}
.floating-card span {
  font-size: 11px;
  color: var(--ink-3);
}

/* ---------- 招牌推荐 ---------- */
.more-link {
  font-size: 13px;
  color: var(--chili);
  white-space: nowrap;
}
.more-link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.dish-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
}

/* ---------- 品牌故事 ---------- */
.story {
  background: linear-gradient(180deg, rgba(242, 231, 216, 0.55), rgba(242, 231, 216, 0.2));
}
.story-inner {
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: clamp(28px, 5vw, 64px);
  align-items: center;
}
.story-media img {
  width: 100%;
  aspect-ratio: 4 / 3.2;
  object-fit: cover;
  border-radius: 22px;
  box-shadow: var(--shadow-md);
}
.feature-list {
  list-style: none;
  margin: 28px 0 0;
  display: grid;
  gap: 16px;
}
.feature-list li {
  padding-left: 18px;
  border-left: 2px solid var(--chili);
}
.feature-list h3 {
  font-family: var(--sans);
  font-size: 14px;
  margin-bottom: 4px;
}
.feature-list p {
  font-size: 13px;
  line-height: 1.8;
  color: var(--ink-2);
}
.text-link {
  display: inline-block;
  margin-top: 26px;
  font-size: 13px;
  color: var(--chili);
  border-bottom: 1px solid currentColor;
  padding-bottom: 2px;
}

/* ---------- 评价 ---------- */
.review-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}
.review-card {
  margin: 0;
  padding: 26px;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-shadow: var(--shadow-sm);
}
.score {
  font-size: 12px;
  color: var(--gold);
  letter-spacing: 2px;
}
.review-card blockquote {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.95;
  color: var(--ink-2);
}
.review-card figcaption {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px dashed var(--line);
}
.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(192, 57, 43, 0.1);
  color: var(--chili);
  font-family: var(--serif);
  font-size: 15px;
}
.review-card figcaption strong {
  display: block;
  font-size: 13px;
}
.review-card figcaption em {
  font-style: normal;
  font-size: 11px;
  color: var(--ink-3);
}

/* ---------- 到店 ---------- */
.cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  padding: clamp(30px, 4vw, 52px);
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 26px;
  box-shadow: var(--shadow-sm);
  flex-wrap: wrap;
}
.cta-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

@media (max-width: 980px) {
  .hero-inner,
  .story-inner {
    grid-template-columns: 1fr;
  }
  .hero-media {
    order: -1;
    max-width: 460px;
  }
  .frame {
    aspect-ratio: 4 / 3.1;
  }
  .dish-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .review-grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 600px) {
  .dish-grid {
    grid-template-columns: 1fr;
  }
  .stats {
    gap: 22px;
  }
  .stat-value {
    font-size: 26px;
  }
  .floating-card {
    left: 8px;
    bottom: 12px;
  }
}
</style>
