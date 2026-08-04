import { ref, computed, watch } from 'vue'
import { stickers } from '../data/stickers'
import { useAuth } from './useAuth'

const STORAGE_KEY = 'albumStickers'
const ACHIEVEMENTS_STORAGE_KEY = 'albumAchievements'

const normalizeEmail = (email) => (email || '').trim().toLowerCase()

export const getStorageKeyForUser = (baseKey, email) => {
  const normalized = normalizeEmail(email)
  return normalized ? `${baseKey}:${normalized}` : baseKey
}

const getCurrentUserStorageKey = (baseKey) => {
  const { user } = useAuth()
  return getStorageKeyForUser(baseKey, user.value?.email)
}

const loadStickers = () => {
  const storageKey = getCurrentUserStorageKey(STORAGE_KEY)
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || 'null')
    if (Array.isArray(stored) && stored.length > 0) {
      return stored
    }
  } catch {
    // Ignorar e usar as figurinhas padrão
  }

  return stickers.map((item) => ({ ...item }))
}

const saveStickers = (list) => {
  const storageKey = getCurrentUserStorageKey(STORAGE_KEY)
  localStorage.setItem(storageKey, JSON.stringify(list))
}

const loadAchievements = () => {
  const storageKey = getCurrentUserStorageKey(ACHIEVEMENTS_STORAGE_KEY)
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || 'null')
    if (Array.isArray(stored) && stored.length > 0) {
      return stored
    }
  } catch {
    // Ignorar e usar a lista padrão
  }

  return []
}

const saveAchievements = (list) => {
  const storageKey = getCurrentUserStorageKey(ACHIEVEMENTS_STORAGE_KEY)
  localStorage.setItem(storageKey, JSON.stringify(list))
}

const lista = ref(loadStickers())
const conquistasPersistidas = ref(loadAchievements())

const achievementTemplates = [
  {
    id: 'primeira-figurinha',
    nome: 'Primeira Figurinha',
    descricao: 'Desbloqueie ao coletar a primeira figurinha.',
    icone: '🥇',
    regra: (itens) => itens.filter((item) => item.coletada).length >= 1
  },
  {
    id: 'iniciante',
    nome: 'Iniciante',
    descricao: 'Coletar 10 figurinhas.',
    icone: '🌱',
    regra: (itens) => itens.filter((item) => item.coletada).length >= 10
  },
  {
    id: 'colecionador',
    nome: 'Colecionador',
    descricao: 'Coletar 25 figurinhas.',
    icone: '🧺',
    regra: (itens) => itens.filter((item) => item.coletada).length >= 25
  },
  {
    id: 'album-em-construcao',
    nome: 'Álbum em Construção',
    descricao: 'Coletar 50 figurinhas.',
    icone: '🧱',
    regra: (itens) => itens.filter((item) => item.coletada).length >= 50
  },
  {
    id: 'cacador-de-raras',
    nome: 'Caçador de Raras',
    descricao: 'Coletar 5 figurinhas raras.',
    icone: '🦅',
    regra: (itens) => itens.filter((item) => item.coletada && item.raridade === 'rara').length >= 5
  },
  {
    id: 'especialista-em-raras',
    nome: 'Especialista em Raras',
    descricao: 'Coletar 15 figurinhas raras.',
    icone: '💎',
    regra: (itens) => itens.filter((item) => item.coletada && item.raridade === 'rara').length >= 15
  },
  {
    id: 'brilho-inicial',
    nome: 'Brilho Inicial',
    descricao: 'Coletar 3 figurinhas brilhantes.',
    icone: '✨',
    regra: (itens) => itens.filter((item) => item.coletada && item.raridade === 'brilhante').length >= 3
  },
  {
    id: 'mestre-das-brilhantes',
    nome: 'Mestre das Brilhantes',
    descricao: 'Coletar 10 figurinhas brilhantes.',
    icone: '🌟',
    regra: (itens) => itens.filter((item) => item.coletada && item.raridade === 'brilhante').length >= 10
  },
  {
    id: 'album-quase-completo',
    nome: 'Álbum Quase Completo',
    descricao: 'Completar 80% do álbum.',
    icone: '📈',
    regra: (itens) => (itens.filter((item) => item.coletada).length / itens.length) * 100 >= 80
  },
  {
    id: 'campeao-da-copa',
    nome: 'Campeão da Copa',
    descricao: 'Completar 100% do álbum.',
    icone: '🏆',
    regra: (itens) => (itens.filter((item) => item.coletada).length / itens.length) * 100 >= 100
  }
]

