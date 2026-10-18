<template>
  <div class="page">

    <!-- ═══════════════════════════════════════
         SEÇÃO 1 — HERO (PRIMEIRA DOBRA)
         ═══════════════════════════════════════ -->
    <section class="hero">
      <div class="hero__overlay"></div>
      <div class="hero__content">
        <!-- Breadcrumb -->
        <p class="hero__breadcrumb reveal">ITAMONTE &nbsp;·&nbsp; MINAS GERAIS &nbsp;·&nbsp; SERRA DA MANTIQUEIRA</p>

        <!-- Título -->
        <h1 class="hero__title reveal">
          <span>Véu da</span>
          <span class="accent">Mantiqueira</span>
        </h1>

        <!-- Divisor -->
        <div class="hero__divider reveal"></div>

        <!-- Subtítulo -->
        <p class="hero__subtitle reveal">
          Guia das cachoeiras sagradas da Mantiqueira.<br>
          Descubra, planeje e mergulhe.
        </p>

        <!-- Indicador de scroll -->
        <div class="hero__scroll" @click="scrollToAtlas">
          <span>DESCER</span>
          <div class="hero__scroll-line"></div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>
      </div>

      <!-- Metadados nos cantos -->
      <div class="hero__meta hero__meta--left">ALT. 1.300–2.100M</div>
      <div class="hero__meta hero__meta--right">22°19'S &nbsp;·&nbsp; 44°86'W</div>
    </section>

    <!-- ═══════════════════════════════════════
         SEÇÃO 2 — ATLAS DAS QUEDAS
         ═══════════════════════════════════════ -->
    <section id="atlas" class="atlas">
      <!-- Label -->
      <div class="atlas__label reveal">
        <span class="atlas__label-line"></span>
        <span>ATLAS DAS QUEDAS</span>
      </div>

      <!-- Título -->
      <h2 class="atlas__title reveal">
        Selecione sua<br>
        <em class="accent">expedição</em>
      </h2>

      <!-- Descrição -->
      <p class="atlas__desc reveal">
        Cada cachoeira possui dados de acesso, dificuldade de trilha e condições climáticas ideais.
      </p>

      <!-- Grid de cards -->
      <div class="atlas__grid">
        <div
          v-for="(ponto, index) in pontos"
          :key="ponto.id"
          class="wcard reveal"
          :style="{ transitionDelay: `${index * 100}ms` }"
          @click="selectCard(ponto)"
        >
          <div class="wcard__img-wrap">
            <img :src="ponto.foto" :alt="ponto.nome" loading="lazy" />
            <div class="wcard__overlay"></div>
            <span class="wcard__badge">{{ ponto.status }}</span>
          </div>
          <div class="wcard__info">
            <p class="wcard__loc">{{ ponto.localizacao }}</p>
            <h3 class="wcard__name">{{ ponto.nome }}</h3>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════════════════════════
         SEÇÃO 3 — PAINEL DE DETALHES RÁPIDOS
         ═══════════════════════════════════════ -->
    <transition name="panel-fade">
      <section v-if="selectedPonto" class="detail" @click.self="selectedPonto = null">
        <div class="detail__inner">
          <!-- Coluna esquerda: Info -->
          <div class="detail__info">
            <button class="detail__close" @click="selectedPonto = null">✕</button>
            <p class="detail__loc">{{ selectedPonto.localizacao }}</p>
            <h2 class="detail__name">{{ selectedPonto.nome }}</h2>

            <div class="detail__grid">
              <div class="detail__cell">
                <span class="detail__cell-icon">$</span>
                <span class="detail__cell-label">ENTRADA</span>
                <span class="detail__cell-value">{{ selectedPonto.entrada }}</span>
              </div>
              <div class="detail__cell">
                <span class="detail__cell-icon">⛰</span>
                <span class="detail__cell-label">TRILHA</span>
                <span class="detail__cell-value">{{ selectedPonto.trilha }}</span>
              </div>
              <div class="detail__cell">
                <span class="detail__cell-label">DIFICULDADE</span>
                <div class="detail__dots">
                  <span
                    v-for="n in 5"
                    :key="n"
                    class="detail__dot"
                    :class="{ filled: n <= selectedPonto.dificuldadeNivel }"
                  ></span>
                </div>
              </div>
              <div class="detail__cell">
                <span class="detail__cell-icon">❄</span>
                <span class="detail__cell-label">CLIMA</span>
                <span class="detail__cell-value">{{ selectedPonto.clima }}</span>
              </div>
            </div>

            <button class="detail__cta" @click="goToDetail(selectedPonto.id)">
              VER DETALHES + MAPA
            </button>
          </div>

          <!-- Coluna direita: Card grande -->
          <div class="detail__card">
            <div class="wcard wcard--large">
              <div class="wcard__img-wrap">
                <img :src="selectedPonto.foto" :alt="selectedPonto.nome" />
                <div class="wcard__overlay"></div>
                <span class="wcard__badge">{{ selectedPonto.status }}</span>
              </div>
              <div class="wcard__info">
                <p class="wcard__loc">{{ selectedPonto.localizacao }}</p>
                <h3 class="wcard__name">{{ selectedPonto.nome }}</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </transition>

    <!-- FOOTER -->
    <footer class="site-footer">
      © 2025 Véu da Mantiqueira · Todos os direitos reservados
    </footer>

  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { usePontoStore } from '@/stores/pontoStore'

