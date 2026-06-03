<template>

<ion-card :class="{ 'sticker-coletada': sticker.coletada }">

  <div class="sticker-image-container">
    <img :src="sticker.foto" class="sticker-image" />
    <div v-if="sticker.coletada" class="collected-badge">✓ Coletada</div>
  </div>

  <ion-card-content class="sticker-content">

    <h2 class="sticker-nome">{{ sticker.nome }}</h2>

    <p class="sticker-selecao">{{ sticker.selecao }}</p>

    <ion-button
      expand="block"
      :color="sticker.coletada ? 'danger' : 'primary'"
      @click="$emit('toggle', sticker.id)"
      class="toggle-btn"
    >
      {{ sticker.coletada ? '🗑️ Remover' : '⭐ Coletar' }}
    </ion-button>

  </ion-card-content>

</ion-card>

</template>

<script setup>
import {
  IonCard,
  IonCardHeader,
  IonCardContent,
  IonButton
} from '@ionic/vue'
defineProps({
  sticker: Object
})
defineEmits(['toggle']);

</script>

<style scoped>
ion-card {
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
  border: 2px solid rgba(255, 215, 0, 0.2);
  box-shadow: 0 4px 12px rgba(30, 58, 95, 0.1);
}

ion-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 20px rgba(255, 215, 0, 0.25);
  border-color: #ffd700;
}

ion-card.sticker-coletada {
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, rgba(30, 58, 95, 0.05) 100%);
}

.sticker-image-container {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: linear-gradient(135deg, #1e3a5f 0%, #2c5282 100%);
}

.sticker-image {
  width: 100%;
  height: 220px;
  object-fit: cover;
  transition: transform 0.3s ease;
}

ion-card:hover .sticker-image {
  transform: scale(1.05);
}

.collected-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: linear-gradient(135deg, #2dd36f 0%, #42d77d 100%);
  color: #ffffff;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
  box-shadow: 0 2px 8px rgba(45, 211, 111, 0.4);
}

.sticker-content {
  padding: 16px;
}

.sticker-nome {
  color: #1e3a5f;
  font-size: 18px;
  font-weight: bold;
  margin: 0 0 8px 0;
}

.sticker-selecao {
  color: #666;
  font-size: 14px;
  margin: 0 0 12px 0;
  font-weight: 600;
}

.toggle-btn {
  font-weight: bold;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
</style>
