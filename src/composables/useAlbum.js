import { ref, computed } from 'vue'
import { stickers } from '../data/stickers'

const STORAGE_KEY = 'albumStickers'

const loadStickers = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    if (Array.isArray(stored) && stored.length > 0) {
      return stored
    }
  } catch {
    // Ignorar e usar as figurinhas padrão
  }

  return stickers.map((item) => ({ ...item }))
}

const saveStickers = (list) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

const lista = ref(loadStickers())

export function useAlbum() {
  const busca = ref('')
  const filtro = ref('todos')

  const marcarColetada = (id) => {
    const figurinha = lista.value.find((item) => item.id === id)
    if (!figurinha) return

    figurinha.coletada = !figurinha.coletada
    saveStickers(lista.value)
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

  const coletadas = computed(() =>
    lista.value.filter((item) => item.coletada).length
  )

  return {
    lista,
    busca,
    filtro,
    resultado,
    total,
    coletadas,
    marcarColetada
  }
}
