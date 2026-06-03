<template>
  <ion-page>
    <ion-content class="login-content">
      <div class="login-wrapper">
        <div class="login-container">
        <div class="copa-logo">⚽</div>
        <h1 class="login-title">Álbum da Copa</h1>
        <p class="login-subtitle">Colecione as figurinhas da maior competição!</p>

        <ion-input v-model="email" label="Email" placeholder="seu@email.com" class="input-estilo" />

        <ion-input v-model="senha" type="password" label="Senha" placeholder="••••••••" class="input-estilo" />

        <ion-button expand="block" @click="entrar" class="btn-entrar">
          ⚽ Entrar
        </ion-button>

        <div class="link-container">
          <ion-button router-link="/register" fill="clear" class="link-btn">
            📝 Criar conta
          </ion-button>

          <ion-button router-link="/reset" fill="clear" class="link-btn">
            🔑 Esqueci minha senha
          </ion-button>
        </div>
      </div>      </div>
      <ion-toast
        :is-open="toastAberto"
        :message="toastMensagem"
        :color="toastCor"
        duration="2000"
        @did-dismiss="toastAberto = false"
      />
    </ion-content>
  </ion-page>
</template>

<script setup>
import {
  IonPage,
  IonContent,
  IonInput,
  IonButton,
  IonToast
} from '@ionic/vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const email = ref('')
const senha = ref('')
const toastAberto = ref(false)
const toastMensagem = ref('')
const toastCor = ref('success')

const { login } = useAuth()

const entrar = () => {
  const resultado = login(email.value, senha.value)

  if (resultado.ok) {
    toastMensagem.value = '✅ Login realizado com sucesso!'
    toastCor.value = 'success'
    toastAberto.value = true

    setTimeout(() => {
      router.replace('/tabs/tab1')
    }, 1000)
    return
  }

  toastMensagem.value = resultado.msg
  toastCor.value = 'danger'
  toastAberto.value = true
}
</script>

<style scoped>
.login-content {
  background: linear-gradient(135deg, #ffd700 0%, #1e3a5f 50%, #009246 100%);
  --padding-bottom: 0;
  --padding-end: 0;
  --padding-start: 0;
  --padding-top: 0;
}

.login-wrapper {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.login-container {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 12px 32px rgba(30, 58, 95, 0.3);
  width: 100%;
  max-width: 400px;
  text-align: center;
}

.copa-logo {
  font-size: 64px;
  text-align: center;
  margin-bottom: 16px;
  animation: bounce 1s infinite;
}

.login-title {
  color: #1e3a5f;
  font-size: 28px;
  font-weight: bold;
  text-align: center;
  margin: 0 0 8px 0;
  text-shadow: 1px 1px 2px rgba(255, 215, 0, 0.3);
}

.login-subtitle {
  color: #666;
  text-align: center;
  font-size: 14px;
  margin-bottom: 24px;
}

.input-estilo {
  margin-bottom: 16px;
  --border-radius: 8px;
}

.btn-entrar {
  background: linear-gradient(135deg, #ffd700 0%, #ffdb1a 100%);
  color: #1e3a5f;
  font-weight: bold;
  margin-top: 16px;
  box-shadow: 0 6px 12px rgba(255, 215, 0, 0.3);
}

.link-container {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 16px;
}

.link-btn {
  color: #1e3a5f;
  font-weight: 600;
  text-decoration: none;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}
</style>