const pontoStore = usePontoStore()
const pontos = pontoStore.getAllPontos
const router = useRouter()

const selectedPonto = ref(null)

function selectCard(ponto) {
  selectedPonto.value = ponto
}

function goToDetail(id) {
  router.push({ name: 'DetalhePonto', params: { id } })
}

function scrollToAtlas() {
  document.getElementById('atlas')?.scrollIntoView({ behavior: 'smooth' })
}

// ─── Intersection Observer (scroll fade-in) ───
onMounted(() => {
  nextTick(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            // Only trigger once
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    document.querySelectorAll('.reveal').forEach((el) => {
      observer.observe(el)
    })
  })
})
</script>

<style scoped>
/* ═══════════════════════════════════════
   PAGE
   ═══════════════════════════════════════ */
.page {
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  font-family: var(--font-sans);
}

/* ─── Reveal animation base ─── */
.reveal {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 700ms var(--ease-out), transform 700ms var(--ease-out);
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ═══════════════════════════════════════
   HERO
   ═══════════════════════════════════════ */
.hero {
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background:
    url('@/assets/Serra1.jpg') center center / cover no-repeat;
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(10, 10, 10, 0.35) 0%,
    rgba(10, 10, 10, 0.15) 40%,
    rgba(10, 10, 10, 0.55) 75%,
    rgba(10, 10, 10, 0.92) 100%
  );
  z-index: 1;
}

.hero__content {
  position: relative;
  z-index: 2;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 0 24px;
}

/* Breadcrumb */
.hero__breadcrumb {
  font-family: var(--font-sans);
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 0.35em;
  color: #ffffff;
  text-transform: uppercase;
  background: transparent;
  padding: 0;
  border: none;
  box-shadow: none;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.95), 0 0 20px rgba(0, 0, 0, 0.8);
}

/* Título */
.hero__title {
  font-family: var(--font-serif);
  font-size: clamp(56px, 10vw, 120px);
  font-weight: 400;
  line-height: 0.95;
  color: var(--text);
  display: flex;
  flex-direction: column;
  gap: 0;
}
.hero__title .accent {
  color: var(--accent-light);
  font-style: italic;
}

/* Divisor */
.hero__divider {
  width: 60px;
  height: 1px;
  background: var(--accent);
  margin: 8px 0;
}

/* Subtítulo */
.hero__subtitle {
  font-family: var(--font-sans);
  font-size: 16px;
  font-weight: 300;
  line-height: 1.7;
  color: var(--text-secondary);
  max-width: 420px;
}

/* Scroll indicator */
.hero__scroll {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  margin-top: 32px;
  cursor: pointer;
  animation: bounce 2.5s ease-in-out infinite;
}
.hero__scroll span {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.3em;
  color: var(--text-muted);
}
.hero__scroll-line {
  width: 1px;
  height: 36px;
  background: linear-gradient(to bottom, var(--accent), transparent);
}
.hero__scroll svg {
  color: var(--accent);
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(8px); }
}

/* Meta corners */
.hero__meta {
  position: absolute;
  bottom: 28px;
  z-index: 2;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.2em;
  color: var(--text-muted);
  text-transform: uppercase;
}
.hero__meta--left { left: 32px; }
.hero__meta--right { right: 32px; }

/* ═══════════════════════════════════════
   ATLAS DAS QUEDAS
   ═══════════════════════════════════════ */
.atlas {
  background: var(--bg);
  padding: 100px 40px 80px;
  max-width: 1200px;
  margin: 0 auto;
}

/* Label */
.atlas__label {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}
.atlas__label span:last-child {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.3em;
  color: var(--accent);
  text-transform: uppercase;
}
.atlas__label-line {
  width: 40px;
  height: 1px;
  background: var(--accent);
}

/* Título */
.atlas__title {
  font-family: var(--font-serif);
  font-size: clamp(36px, 5vw, 60px);
  font-weight: 400;
  line-height: 1.1;
  color: var(--text);
  margin-bottom: 16px;
}
.atlas__title em {
  color: var(--accent-light);
  font-style: italic;
}

/* Descrição */
.atlas__desc {
  font-size: 15px;
  font-weight: 300;
  color: var(--text-secondary);
  max-width: 480px;
  line-height: 1.7;
  margin-bottom: 48px;
}

/* Grid */
.atlas__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

/* ═══════════════════════════════════════
   WATERFALL CARD (wcard)
   ═══════════════════════════════════════ */
.wcard {
  position: relative;
  border-radius: var(--radius);
  overflow: hidden;
  cursor: pointer;
  background: var(--bg-card);
  transition: transform 400ms var(--ease-smooth), box-shadow 400ms var(--ease-smooth);
}
.wcard:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
}
.wcard:hover .wcard__img-wrap img {
  transform: scale(1.06);
}

