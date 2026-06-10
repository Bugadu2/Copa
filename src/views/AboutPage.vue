<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button defaultHref="/tabs/profile" />
        </ion-buttons>
        <ion-title>Sobre</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="about-content">
      <div class="about-card-wrapper">
        <ion-card class="about-card">
          <ion-card-header>
            <ion-card-title>Sobre o App</ion-card-title>
          </ion-card-header>

          <ion-card-content>
            <p>Versão do aplicativo: <strong>{{ version }}</strong></p>
            <p>Este app foi criado para facilitar a coleta de figurinhas e acompanhar seu progresso.</p>

            <ion-list>
              <ion-item button href="https://www.example.com/termo-de-uso" target="_blank" rel="noreferrer">
                <ion-label>Termo de Uso</ion-label>
              </ion-item>
              <ion-item button href="https://www.example.com/privacidade" target="_blank" rel="noreferrer">
                <ion-label>Política de Privacidade</ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <ion-button expand="block" routerLink="/tabs/profile" routerDirection="back" class="btn-back">
          Voltar para Perfil
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonButton } from '@ionic/vue'
import pkg from '../../package.json'

const version = pkg.version
</script>

<style scoped>
.about-content {
  background: linear-gradient(135deg, #f5f5f5 0%, rgba(255, 215, 0, 0.05) 100%);
  padding: 16px 0;
}

.about-card-wrapper {
  padding: 0 16px;
}

.about-card {
  border-top: 4px solid #ffd700;
  background: rgba(255, 255, 255, 0.95);
}

ion-card-title {
  color: #1e3a5f;
  font-weight: bold;
}

ion-card-content p {
  margin: 0 0 16px;
  color: #1e3a5f;
  line-height: 1.5;
}

ion-item {
  --background: #f9fafb;
  border-radius: 10px;
  margin-bottom: 10px;
}

.btn-back {
  margin-top: 16px;
}
</style>
