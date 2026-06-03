<template>
  <ion-page>
    <ion-content class="register-content">
      <div class="register-wrapper">
        <div class="register-container">
        <div class="copa-logo">⚽</div>
        <h1 class="register-title">Criar Conta</h1>
        <p class="register-subtitle">Comece sua jornada como colecionador!</p>

        <RegisterForm @register="cadastrarUsuario" @back="voltar" />
        <ion-toast
          :is-open="toastAberto"
          :message="toastMensagem"
          :color="toastCor"
          duration="2200"
          @did-dismiss="toastAberto = false"
        />
      </div>      </div>    </ion-content>
  </ion-page>
</template>

<script setup>
import { useRouter } from 'vue-router'
import {
  IonPage,
  IonContent,
  IonToast
} from '@ionic/vue'
import { ref } from 'vue'
import { useAuth } from '@/composables/useAuth'
import RegisterForm from '@/components/RegisterForm.vue'

const router = useRouter()
const toastAberto = ref(false)
const toastMensagem = ref('')
const toastCor = ref('success')
const { cadastrar } = useAuth()

const cadastrarUsuario = (dados) => {
  const resultado = cadastrar(dados.nome, dados.email, dados.senha)

  if (resultado.ok) {
    toastMensagem.value = '✅ Conta criada com sucesso!'
    toastCor.value = 'success'
    toastAberto.value = true

    setTimeout(() => {
      router.replace('/login')
    }, 1100)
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
.register-content {
  background: linear-gradient(135deg, #ffd700 0%, #1e3a5f 50%, #009246 100%);
  --padding-bottom: 0;
  --padding-end: 0;
  --padding-start: 0;
  --padding-top: 0;
}

.register-wrapper {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.register-container {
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

.register-title {
  color: #1e3a5f;
  font-size: 28px;
  font-weight: bold;
  text-align: center;
  margin: 0 0 8px 0;
  text-shadow: 1px 1px 2px rgba(255, 215, 0, 0.3);
}

.register-subtitle {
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
