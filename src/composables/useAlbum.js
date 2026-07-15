import { ref, computed, watch } from 'vue'
import { useAuth } from './useAuth'
import {
  getUserStickers,
  updateSticker,
  getUserAchievements,
  saveAchievements,
  getLastCollectedStickers
} from '@/services/database'

const lista = ref([])
const conquistasPersistidas = ref([])
const sortOrder = ref('desc')
const lastCollected = ref([])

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
    regra: (itens) => itens.length > 0 && (itens.filter((item) => item.coletada).length / itens.length) * 100 >= 80
  },
  {
    id: 'campeao-da-copa',
    nome: 'Campeão da Copa',
    descricao: 'Completar 100% do álbum.',
    icone: '🏆',
    regra: (itens) => itens.length > 0 && (itens.filter((item) => item.coletada).length / itens.length) * 100 >= 100
  }
]

const getAchievementsFromTemplates = (itens) => {
  return achievementTemplates.map((template) => {
    const desbloqueada = template.regra(itens)
    const persistida = conquistasPersistidas.value.find((item) => item.id === template.id)

    return {
      ...template,
      desbloqueada,
      dataDesbloqueio: desbloqueada ? persistida?.dataDesbloqueio || new Date().toISOString() : null
    }
  })
}

export const useAlbum = () => {
  const { user } = useAuth()
  const busca = ref('')
  const filtro = ref('todos')

  const loadLastCollected = async () => {
    if (!user.value?.email) {
      lastCollected.value = []
      return
    }

    lastCollected.value = await getLastCollectedStickers(user.value.email, 10, sortOrder.value.toUpperCase())
  }

  const syncStateForUser = async () => {
    if (!user.value?.email) return

    lista.value = await getUserStickers(user.value.email)
    conquistasPersistidas.value = await getUserAchievements(user.value.email)
    await loadLastCollected()
  }

  watch(
    () => user.value?.email,
    async () => {
      await syncStateForUser()
    },
    { immediate: true }
  )

  watch(sortOrder, async () => {
    await loadLastCollected()
  })

  const marcarColetada = async (id) => {
    if (!user.value?.email) return
    const figurinha = lista.value.find((item) => item.id === id)
    if (!figurinha) return

    figurinha.coletada = !figurinha.coletada
    figurinha.collected_at = figurinha.coletada ? new Date().toISOString() : null

    await updateSticker(user.value.email, figurinha)

    const atualizadas = getAchievementsFromTemplates(lista.value)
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
    await saveAchievements(user.value.email, conquistasPersistidas.value)
    await loadLastCollected()
  }

  const toggleFavorite = async (id) => {
    if (!user.value?.email) return
    const figurinha = lista.value.find((item) => item.id === id)
    if (!figurinha) return

    figurinha.favorite = !figurinha.favorite
    await updateSticker(user.value.email, figurinha)
    await loadLastCollected()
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
  const percentualConclusao = computed(() => (total.value > 0 ? Math.round((coletadas.value / total.value) * 100) : 0))
  const faltantes = computed(() => total.value - coletadas.value)

  const colecoesCompletas = computed(() => {
    const agrupadas = lista.value.reduce((acc, item) => {
      if (!acc[item.selecao]) acc[item.selecao] = []
      acc[item.selecao].push(item)
      return acc
    }, {})

    return Object.values(agrupadas).filter((grupo) => grupo.every((item) => item.coletada)).length
  })

  const conquistas = computed(() => {
    const atualizadas = getAchievementsFromTemplates(lista.value)
    return atualizadas.map((conquista) => {
      const persistida = conquistasPersistidas.value.find((item) => item.id === conquista.id)
      if (!persistida) return conquista
      return {
        ...conquista,
        ...persistida,
        desbloqueada: conquista.desbloqueada || persistida.desbloqueada,
        dataDesbloqueio: persistida.desbloqueada ? persistida.dataDesbloqueio || conquista.dataDesbloqueio : null
      }
    })
  })

  const pontosTotais = computed(() => {
    return coletadas.value * 10 + raras.value * 5 + brilhantes.value * 8 + lista.value.filter((item) => item.favorite).length * 3
  })

  const nivel = computed(() => {
    const points = pontosTotais.value
    if (points < 100) return 'Bronze'
    if (points < 250) return 'Prata'
    if (points < 500) return 'Ouro'
    return 'Diamante'
  })

  const progressToNextLevel = computed(() => {
    const points = pontosTotais.value
    if (points < 100) return points / 100
    if (points < 250) return (points - 100) / 150
    if (points < 500) return (points - 250) / 250
    return 1
  })

  const pontosParaProximoNivel = computed(() => {
    const points = pontosTotais.value
    if (points < 100) return 100 - points
    if (points < 250) return 250 - points
    if (points < 500) return 500 - points
    return 0
  })

  const toggleSortOrder = () => {
    sortOrder.value = sortOrder.value === 'desc' ? 'asc' : 'desc'
  }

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
    faltantes,
    colecoesCompletas,
    conquistas,
    marcarColetada,
    toggleFavorite,
    pontosTotais,
    nivel,
    progressToNextLevel,
    pontosParaProximoNivel,
    lastCollected,
    sortOrder,
    toggleSortOrder
  }
}
