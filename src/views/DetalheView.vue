<template>
  <div class="page">

    <!-- HEADER -->
    <header class="det-header">
      <div class="det-header__logo" @click="$router.push('/')">
        <span class="accent">Véu da</span>&nbsp;Mantiqueira
      </div>
      <button class="det-header__back" @click="$router.push('/')">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
        VOLTAR
      </button>
    </header>

    <div v-if="ponto" class="det-body">

      <!-- Hero -->
      <div class="det-hero">
        <img :src="ponto.foto" :alt="ponto.nome" class="det-hero__img" />
        <div class="det-hero__overlay"></div>
        <div class="det-hero__content">
          <span class="det-hero__badge" :class="`diff-${ponto.dif}`">
            {{ difLabel[ponto.dif] }}
          </span>
          <h1 class="det-hero__title">{{ ponto.nome }}</h1>
          <p class="det-hero__city">📍 {{ ponto.cidade }}</p>
        </div>
      </div>

      <!-- Info grid -->
      <div class="det-info-grid">
        <div class="det-info-card">
          <p class="det-info-label">HORÁRIOS</p>
          <p class="det-info-value">{{ ponto.horarios }}</p>
        </div>
        <div class="det-info-card">
          <p class="det-info-label">PREÇOS</p>
          <p class="det-info-value">{{ ponto.precos }}</p>
        </div>
        <div class="det-info-card">
          <p class="det-info-label">TRILHA</p>
          <p class="det-info-value">{{ ponto.trilha }}</p>
        </div>
        <div class="det-info-card">
          <p class="det-info-label">CLIMA IDEAL</p>
          <p class="det-info-value">{{ ponto.clima }}</p>
        </div>
      </div>

      <!-- Sobre -->
      <div class="det-section">
        <h2>Sobre</h2>
        <p>{{ ponto.descricao }}</p>
      </div>

      <!-- Galeria -->
      <div class="det-section" v-if="ponto.galeria && ponto.galeria.length">
        <h2>Galeria</h2>
        <div class="det-galeria">
          <img
            v-for="(img, index) in ponto.galeria"
            :key="index"
            :src="img"
            :alt="`${ponto.nome} - foto ${index + 1}`"
            @click="fotoAtiva = img"
          />
        </div>
      </div>

      <!-- Lightbox -->
      <div class="det-lightbox" v-if="fotoAtiva" @click="fotoAtiva = null">
        <img :src="fotoAtiva" />
      </div>

      <!-- Mapa -->
      <div class="det-section">
        <h2>Localização</h2>
        <div class="det-mapa" @click="abrirMapa(ponto.maps)">
          <iframe
            :src="`https://maps.google.com/maps?q=${ponto.lat},${ponto.lng}&z=15&output=embed`"
            width="100%"
            height="320"
            style="border:0; border-radius: 12px; pointer-events: none;"
            allowfullscreen
            loading="lazy"
          ></iframe>
          <div class="det-mapa__overlay">
            <span>🗺️ Abrir no Google Maps</span>
          </div>
        </div>
      </div>

    </div>

    <div v-else class="det-loading">Carregando...</div>

    <!-- Footer -->
    <footer class="det-footer">
      © 2025 Véu da Mantiqueira · Todos os direitos reservados
    </footer>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { usePontoStore } from '@/stores/pontoStore'

const fotoAtiva = ref(null)
const route = useRoute()
const pontoStore = usePontoStore()
const ponto = ref(null)

const difLabel = { facil: 'Fácil', medio: 'Moderado', dificil: 'Difícil' }

function abrirMapa(url) {
  window.open(url, '_blank')
}

onMounted(async () => {
  ponto.value = await pontoStore.buscarPontoPorId(route.params.id)
})
</script>

<style scoped>
/* ═══════════════════════════════════════
   PAGE
   ═══════════════════════════════════════ */
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: var(--font-sans);
  background: var(--bg);
  color: var(--text);
}

/* ═══════════════════════════════════════
   HEADER
   ═══════════════════════════════════════ */
.det-header {
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border);
  padding: 0 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  position: sticky;
  top: 0;
  z-index: 100;
}

.det-header__logo {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 500;
  color: var(--text);
  cursor: pointer;
  transition: opacity 200ms;
}
.det-header__logo:hover {
  opacity: 0.8;
}
.det-header__logo .accent {
  color: var(--accent-light);
  font-style: italic;
}

.det-header__back {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255,255,255,0.06);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  padding: 8px 18px;
  border-radius: 24px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.15em;
  transition: background 200ms, color 200ms;
}
.det-header__back:hover {
  background: rgba(255,255,255,0.12);
  color: var(--text);
}

