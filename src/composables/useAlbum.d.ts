import type { ComputedRef, Ref } from 'vue'

export interface Sticker {
  id: number
  nome: string
  selecao: string
  foto: string
  raridade: string
  coletada: boolean
}

export interface Achievement {
  id: string
  nome: string
  descricao: string
  icone: string
  desbloqueada: boolean
  dataDesbloqueio: string | null
}

export function useAlbum(): {
  lista: Ref<Sticker[]>
  busca: Ref<string>
  filtro: Ref<string>
  resultado: ComputedRef<Sticker[]>
  total: ComputedRef<number>
  coletadas: ComputedRef<number>
  raras: ComputedRef<number>
  brilhantes: ComputedRef<number>
  percentualConclusao: ComputedRef<number>
  colecoesCompletas: ComputedRef<number>
  conquistas: ComputedRef<Achievement[]>
  marcarColetada(id: number): void
}
