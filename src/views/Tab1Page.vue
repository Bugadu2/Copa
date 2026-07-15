<template>

<ion-page>

<ion-content>

<div class="copa-header">
<ion-button
fill="clear"
size="small"
@click="logout"
class="ion-float-right"
>
🚪 Sair
</ion-button>

<h1 class="copa-title">⚽ Álbum da Copa</h1>
</div>

<ion-searchbar
v-model="busca"
/>

<ion-segment
v-model="filtro"
>

<ion-segment-button value="todos">
Todos
</ion-segment-button>

<ion-segment-button value="coletadas">
Coletadas
</ion-segment-button>

<ion-segment-button value="pendentes">
Pendentes
</ion-segment-button>

</ion-segment>

<ion-card>

<ion-card-content>

Total: {{ total }}

<br>

Coletadas: {{ coletadas }}

</ion-card-content>

</ion-card>

<StickerList
  :stickers="resultado"
  @toggle="marcarColetada"
  @favorite="toggleFavorite"
/>

</ion-content>

</ion-page>

</template>

<script setup>
import { useRouter } from 'vue-router'
import {
  IonPage,
  IonContent,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonCard,
  IonCardContent,
  IonButton
} from '@ionic/vue'

import StickerList from "../components/StickerList.vue";

import { useAlbum } from "../composables/useAlbum";
import { useAuth } from "../composables/useAuth";

const router = useRouter()

const {
  busca,
  filtro,
  resultado,
  total,
  coletadas,
  marcarColetada,
  toggleFavorite
} = useAlbum();

const { logout: authLogout } = useAuth();

const logout = () => {
  authLogout();
  router.push('/login');
}

</script>

<style scoped>
.copa-header {
  background: linear-gradient(135deg, #ffd700 0%, #1e3a5f 50%, #009246 100%);
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 16px;
  box-shadow: 0 4px 12px rgba(255, 215, 0, 0.3);
  position: relative;
}

.copa-title {
  color: #ffffff;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  margin: 0;
  font-size: 28px;
}

ion-card {
  border-top: 4px solid #ffd700;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 215, 0, 0.05) 100%);
}

ion-card-content {
  font-weight: bold;
  color: #1e3a5f;
}
</style>