/* ═══════════════════════════════════════
   BODY
   ═══════════════════════════════════════ */
.det-body {
  max-width: 860px;
  margin: 0 auto;
  padding: 32px 24px 60px;
  flex: 1;
}

/* ═══════════════════════════════════════
   HERO
   ═══════════════════════════════════════ */
.det-hero {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  margin-bottom: 28px;
}

.det-hero__img {
  width: 100%;
  height: 340px;
  object-fit: cover;
  display: block;
}

.det-hero__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    transparent 30%,
    rgba(10, 10, 10, 0.85) 100%
  );
}

.det-hero__content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 28px;
  z-index: 2;
}

.det-hero__badge {
  font-size: 11px;
  font-weight: 700;
  padding: 4px 14px;
  border-radius: 20px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  display: inline-block;
  margin-bottom: 10px;
}
.diff-facil   { background: rgba(168, 185, 143, 0.2); color: var(--accent-light); border: 1px solid var(--border-accent); }
.diff-medio   { background: rgba(240, 180, 80, 0.15); color: #f0b450; border: 1px solid rgba(240, 180, 80, 0.3); }
.diff-dificil { background: rgba(230, 100, 80, 0.15); color: #e66450; border: 1px solid rgba(230, 100, 80, 0.3); }

.det-hero__title {
  font-family: var(--font-serif);
  font-size: 32px;
  font-weight: 500;
  color: var(--text);
  margin-bottom: 4px;
  line-height: 1.2;
}

.det-hero__city {
  font-size: 14px;
  color: var(--text-secondary);
}

/* ═══════════════════════════════════════
   INFO GRID
   ═══════════════════════════════════════ */
.det-info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
  margin-bottom: 32px;
}

.det-info-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px;
}

.det-info-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: var(--text-muted);
  text-transform: uppercase;
  margin-bottom: 6px;
}

.det-info-value {
  font-size: 16px;
  font-weight: 600;
  color: var(--text);
}

/* ═══════════════════════════════════════
   SECTIONS (Sobre, Galeria, Mapa)
   ═══════════════════════════════════════ */
.det-section {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 28px;
  margin-bottom: 20px;
}

.det-section h2 {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 500;
  color: var(--text);
  margin-bottom: 14px;
}

.det-section p {
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.8;
}

/* ═══════════════════════════════════════
   GALERIA
   ═══════════════════════════════════════ */
.det-galeria {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.det-galeria img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 10px;
  cursor: pointer;
  transition: transform 200ms var(--ease-smooth), opacity 200ms;
}
.det-galeria img:hover {
  transform: scale(1.03);
  opacity: 0.9;
}

/* ═══════════════════════════════════════
   LIGHTBOX
   ═══════════════════════════════════════ */
.det-lightbox {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  cursor: pointer;
}
.det-lightbox img {
  max-width: 90%;
  max-height: 90vh;
  border-radius: var(--radius);
  object-fit: contain;
}

/* ═══════════════════════════════════════
   MAPA
   ═══════════════════════════════════════ */
.det-mapa {
  position: relative;
  border-radius: var(--radius);
  overflow: hidden;
  cursor: pointer;
}
.det-mapa__overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(10, 10, 10, 0.8);
  color: var(--text);
  text-align: center;
  padding: 12px;
  font-size: 14px;
  font-weight: 600;
  transition: background 200ms;
}
.det-mapa:hover .det-mapa__overlay {
  background: var(--accent-dark);
  color: var(--bg);
}

/* ═══════════════════════════════════════
   LOADING
   ═══════════════════════════════════════ */
.det-loading {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  color: var(--text-muted);
}

/* ═══════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════ */
.det-footer {
  background: var(--bg);
  border-top: 1px solid var(--border);
  color: var(--text-muted);
  text-align: center;
  font-size: 12px;
  padding: 28px;
  letter-spacing: 0.05em;
  margin-top: auto;
}

/* ═══════════════════════════════════════
   RESPONSIVE
   ═══════════════════════════════════════ */
@media (max-width: 768px) {
  .det-body {
    padding: 20px 16px 40px;
  }
  .det-hero__img {
    height: 240px;
  }
  .det-hero__title {
    font-size: 24px;
  }
  .det-galeria {
    grid-template-columns: repeat(2, 1fr);
  }
  .det-galeria img {
    height: 140px;
  }
  .det-header {
    padding: 0 16px;
  }
  .det-header__logo {
    font-size: 18px;
  }
}

@media (max-width: 480px) {
  .det-galeria {
    grid-template-columns: 1fr;
  }
}
</style>
