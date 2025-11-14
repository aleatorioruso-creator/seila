export type NormalizedResult = {
  modalidade: string
  concurso: number
  dataApuracao: string
  dezenas: string[]
  arrecadacao?: number | null
  acumulou?: boolean | null
  premiacao?: Array<{ faixa: string; ganhadores: number; valor: number }>
  proximoConcurso?: { data?: string | null; estimativa?: number | null }
}

export function brl(n?: number | null) {
  if (typeof n !== 'number') return null
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function formatResult(r: NormalizedResult) {
  const dt = new Date(r.dataApuracao)
  const data = isNaN(dt.getTime()) ? r.dataApuracao : dt.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' })
  return {
    numero: r.concurso,
    data,
    dezenas: r.dezenas,
    arrecadacao: brl(r.arrecadacao ?? undefined),
    acumulou: r.acumulou,
    premiacao: r.premiacao?.map(p => ({ ...p, valor: brl(p.valor) }))
  }
}