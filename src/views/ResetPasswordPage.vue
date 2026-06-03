<template>
  <ion-page>
    <ion-content class="reset-content">
      <div class="reset-wrapper">
        <div class="reset-container">
          <div class="copa-logo">🔑</div>
          <h1 class="reset-title">Recuperar Senha</h1>
          <p class="reset-subtitle">Digite seu email para receber o link de recuperação</p>

          <ResetPasswordForm
            @reset="enviarRecuperacao"
            @back="voltar"
          />

          <ion-alert
            :is-open="mostrarAlerta"
            header="✅ Sucesso"
            message="E-mail de recuperação enviado! Verifique sua caixa de entrada."
            :buttons="['OK']"
            @didDismiss="mostrarAlerta = false"
          />
          <ion-toast
            :is-open="toastAberto"
            :message="toastMensagem"
            :color="toastCor"
            duration="2200"
            @did-dismiss="toastAberto = false"
          />
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { useRouter } from 'vue-router'
import {
  IonPage,
  IonContent,
  IonAlert,
  IonToast
} from '@ionic/vue'
import { ref } from 'vue'
import { useAuth } from '@/composables/useAuth'

import ResetPasswordForm from '@/components/ResetPasswordForm.vue'

const router = useRouter()
const mostrarAlerta = ref(false)
const toastAberto = ref(false)
const toastMensagem = ref('')
const toastCor = ref('success')
const { resetarSenha } = useAuth()

const enviarRecuperacao = (email) => {
  const resultado = resetarSenha(email)

  if (resultado.ok) {
    mostrarAlerta.value = true
    return
  }

  toastMensagem.value = resultado.msg
  toastCor.value = 'danger'
  toastAberto.value = true
}

const voltar = () => {
  router.push('/login')
}
</script>

<style scoped>
.reset-content {
  background: linear-gradient(135deg, #ffd700 0%, #1e3a5f 50%, #009246 100%);
  --padding-bottom: 0;
  --padding-end: 0;
  --padding-start: 0;
  --padding-top: 0;
}

.reset-wrapper {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.reset-container {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 12px 32px rgba(30, 58, 95, 0.3);
  width: 100%;
  max-width: 400px;
}

.copa-logo {
  font-size: 64px;
  text-align: center;
  margin-bottom: 16px;
  animation: bounce 1s infinite;
}

.reset-title {
  color: #1e3a5f;
  font-size: 28px;
  font-weight: bold;
  text-align: center;
  margin: 0 0 8px 0;
  text-shadow: 1px 1px 2px rgba(255, 215, 0, 0.3);
}

.reset-subtitle {
  color: #666;
  text-align: center;
  font-size: 14px;
  margin-bottom: 24px;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}
</style>
