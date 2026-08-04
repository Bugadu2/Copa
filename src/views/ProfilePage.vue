<template>
  <ion-page>
    <ion-content class="profile-content">
      <div class="profile-header">
        <h1 class="profile-title">👤 Meu Perfil</h1>
      </div>

      <ion-card class="profile-card">
        <ion-card-header class="card-header-custom">
          <ion-card-title class="card-title-custom">📊 Informações</ion-card-title>
        </ion-card-header>

        <ion-card-content class="card-content-custom">
          <div class="info-item">
            <span class="info-label">📧 Email:</span>
            <span class="info-value">{{ user?.email }}</span>
          </div>

          <div class="info-item">
            <span class="info-label">⚽ Figurinhas Coletadas:</span>
            <span class="info-value trophy-badge">{{ coletadas }}</span>
          </div>
        </ion-card-content>
      </ion-card>

      <ion-button expand="block" color="secondary" routerLink="/tabs/about" class="btn-about">
        ℹ️ Sobre o App
      </ion-button>

      <ion-button expand="block" color="danger" @click="logout" class="btn-logout">
        🚪 Sair da Conta
      </ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonContent,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent
} from '@ionic/vue'

import { useRouter } from 'vue-router'
import { useAlbum } from '@/composables/useAlbum'
import { useAuth } from '@/composables/useAuth'

const { coletadas } = useAlbum()
const router = useRouter()

const { user, logout: authLogout } = useAuth();

const logout = () => {
  authLogout();
  router.push('/login');
}

</script>

<style scoped>
.profile-content {
  background: linear-gradient(135deg, #f5f5f5 0%, rgba(255, 215, 0, 0.05) 100%);
}

.profile-header {
  background: linear-gradient(135deg, #1e3a5f 0%, #2c5282 100%);
  padding: 24px;
  border-radius: 12px;
  margin: 16px;
  box-shadow: 0 4px 12px rgba(30, 58, 95, 0.3);
}

.profile-title {
  color: #ffd700;
  font-size: 28px;
  font-weight: bold;
  margin: 0;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
}

.profile-card {
  border-top: 4px solid #ffd700;
  background: rgba(255, 255, 255, 0.95);
  margin: 16px;
}

.card-header-custom {
  background: linear-gradient(135deg, #1e3a5f 0%, #2c5282 100%);
}

.card-title-custom {
  color: #ffd700;
  font-weight: bold;
}

.card-content-custom {
  padding: 20px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.05) 0%, rgba(30, 58, 95, 0.05) 100%);
  border-radius: 8px;
  margin-bottom: 12px;
  border-left: 4px solid #ffd700;
}

.info-label {
  font-weight: bold;
  color: #1e3a5f;
}

.info-value {
  color: #ffd700;
  font-weight: bold;
}

.trophy-badge {
  display: inline-block;
  background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
  color: #1e3a5f;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 14px;
  box-shadow: 0 2px 6px rgba(255, 215, 0, 0.4);
}

.btn-logout {
  background: linear-gradient(135deg, #eb445a 0%, #cf3c4f 100%);
  margin: 16px;
  font-weight: bold;
  box-shadow: 0 6px 12px rgba(235, 68, 90, 0.3);
}
</style>