export const calcularConquistas = (itens) => {
  const total = itens.length || 1
  const coletadas = itens.filter((item) => item.coletada).length

  return achievementTemplates.map((template) => ({
    ...template,
    desbloqueada: template.regra(itens),
    dataDesbloqueio: template.regra(itens)
      ? (conquistasPersistidas.value.find((item) => item.id === template.id)?.dataDesbloqueio || new Date().toISOString())
      : null,
    percentual: Math.round((coletadas / total) * 100)
  }))
}

export function useAlbum() {
  const { user } = useAuth()
  const busca = ref('')
  const filtro = ref('todos')

  const syncStateForUser = () => {
    lista.value = loadStickers()
    conquistasPersistidas.value = loadAchievements()
  }

  watch(
    () => user.value?.email,
    () => {
      syncStateForUser()
    },
    { immediate: true }
  )

  const marcarColetada = (id) => {
    const figurinha = lista.value.find((item) => item.id === id)
    if (!figurinha) return

    const estavaColetada = figurinha.coletada
    figurinha.coletada = !figurinha.coletada
    saveStickers(lista.value)

    const atualizadas = calcularConquistas(lista.value)
    const novasConquistas = atualizadas.map((conquista) => {
      const existente = conquistasPersistidas.value.find((item) => item.id === conquista.id)
      if (!conquista.desbloqueada) {
        return existente || { ...conquista, dataDesbloqueio: null }
      }

      if (existente?.desbloqueada) {
        return { ...existente, ...conquista }
      }

      return { ...conquista, dataDesbloqueio: new Date().toISOString() }
    })

    conquistasPersistidas.value = novasConquistas
    saveAchievements(conquistasPersistidas.value)
  }

  const resultado = computed(() => {
    return lista.value.filter((item) => {
      const pesquisa =
        item.nome.toLowerCase().includes(busca.value.toLowerCase()) ||
        item.selecao.toLowerCase().includes(busca.value.toLowerCase())

      if (filtro.value === 'coletadas') {
        return pesquisa && item.coletada
      }

      if (filtro.value === 'pendentes') {
        return pesquisa && !item.coletada
      }

      return pesquisa
    })
  })

  const total = computed(() => lista.value.length)

  const coletadas = computed(() => lista.value.filter((item) => item.coletada).length)
  const raras = computed(() => lista.value.filter((item) => item.coletada && item.raridade === 'rara').length)
  const brilhantes = computed(() => lista.value.filter((item) => item.coletada && item.raridade === 'brilhante').length)
  const percentualConclusao = computed(() => Math.round((coletadas.value / total.value) * 100))
  const colecoesCompletas = computed(() => {
    const agrupadas = lista.value.reduce((acc, item) => {
      if (!acc[item.selecao]) {
        acc[item.selecao] = []
      }
      acc[item.selecao].push(item)
      return acc
    }, {})

    return Object.values(agrupadas).filter((grupo) =>
      grupo.every((item) => item.coletada)
    ).length
  })

  const conquistas = computed(() => {
    const atualizadas = calcularConquistas(lista.value)
    const merged = atualizadas.map((conquista) => {
      const persistida = conquistasPersistidas.value.find((item) => item.id === conquista.id)
      if (!persistida) {
        return conquista
      }

      return {
        ...conquista,
        ...persistida,
        desbloqueada: conquista.desbloqueada || persistida.desbloqueada,
        dataDesbloqueio: persistida.desbloqueada ? persistida.dataDesbloqueio || conquista.dataDesbloqueio : null
      }
    })

    return merged
  })

  return {
    lista,
    busca,
    filtro,
    resultado,
    total,
    coletadas,
    raras,
    brilhantes,
    percentualConclusao,
    colecoesCompletas,
    conquistas,
    marcarColetada
  }
}
