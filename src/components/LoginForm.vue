<template>
  <div class="form-container">

    <ion-input
      v-model="email"
      label="Email"
      type="email"
      placeholder="seu@email.com"
      class="input-estilo"
    />

    <ion-input
      v-model="senha"
      label="Senha"
      type="password"
      placeholder="••••••••"
      class="input-estilo"
    />

    <ion-button
      expand="block"
      @click="enviar"
      class="btn-entrar"
    >
      ⚽ Entrar
    </ion-button>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import {
  IonInput,
  IonButton
} from '@ionic/vue'
const emit = defineEmits(['login'])

const email = ref('')
const senha = ref('')

const enviar = () => {
  emit('login',{
    email: email.value,
    senha: senha.value
  })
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

.btn-entrar {
  background: linear-gradient(135deg, #ffd700 0%, #ffdb1a 100%);
  color: #1e3a5f;
  font-weight: bold;
  box-shadow: 0 6px 12px rgba(255, 215, 0, 0.3);
  margin-top: 8px;
}
</style>
