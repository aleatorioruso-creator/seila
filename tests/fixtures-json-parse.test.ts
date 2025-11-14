import { describe, it, expect } from 'vitest'
import mega from '@/public/fixtures/megasena.json'
import quina from '@/public/fixtures/quina.json'
import lotofacil from '@/public/fixtures/lotofacil.json'
import lotomania from '@/public/fixtures/lotomania.json'
import duplasena from '@/public/fixtures/duplasena.json'
import timemania from '@/public/fixtures/timemania.json'
import diadesorte from '@/public/fixtures/diadesorte.json'
import supersete from '@/public/fixtures/supersete.json'
import maismilionaria from '@/public/fixtures/maismilionaria.json'
import federal from '@/public/fixtures/federal.json'
import loteca from '@/public/fixtures/loteca.json'

const all = { mega, quina, lotofacil, lotomania, duplasena, timemania, diadesorte, supersete, maismilionaria, federal, loteca }

describe('fixtures JSON são válidas e possuem campos mínimos', () => {
  for (const [name, data] of Object.entries(all)) {
    it(`${name} carrega e possui numero + dataApuracao`, () => {
      expect(data).toBeTruthy()
      expect(typeof data.numero).toBe('number')
      expect(typeof data.dataApuracao).toBe('string')
      expect(Array.isArray(data.listaDezenas)).toBe(true)
      expect(typeof data.acumulado).toBe('boolean')
      expect(Array.isArray(data.listaRateioPremio)).toBe(true)
    })
  }
})