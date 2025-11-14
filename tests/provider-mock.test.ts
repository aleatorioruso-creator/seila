import { describe, it, expect } from 'vitest'
import { mockProvider } from '@/lib/providers/provider-mock'
import { MODALITIES, type Modality } from '@/lib/modalities'

const mods: Modality[] = MODALITIES

describe('mockProvider.getLatest normaliza resultados', () => {
  for (const m of mods) {
    it(`normaliza ${m}`, async () => {
      const r = await mockProvider.getLatest(m)
      expect(r.modalidade).toBe(m)
      expect(typeof r.concurso).toBe('number')
      expect(typeof r.dataApuracao).toBe('string')
      expect(Array.isArray(r.dezenas)).toBe(true)
      // campos opcionais não devem explodir o formato
      if (r.premiacao) {
        for (const p of r.premiacao) {
          expect(typeof p.faixa).toBe('string')
          expect(typeof p.ganhadores).toBe('number')
          expect(typeof p.valor).toBe('number')
        }
      }
    })
  }
})