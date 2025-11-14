import { NextRequest, NextResponse } from 'next/server'
import { getProvider } from '@/lib/providers'
import { ModalitySchema } from '@/lib/modalities'

export async function GET(req: NextRequest) {
  const modalityParam = req.nextUrl.searchParams.get('modality') || 'megasena'
  const parse = ModalitySchema.safeParse(modalityParam)
  if (!parse.success) return NextResponse.json({ error: 'modalidade inválida' }, { status: 400 })

  const provider = getProvider()
  const data = await provider.getLatest(parse.data)
  return NextResponse.json(data)
}