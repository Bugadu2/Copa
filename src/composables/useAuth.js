import { ref } from 'vue'

const user = ref(null)

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const senhaRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

const getStoredUsers = () => {
  try {
    return JSON.parse(localStorage.getItem('albumUsers') || '[]')
  } catch {
    return []
  }
}

const saveStoredUsers = (users) => {
  localStorage.setItem('albumUsers', JSON.stringify(users))
}

const restoreUser = () => {
  const stored = localStorage.getItem('authUser')
  if (stored) {
    user.value = JSON.parse(stored)
  }
}

restoreUser()

export function useAuth() {
  const login = (email, senha) => {
    if (!email) return { ok: false, msg: 'Email obrigatório' }
    if (!senha) return { ok: false, msg: 'Senha obrigatória' }
    if (!emailRegex.test(email)) return { ok: false, msg: 'Email inválido' }

    const users = getStoredUsers()
    const encontrado = users.find((u) => u.email === email && u.senha === senha)

    if (!encontrado) {
      return { ok: false, msg: 'Email ou senha incorretos' }
    }

    user.value = { nome: encontrado.nome, email: encontrado.email }
    localStorage.setItem('authUser', JSON.stringify(user.value))

    return { ok: true }
  }

  const logout = () => {
    user.value = null
    localStorage.removeItem('authUser')
  }

  const cadastrar = (nome, email, senha) => {
    if (!nome) return { ok: false, msg: 'Nome obrigatório' }
    if (nome.trim().length < 3) return { ok: false, msg: 'Informe um nome válido' }
    if (!email) return { ok: false, msg: 'Email obrigatório' }
    if (!emailRegex.test(email)) return { ok: false, msg: 'Email inválido' }
    if (!senha) return { ok: false, msg: 'Senha obrigatória' }
    if (!senhaRegex.test(senha)) {
      return {
        ok: false,
        msg: 'A senha precisa ter 8 caracteres, incluindo letra maiúscula, letra minúscula, número e símbolo'
      }
    }

    const users = getStoredUsers()
    const existe = users.some((u) => u.email === email)
    if (existe) return { ok: false, msg: 'Já existe conta com este email' }

    users.push({ nome: nome.trim(), email, senha })
    saveStoredUsers(users)

    return { ok: true }
  }

  const resetarSenha = (email) => {
    if (!email) return { ok: false, msg: 'Email obrigatório' }
    if (!emailRegex.test(email)) return { ok: false, msg: 'Email inválido' }

    const users = getStoredUsers()
    const existe = users.some((u) => u.email === email)
    if (!existe) return { ok: false, msg: 'Email não cadastrado' }

    return { ok: true, msg: 'Link de recuperação enviado para seu email' }
  }

  return {
    user,
    login,
    logout,
    cadastrar,
    resetarSenha
  }
}