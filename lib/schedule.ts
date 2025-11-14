import type { Modality } from './modalities'

// Padrões atuais (ajuste facilmente aqui)
const DATA: Record<Modality, { days: string[]; time: string }> = {
  megasena:     { days: ['Ter','Qui','Sáb'], time: '21:00' },
  quina:        { days: ['Seg','Ter','Qua','Qui','Sex','Sáb'], time: '21:00' },
  duplasena:    { days: ['Seg','Qua','Sex'], time: '21:00' },
  lotofacil:    { days: ['Seg','Ter','Qua','Qui','Sex','Sáb'], time: '21:00' },
  lotomania:    { days: ['Seg','Qua','Sex'], time: '21:00' },
  timemania:    { days: ['Ter','Qui','Sáb'], time: '21:00' },
  diadesorte:   { days: ['Ter','Qui','Sáb'], time: '21:00' },
  supersete:    { days: ['Seg','Qua','Sex'], time: '21:00' },
  maismilionaria:{ days: ['Qua','Sáb'], time: '21:00' },
  federal:      { days: ['Qua','Sáb'], time: '20:00' },
  loteca:       { days: ['Seg'], time: '21:00' },
}

export const getSchedule = (m: Modality) => DATA[m]