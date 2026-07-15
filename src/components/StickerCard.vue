<template>

<ion-card :class="{ 'sticker-coletada': sticker.coletada }">

  <div class="sticker-image-container">
    <img :src="sticker.foto" class="sticker-image" />
    <div v-if="sticker.coletada" class="collected-badge">✓ Coletada</div>
  </div>

  <ion-card-content class="sticker-content">

    <h2 class="sticker-nome">{{ sticker.nome }}</h2>

    <p class="sticker-selecao">{{ sticker.selecao }}</p>

    <div class="sticker-meta">
      <span class="rarity-tag" :class="`rarity-${sticker.raridade}`">{{ sticker.raridade }}</span>
    </div>

    <div class="action-row">
      <ion-button
        fill="outline"
        :color="sticker.favorite ? 'warning' : 'medium'"
        size="small"
        @click="$emit('favorite', sticker.id)"
        class="favorite-btn"
      >
        {{ sticker.favorite ? '★ Favorito' : '☆ Favoritar' }}
      </ion-button>

      <ion-button
        expand="block"
        :color="sticker.coletada ? 'danger' : 'primary'"
        @click="$emit('toggle', sticker.id)"
        class="toggle-btn"
      >
        {{ sticker.coletada ? '🗑️ Remover' : '⭐ Coletar' }}
      </ion-button>
    </div>

  </ion-card-content>

</ion-card>

</template>

<script setup>
import {
  IonCard,
  IonCardContent,
  IonButton
} from '@ionic/vue'
defineProps({
  sticker: Object
})
defineEmits(['toggle','favorite']);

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

.sticker-meta {
  margin-bottom: 12px;
}

.rarity-tag {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.rarity-comum {
  background: rgba(16, 185, 129, 0.12);
  color: #047857;
}

.rarity-rara {
  background: rgba(59, 130, 246, 0.12);
  color: #1d4ed8;
}

.rarity-brilhante {
  background: rgba(234, 179, 8, 0.16);
  color: #92400e;
}

.toggle','favorite-btn {
  font-weight: bold;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
</style>

