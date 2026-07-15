export interface Sticker {
  id: number
  nome: string
  selecao: string
  foto: string
  raridade: string
  coletada: boolean
  favorite?: boolean
}

export const stickers: Sticker[]
