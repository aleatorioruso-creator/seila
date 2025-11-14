import type { Provider } from '.'
import type { Modality } from '@/lib/modalities'
import type { NormalizedResult } from '@/lib/types'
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

const MAP: Record<Modality, any> = { megasena: mega, quina, lotofacil, lotomania, duplasena, timemania, diadesorte, supersete, maismilionaria, federal, loteca }

export const mockProvider: Provider = {
  async getLatest(modality) {
    const data = MAP[modality]
    return {
      modalidade: modality,
      concurso: data.numero || 9999,
      dataApuracao: data.dataApuracao || new Date().toISOString(),
      dezenas: data.listaDezenas || data.dezenasSorteadasOrdemSorteio || [],
      arrecadacao:  data.valorArrecadado || 25000000,
      acumulou: data.acumulado ?? false,
      premiacao: (data.listaRateioPremio || []).map((p: any) => ({ faixa: p.descricaoFaixa, ganhadores: p.numeroDeGanhadores, valor: p.valorPremio })),
      proximoConcurso: { data: data.dataProximoConcurso, estimativa: data.valorEstimadoProximoConcurso }
    } satisfies NormalizedResult
  }
}