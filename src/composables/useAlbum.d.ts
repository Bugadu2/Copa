import type { ComputedRef, Ref } from 'vue'

export interface Sticker {
  id: number
  nome: string
  selecao: string
  foto: string
  coletada: boolean
}

export function useAlbum(): {
  lista: Ref<Sticker[]>
  busca: Ref<string>
  filtro: Ref<string>
  resultado: ComputedRef<Sticker[]>
  total: ComputedRef<number>
  coletadas: ComputedRef<number>
  marcarColetada(id: number): void
}
