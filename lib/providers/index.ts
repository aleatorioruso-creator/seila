import type { Modality } from '@/lib/modalities'
import type { NormalizedResult } from '@/lib/types'
import { caixaProvider } from './provider-caixa'
import { mockProvider } from './provider-mock'

export interface Provider {
  getLatest: (m: Modality) => Promise<NormalizedResult>
}

function pickProvider(): Provider {
  const p = process.env.PROVIDER?.toLowerCase() || 'mock'
  if (p === 'caixa') return caixaProvider
  return mockProvider
}

export function getProvider(): Provider {
  return pickProvider()
}