.wcard__img-wrap {
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
}
.wcard__img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 600ms var(--ease-smooth);
}

.wcard__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    transparent 40%,
    rgba(10, 10, 10, 0.85) 100%
  );
  pointer-events: none;
}

.wcard__badge {
  position: absolute;
  top: 14px;
  right: 14px;
  background: rgba(10, 10, 10, 0.65);
  backdrop-filter: blur(8px);
  color: var(--accent);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
  padding: 5px 12px;
  border-radius: 20px;
  border: 1px solid rgba(168, 185, 143, 0.25);
  z-index: 2;
}

.wcard__info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20px;
  z-index: 2;
}
.wcard__loc {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 6px;
}
.wcard__name {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 500;
  color: var(--text);
  line-height: 1.2;
}

/* Large variant for detail panel */
.wcard--large {
  pointer-events: none;
}
.wcard--large .wcard__img-wrap {
  aspect-ratio: 3 / 4;
}
.wcard--large .wcard__name {
  font-size: 26px;
}

/* ═══════════════════════════════════════
   DETAIL PANEL
   ═══════════════════════════════════════ */
.detail {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.detail__inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
}

.detail__info {
  background: var(--bg-glass);
  backdrop-filter: blur(20px);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 36px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
}

.detail__close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(255,255,255,0.08);
  color: var(--text-muted);
  font-size: 14px;
  transition: background 200ms;
}
.detail__close:hover {
  background: rgba(255,255,255,0.15);
  color: var(--text);
}

.detail__loc {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.25em;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 8px;
}
.detail__name {
  font-family: var(--font-serif);
  font-size: 28px;
  font-weight: 500;
  color: var(--text);
  margin-bottom: 28px;
  line-height: 1.2;
}

.detail__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 28px;
}
.detail__cell {
  background: rgba(255,255,255,0.04);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.detail__cell-icon {
  font-size: 14px;
  line-height: 1;
}
.detail__cell-label {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: var(--text-muted);
  text-transform: uppercase;
}
.detail__cell-value {
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
}

.detail__dots {
  display: flex;
  gap: 5px;
  margin-top: 4px;
}
.detail__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.15);
  transition: background 200ms;
}
.detail__dot.filled {
  background: var(--accent);
  border-color: var(--accent);
}

.detail__cta {
  width: 100%;
  padding: 14px;
  background: var(--accent-dark);
  color: var(--bg);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  border-radius: 10px;
  transition: background 200ms, transform 200ms;
}
.detail__cta:hover {
  background: var(--accent);
  transform: translateY(-1px);
}

.detail__card {
  display: flex;
  align-items: stretch;
}
.detail__card .wcard {
  width: 100%;
  border-radius: var(--radius-lg);
}
.detail__card .wcard__img-wrap {
  height: 100%;
  aspect-ratio: auto;
}

/* ─── Panel transition ─── */
.panel-fade-enter-active,
.panel-fade-leave-active {
  transition: opacity 350ms var(--ease-smooth);
}
.panel-fade-enter-active .detail__inner,
.panel-fade-leave-active .detail__inner {
  transition: transform 350ms var(--ease-smooth), opacity 350ms var(--ease-smooth);
}
.panel-fade-enter-from,
.panel-fade-leave-to {
  opacity: 0;
}
.panel-fade-enter-from .detail__inner {
  transform: scale(0.96) translateY(16px);
  opacity: 0;
}
.panel-fade-leave-to .detail__inner {
  transform: scale(0.96) translateY(16px);
  opacity: 0;
}

/* ═══════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════ */
.site-footer {
  background: var(--bg);
  border-top: 1px solid var(--border);
  text-align: center;
  padding: 32px;
  font-size: 12px;
  color: var(--text-muted);
  letter-spacing: 0.05em;
}

/* ═══════════════════════════════════════
   RESPONSIVE
   ═══════════════════════════════════════ */

/* Tablet */
@media (max-width: 1024px) {
  .atlas__grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .detail__inner {
    grid-template-columns: 1fr;
    max-height: 95vh;
    overflow-y: auto;
  }
  .detail__card .wcard__img-wrap {
    aspect-ratio: 16 / 10;
  }
}

/* Mobile */
@media (max-width: 768px) {
  .hero__title {
    font-size: clamp(42px, 12vw, 72px);
  }
  .hero__breadcrumb {
    font-size: 9px;
    letter-spacing: 0.25em;
  }
  .hero__meta {
    display: none;
  }
  .atlas {
    padding: 60px 20px 60px;
  }
  .atlas__grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .atlas__title {
    font-size: 36px;
  }
  .detail {
    padding: 12px;
  }
  .detail__inner {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .detail__info {
    padding: 24px;
  }
  .detail__name {
    font-size: 22px;
  }
  .wcard__name {
    font-size: 18px;
  }
}

/* Small mobile */
@media (max-width: 480px) {
  .hero__subtitle {
    font-size: 14px;
  }
  .atlas__desc {
    font-size: 13px;
  }
}
</style>
