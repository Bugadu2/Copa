<template>
  <ion-page>
    <ion-content class="statistics-content">
      <div class="statistics-header">
        <h1 class="statistics-title">📊 Estatísticas</h1>
        <p class="statistics-subtitle">Acompanhe sua coleção em tempo real.</p>
      </div>

      <div class="cards-grid">
        <ion-card>
          <ion-card-content>
            <div class="stat-label">Total de figurinhas</div>
            <div class="stat-value">{{ total }}</div>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-content>
            <div class="stat-label">Coletadas</div>
            <div class="stat-value">{{ coletadas }}</div>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-content>
            <div class="stat-label">Faltantes</div>
            <div class="stat-value">{{ faltantes }}</div>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-content>
            <div class="stat-label">Raras coletadas</div>
            <div class="stat-value">{{ raras }}</div>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-content>
            <div class="stat-label">Brilhantes coletadas</div>
            <div class="stat-value">{{ brilhantes }}</div>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-content>
            <div class="stat-label">Conclusão do álbum</div>
            <div class="stat-value">{{ percentualConclusao }}%</div>
            <ion-progress-bar :value="percentualConclusao / 100"></ion-progress-bar>
          </ion-card-content>
        </ion-card>
      </div>

      <ion-card class="ranking-card">
        <ion-card-header>
          <ion-card-title>🏆 Ranking do Colecionador</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <div class="ranking-row">
            <span>Pontos totais</span>
            <strong>{{ pontosTotais }}</strong>
          </div>

          <div class="ranking-row">
            <span>Nível atual</span>
            <ion-badge color="warning">{{ nivel }}</ion-badge>
          </div>

          <div class="ranking-row">
            <span>Para o próximo nível</span>
            <strong>{{ pontosParaProximoNivel }}</strong>
          </div>

          <ion-progress-bar :value="progressToNextLevel"></ion-progress-bar>
        </ion-card-content>
      </ion-card>

      <ion-card class="history-card">
        <ion-card-header>
          <ion-card-title>📅 Últimas figurinhas coletadas</ion-card-title>
          <ion-button fill="outline" size="small" @click="toggleSortOrder">
            Ordenar: {{ sortOrder === 'desc' ? 'Mais recentes' : 'Mais antigas' }}
          </ion-button>
        </ion-card-header>
        <ion-card-content>
          <ion-list>
            <ion-item v-for="item in lastCollected" :key="item.id">
              <ion-label>
                <h2>{{ item.nome }}</h2>
                <p>{{ item.selecao }} • {{ item.raridade }}</p>
                <p class="collection-date">{{ formatDate(item.collected_at) }}</p>
              </ion-label>
              <ion-badge :color="item.favorite ? 'tertiary' : 'medium'">
                {{ item.favorite ? 'Favorito' : ' - ' }}
              </ion-badge>
            </ion-item>
            <ion-item v-if="lastCollected.length === 0">
              <ion-label>Não há figurinhas coletadas ainda.</ion-label>
            </ion-item>
          </ion-list>
        </ion-card-content>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonContent,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonProgressBar,
  IonBadge,
  IonList,
  IonItem,
  IonLabel,
  IonButton
} from '@ionic/vue'

import { computed, ref } from 'vue'
import { useAlbum } from '@/composables/useAlbum'

const {
  total,
  coletadas,
  raras,
  brilhantes,
  percentualConclusao,
  pontosTotais,
  nivel,
  progressToNextLevel,
  lastCollected,
  sortOrder,
  toggleSortOrder
} = useAlbum()

const pontosParaProximoNivel = computed(() => {
  const points = pontosTotais.value
  if (points <= 100) return 101 - points
  if (points <= 250) return 251 - points
  if (points <= 500) return 501 - points
  return 0
})

const formatDate = (value: string | null) => {
  if (!value) return 'Data não disponível'
  return new Date(value).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>

<style scoped>
.statistics-content {
  background: linear-gradient(135deg, #f5f5f5 0%, rgba(255, 215, 0, 0.05) 100%);
}

.statistics-header {
  background: linear-gradient(135deg, #1e3a5f 0%, #2c5282 100%);
  padding: 24px;
  border-radius: 12px;
  margin: 16px;
  box-shadow: 0 4px 12px rgba(30, 58, 95, 0.3);
}

.statistics-title {
  color: #ffd700;
  font-size: 28px;
  font-weight: bold;
  margin: 0 0 8px 0;
}

.statistics-subtitle {
  color: #ffffff;
  margin: 0;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  padding: 16px;
}

ion-card {
  border-top: 4px solid #ffd700;
}

.stat-label {
  font-weight: 700;
  color: #1e3a5f;
  margin-bottom: 6px;
}

.stat-value {
  font-size: 26px;
  color: #1e3a5f;
}

.ranking-card,
.history-card {
  margin: 16px;
  border-top: 4px solid #ffd700;
}

.ranking-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  font-weight: 600;
}

.collection-date {
  color: #4a5568;
  margin-top: 4px;
  font-size: 13px;
}

ion-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

ion-card-title {
  font-weight: bold;
}

@media (max-width: 768px) {
  .cards-grid {
    grid-template-columns: 1fr;
  }
}
</style>
