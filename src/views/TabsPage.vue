<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet />

      <ion-tab-bar slot="bottom" class="tabs-bar-custom">
        <ion-tab-button tab="tab1" href="/tabs/tab1" class="tab-button-custom">
          <span class="tab-icon">⚽</span>
          <ion-label>Home</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="collected" href="/tabs/collected" class="tab-button-custom">
          <span class="tab-icon">🏆</span>
          <ion-label>Coletadas</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="achievements" href="/tabs/achievements" class="tab-button-custom">
          <span class="tab-icon">🏅</span>
          <ion-label>Conquistas</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="statistics" href="/tabs/statistics" class="tab-button-custom">
          <span class="tab-icon">📊</span>
          <ion-label>Estatísticas</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="profile" href="/tabs/profile" class="tab-button-custom">
          <span class="tab-icon">👤</span>
          <ion-label>Perfil</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonTabs,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonLabel
} from '@ionic/vue'
</script>

<style scoped>
::part(native) {
  --background: linear-gradient(135deg, #1e3a5f 0%, #2c5282 100%) !important;
  --color: #ffd700;
}

.tabs-bar-custom {
  background: linear-gradient(135deg, #1e3a5f 0%, #2c5282 100%);
  border-top: 3px solid #ffd700;
  box-shadow: 0 -4px 12px rgba(255, 215, 0, 0.2);
}

.tab-button-custom {
  --color: #888888;
  --color-selected: #ffd700;
}

.tab-icon {
  font-size: 20px;
  margin-right: 4px;
}

ion-label {
  font-weight: 600;
  font-size: 12px;
}
</style>
