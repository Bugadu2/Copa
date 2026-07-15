<template>

<ion-page>

<ion-content class="collected-content">

<div class="collected-header">
<h1 class="collected-title">🏆 Figurinhas Coletadas</h1>
<p class="collected-count">Total: {{ listaColetada.length }}</p>
</div>

<StickerList
  :stickers="listaColetada"
  @toggle="marcarColetada"
  @favorite="toggleFavorite"
/>

</ion-content>

</ion-page>

</template>

<script setup>
import { computed } from 'vue'
import {
  IonPage,
  IonContent,
  IonButton,
  IonInput,
  IonCard,
  IonCardContent,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonToast,
  IonAlert
} from '@ionic/vue'
import StickerList from "../components/StickerList.vue";

import { useAlbum } from "../composables/useAlbum";

const {
  lista,
  marcarColetada,
  toggleFavorite
} = useAlbum();

const listaColetada = computed(() => 
  lista.value.filter(item => item.coletada)
);

</script>

<style scoped>
.collected-content {
  background: linear-gradient(135deg, #f5f5f5 0%, rgba(255, 215, 0, 0.05) 100%);
}

.collected-header {
  background: linear-gradient(135deg, #ffd700 0%, #1e3a5f 50%, #009246 100%);
  padding: 24px;
  border-radius: 12px;
  margin: 16px;
  box-shadow: 0 4px 12px rgba(255, 215, 0, 0.3);
}

.collected-title {
  color: #ffffff;
  font-size: 28px;
  font-weight: bold;
  margin: 0 0 8px 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.collected-count {
  color: #ffffff;
  font-size: 16px;
  margin: 0;
  font-weight: 600;
}
</style>
