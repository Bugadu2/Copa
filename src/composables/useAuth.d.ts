import type { Ref } from 'vue'

export interface AuthResult {
  ok: boolean
  msg?: string
}

export interface UserAuth {
  nome: string
  email: string
}

export function useAuth(): {
  user: Ref<UserAuth | null>
  login(email: string, senha: string): AuthResult
  logout(): void
  cadastrar(nome: string, email: string, senha: string): AuthResult
  resetarSenha(email: string): AuthResult
}
