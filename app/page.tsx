'use client'

import { useEffect, useMemo, useState } from 'react'
import { CalendarDays, Clock, RefreshCw, Upload, Trophy } from 'lucide-react'
import { MODALITIES, Modality, modalityLabel } from '@/lib/modalities'
import { formatResult, NormalizedResult } from '@/lib/types'
import { getSchedule } from '@/lib/schedule'

export default function HomePage() {
  const [modality, setModality] = useState<Modality>('megasena')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<NormalizedResult | null>(null)

  const schedule = useMemo(() => getSchedule(modality), [modality])

  async function fetchLatest() {
    setLoading(true); setError(null)
    try {
      const res = await fetch(`/api/results?modality=${modality}`)
      if (!res.ok) throw new Error(`Erro ${res.status}`)
      const data: NormalizedResult = await res.json()
      setResult(data)
    } catch (e: any) {
      setError(e.message || 'Falha ao buscar resultados')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchLatest() }, [modality])

  const f = result ? formatResult(result) : null

  return (
    <main className="space-y-6">
      <section className="card flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-sm text-mute">Modalidade</label>
          <div className="flex flex-wrap gap-2">
            {MODALITIES.map(m => (
              <button key={m}
                onClick={() => setModality(m)}
                className={`badge ${m===modality ? 'ring-2 ring-brand-600 bg-white/10' : 'hover:bg-white/10'}`}
                aria-pressed={m===modality}
              >{modalityLabel(m)}</button>
            ))}
          </div>
          <div className="ms-auto flex items-center gap-2">
            <button onClick={fetchLatest} className="badge hover:bg-white/10" title="Atualizar">
              <RefreshCw size={16}/> Atualizar
            </button>
            <a
              className="badge hover:bg-white/10"
              href={`/api/results/export?modality=${modality}`}
              title="Exportar JSON"
            >
              <Upload size={16}/> Exportar
            </a>
          </div>
        </div>

        {loading && (
          <div className="grid grid-cols-2 gap-3">
            {Array.from({ length: 6 }).map((_,i) => <div key={i} className="skeleton" />)}
          </div>
        )}

        {error && (
          <p className="text-red-400 text-sm">{error}</p>
        )}

        {!loading && !error && result && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="badge"><Trophy size={16}/>Concurso {f?.numero}</span>
              <span className="badge"><CalendarDays size={16}/>{f?.data}</span>
              {f?.arrecadacao && (
                <span className="badge">Arrecadação: {f.arrecadacao}</span>
              )}
              {typeof f?.acumulou !== 'undefined' && (
                <span className="badge">{f.acumulou ? 'Acumulou' : 'Teve ganhador'}</span>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {f?.dezenas?.map((d, i) => (
                <div key={i} className="pill">{d}</div>
              ))}
            </div>

            {f?.premiacao?.length ? (
              <div className="grid md:grid-cols-3 gap-3">
                {f.premiacao.map((p, i) => (
                  <div key={i} className="card">
                    <div className="text-sm text-mute">{p.faixa}</div>
                    <div className="text-xl font-semibold">{p.valor}</div>
                    <div className="text-xs text-mute">{p.ganhadores} ganhadores</div>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="card flex items-center gap-3">
              <Clock size={18}/>
              <div className="text-sm">
                <div className="text-mute">Próximo sorteio (padrão)</div>
                <div className="font-medium">{schedule.days.join(' • ')} às {schedule.time} — Brasília</div>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  )
}