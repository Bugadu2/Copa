<template>
  <ion-page>
    <ion-content class="achievements-content">
      <div class="achievements-header">
        <h1 class="achievements-title">🏅 Conquistas</h1>
        <p class="achievements-subtitle">Acompanhe o seu progresso no álbum da Copa.</p>
      </div>

      <ion-card class="summary-card">
        <ion-card-content>
          <div class="summary-row">
            <span>Figurinhas coletadas</span>
            <strong>{{ coletadas }}/{{ total }}</strong>
          </div>

          <ion-progress-bar :value="percentualConclusao / 100"></ion-progress-bar>

          <div class="summary-grid">
            <div class="summary-item">
              <span>Raras</span>
              <strong>{{ raras }}</strong>
            </div>
            <div class="summary-item">
              <span>Brilhantes</span>
              <strong>{{ brilhantes }}</strong>
            </div>
            <div class="summary-item">
              <span>Coleções</span>
              <strong>{{ colecoesCompletas }}</strong>
            </div>
          </div>
        </ion-card-content>
      </ion-card>

      <div class="achievements-list">
        <ion-card
          v-for="conquista in conquistas"
          :key="conquista.id"
          class="achievement-card"
        >
          <ion-card-content>
            <div class="achievement-top">
              <div class="achievement-icon">{{ conquista.icone }}</div>

              <div class="achievement-info">
                <div class="achievement-head">
                  <h2>{{ conquista.nome }}</h2>
                  <ion-badge :color="conquista.desbloqueada ? 'success' : 'medium'">
                    {{ conquista.desbloqueada ? 'Desbloqueada' : 'Bloqueada' }}
                  </ion-badge>
                </div>

                <p>{{ conquista.descricao }}</p>
                <p v-if="conquista.desbloqueada && conquista.dataDesbloqueio" class="unlock-date">
                  Desbloqueada em {{ formatDate(conquista.dataDesbloqueio) }}
                </p>
              </div>
            </div>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonContent,
  IonCard,
  IonCardContent,
  IonBadge,
  IonProgressBar
} from '@ionic/vue'

import { useAlbum } from '@/composables/useAlbum'

const {
  conquistas,
  coletadas,
  total,
  percentualConclusao,
  raras,
  brilhantes,
  colecoesCompletas
} = useAlbum()

const formatDate = (value: string | null) => {
  if (!value) return '—'
  return new Date(value).toLocaleDateString('pt-BR')
}
</script>

<style scoped>
.achievements-content {
  background: linear-gradient(135deg, #f5f5f5 0%, rgba(255, 215, 0, 0.05) 100%);
}

.achievements-header {
  background: linear-gradient(135deg, #1e3a5f 0%, #2c5282 100%);
  padding: 24px;
  border-radius: 12px;
  margin: 16px;
  box-shadow: 0 4px 12px rgba(30, 58, 95, 0.3);
}

.achievements-title {
  color: #ffd700;
  font-size: 28px;
  font-weight: bold;
  margin: 0 0 8px 0;
}

.achievements-subtitle {
  color: #ffffff;
  margin: 0;
}

.summary-card,
.achievement-card {
  margin: 16px;
  border-top: 4px solid #ffd700;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  color: #1e3a5f;
  margin-bottom: 12px;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin-top: 12px;
}

.summary-item {
  background: rgba(255, 215, 0, 0.1);
  border-radius: 8px;
  padding: 10px;
  text-align: center;
}

.summary-item span {
  display: block;
  font-size: 12px;
  color: #4a5568;
}

.summary-item strong {
  color: #1e3a5f;
  font-size: 16px;
}

.achievement-top {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.achievement-icon {
  font-size: 28px;
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
  width: 46px;
  height: 46px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.achievement-info {
  flex: 1;
}

.achievement-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.achievement-head h2 {
  margin: 0;
  font-size: 18px;
  color: #1e3a5f;
}

.achievement-info p {
  margin: 6px 0 0;
  color: #4a5568;
}

.unlock-date {
  font-size: 12px;
  color: #2d6a4f !important;
}
</style>
