<template>

<div class="form-container">

<ion-input
v-model="email"
label="Email"
placeholder="seu@email.com"
class="input-estilo"
/>

<ion-button
expand="block"
@click="enviar"
class="btn-enviar"
>
📧 Enviar recuperação
</ion-button>

<ion-button
expand="block"
fill="clear"
@click="voltar"
class="btn-voltar"
>
← Voltar para Login
</ion-button>

</div>

</template>

<script setup>
import { ref } from 'vue'
import {
  IonInput,
  IonButton
} from '@ionic/vue'
const emit = defineEmits(['reset', 'back'])

const email = ref('')

const enviar = () => {
 emit('reset',email.value)
}

const voltar = () => {
  emit('back')
}
</script>

<style scoped>
.form-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.input-estilo {
  --border-radius: 8px;
  --padding-start: 12px;
  --padding-end: 12px;
}

.btn-enviar {
  background: linear-gradient(135deg, #ffd700 0%, #ffdb1a 100%);
  color: #1e3a5f;
  font-weight: bold;
  box-shadow: 0 6px 12px rgba(255, 215, 0, 0.3);
  margin-top: 8px;
}

.btn-voltar {
  color: #1e3a5f;
  font-weight: 600;
}
</style>
