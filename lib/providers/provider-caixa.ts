import type { Provider } from '.'
import type { Modality } from '@/lib/modalities'
import type { NormalizedResult } from '@/lib/types'

const endpoints: Record<Modality,string> = {
  megasena: 'https://servicebus2.caixa.gov.br/portaldeloterias/api/megasena',
  quina: 'https://servicebus2.caixa.gov.br/portaldeloterias/api/quina',
  lotofacil: 'https://servicebus2.caixa.gov.br/portaldeloterias/api/lotofacil',
  lotomania: 'https://servicebus2.caixa.gov.br/portaldeloterias/api/lotomania',
  duplasena: 'https://servicebus2.caixa.gov.br/portaldeloterias/api/duplasena',
  timemania: 'https://servicebus2.caixa.gov.br/portaldeloterias/api/timemania',
  diadesorte: 'https://servicebus2.caixa.gov.br/portaldeloterias/api/diadesorte',
  supersete: 'https://servicebus2.caixa.gov.br/portaldeloterias/api/supersete',
  maismilionaria: 'https://servicebus2.caixa.gov.br/portaldeloterias/api/maismilionaria',
  federal: 'https://servicebus2.caixa.gov.br/portaldeloterias/api/federal',
  loteca: 'https://servicebus2.caixa.gov.br/portaldeloterias/api/loteca'
}

function toNumber(x: any): number | null {
  if (x === null || typeof x === 'undefined') return null
  if (typeof x === 'number') return Number.isFinite(x) ? x : null

  const trimmed = String(x).trim()
  if (!trimmed) return null

  const hasComma = trimmed.includes(',')
  let cleaned = trimmed.replace(/[^0-9.,+-]/g, '')

  if (hasComma) {
    cleaned = cleaned.replace(/\./g, '').replace(',', '.')
  } else {
    const dotCount = (cleaned.match(/\./g) || []).length
    if (dotCount > 1) {
      cleaned = cleaned.replace(/\./g, '')
    } else if (dotCount === 1) {
      const [, decimals = ''] = cleaned.split('.')
      if (decimals.length === 3) {
        cleaned = cleaned.replace(/\./g, '')
      }
    }
  }

  const n = Number(cleaned)
  return Number.isFinite(n) ? n : null
}

function normalize(modalidade: Modality, data: any): NormalizedResult {
  const concurso = data?.numero ?? data?.numeroConcurso ?? data?.concurso ?? 0
  const dataApuracao = data?.dataApuracao ?? data?.data ?? data?.dtApuracao ?? ''
  const dezenas: string[] = data?.dezenasSorteadasOrdemSorteio ?? data?.listaDezenas ?? data?.listaDezenasOrdemSorteio ?? []
  const arrecadacao = toNumber(data?.valorArrecadado ?? data?.arrecadacaoTotal ?? data?.arrecadacao)
  const acumulou = typeof data?.acumulado === 'boolean' ? data?.acumulado : data?.acumulou

  const premiacao = (data?.listaRateioPremio || data?.premiacao || [])
    .map((p: any) => ({
      faixa: p?.descricaoFaixa || p?.faixa || 'Faixa',
      ganhadores: Number(p?.numeroDeGanhadores ?? p?.ganhadores ?? 0),
      valor: toNumber(p?.valorPremio ?? p?.valor ?? 0) || 0
    }))

  const proximoConcurso = {
    data: data?.dataProximoConcurso ?? data?.proximoConcurso ?? null,
    estimativa: toNumber(data?.valorEstimadoProximoConcurso)
  }

  return { modalidade, concurso, dataApuracao, dezenas, arrecadacao, acumulou, premiacao, proximoConcurso }
}

export const caixaProvider: Provider = {
  async getLatest(modality) {
    const url = endpoints[modality]
    const res = await fetch(url, { cache: 'no-store' })
    if (!res.ok) throw new Error(`Falha CAIXA: ${res.status}`)
    const json = await res.json()
    // Alguns endpoints retornam o objeto direto; outros, dentro de { resultado: {...} }
    const data = json?.resultado ?? json
    return normalize(modality, data)
  }
}