import { describe, expect, it } from 'vitest'
import { calcularConquistas, getStorageKeyForUser } from '@/composables/useAlbum'

describe('getStorageKeyForUser', () => {
  it('gera chaves diferentes para contas diferentes', () => {
    expect(getStorageKeyForUser('albumStickers', 'ana@email.com')).not.toBe(
      getStorageKeyForUser('albumStickers', 'bia@email.com')
    )
  })
})

describe('calcularConquistas', () => {
  it('desbloqueia conquistas conforme o progresso do álbum', () => {
    const stickers = [
      { id: 1, coletada: true, raridade: 'comum', selecao: 'Brasil' },
      { id: 2, coletada: true, raridade: 'rara', selecao: 'Argentina' },
      { id: 3, coletada: true, raridade: 'rara', selecao: 'França' },
      { id: 4, coletada: true, raridade: 'brilhante', selecao: 'Portugal' },
      { id: 5, coletada: true, raridade: 'rara', selecao: 'Bélgica' },
      { id: 6, coletada: true, raridade: 'rara', selecao: 'Croácia' },
      { id: 7, coletada: true, raridade: 'comum', selecao: 'Inglaterra' },
      { id: 8, coletada: true, raridade: 'comum', selecao: 'Alemanha' },
      { id: 9, coletada: true, raridade: 'rara', selecao: 'Holanda' },
      { id: 10, coletada: true, raridade: 'rara', selecao: 'França' },
      { id: 11, coletada: true, raridade: 'comum', selecao: 'Coreia do Sul' },
      { id: 12, coletada: true, raridade: 'brilhante', selecao: 'Brasil' },
      { id: 13, coletada: true, raridade: 'brilhante', selecao: 'França' }
    ]

    const resultado = calcularConquistas(stickers)
    const byId = Object.fromEntries(resultado.map((item) => [item.id, item]))

    expect(byId['primeira-figurinha'].desbloqueada).toBe(true)
    expect(byId['iniciante'].desbloqueada).toBe(true)
    expect(byId['colecionador'].desbloqueada).toBe(false)
    expect(byId['album-em-construcao'].desbloqueada).toBe(false)
    expect(byId['cacador-de-raras'].desbloqueada).toBe(true)
    expect(byId['especialista-em-raras'].desbloqueada).toBe(false)
    expect(byId['brilho-inicial'].desbloqueada).toBe(true)
    expect(byId['mestre-das-brilhantes'].desbloqueada).toBe(false)
    expect(byId['album-quase-completo'].desbloqueada).toBe(true)
    expect(byId['campeao-da-copa'].desbloqueada).toBe(true)
  })
})
