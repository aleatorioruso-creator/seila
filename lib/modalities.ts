import { z } from 'zod'

export const MODALITIES = [
  'megasena','quina','lotofacil','lotomania','duplasena','timemania','diadesorte','supersete','maismilionaria','federal','loteca'
] as const

export type Modality = typeof MODALITIES[number]
export const ModalitySchema = z.enum(MODALITIES)

export function modalityLabel(m: Modality) {
  const map: Record<Modality,string> = {
    megasena:'Mega-Sena', quina:'Quina', lotofacil:'Lotofácil', lotomania:'Lotomania', duplasena:'Dupla Sena', timemania:'Timemania', diadesorte:'Dia de Sorte', supersete:'Super Sete', maismilionaria:'+Milionária', federal:'Loteria Federal', loteca:'Loteca'
  }
  return map[m]
}