#!/usr/bin/env node
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const fixturesDir = path.join(__dirname, '..', 'public', 'fixtures')

const BRL = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
})

async function loadFixture(file) {
  const raw = await readFile(path.join(fixturesDir, file), 'utf8')
  try {
    return JSON.parse(raw)
  } catch (error) {
    throw new Error(`Falha ao converter ${file}: ${(error && error.message) || error}`)
  }
}

function formatCurrency(value) {
  return typeof value === 'number' ? BRL.format(value) : '—'
}

function formatDezenas(values) {
  if (!Array.isArray(values) || values.length === 0) return '—'
  return values.join(', ')
}

function formatPremios(rateio = []) {
  if (!Array.isArray(rateio) || rateio.length === 0) return 'Sem rateio informado'
  const faixa = rateio[0]
  if (!faixa) return 'Sem rateio informado'
  const label = faixa.descricaoFaixa || 'Faixa principal'
  const ganhadores = typeof faixa.numeroDeGanhadores === 'number' ? `${faixa.numeroDeGanhadores} ganhador(es)` : 'ganhadores N/D'
  const valor = formatCurrency(faixa.valorPremio)
  return `${label}: ${ganhadores}, prêmio ${valor}`
}

function formatProximo(data, valor) {
  if (!data && typeof valor !== 'number') return 'Próximo concurso não informado'
  const partes = []
  if (data) partes.push(`Data ${data}`)
  if (typeof valor === 'number') partes.push(`Estimado ${formatCurrency(valor)}`)
  return partes.join(' · ')
}

async function main() {
  const files = (await readdir(fixturesDir)).filter((file) => file.endsWith('.json')).sort()
  if (files.length === 0) {
    console.log('Nenhuma fixture encontrada.')
    return
  }

  console.log('=== Resumo das fixtures das loterias CAIXA ===\n')

  const stats = {
    arrecadado: 0,
    concursos: 0,
  }

  for (const file of files) {
    const fixture = await loadFixture(file)
    stats.concursos += 1
    if (typeof fixture.valorArrecadado === 'number') {
      stats.arrecadado += fixture.valorArrecadado
    }

    const modalidade = file.replace('.json', '').toUpperCase()
    const header = `${modalidade} · Concurso ${fixture.numero ?? 'N/D'} (${fixture.dataApuracao ?? 'data não informada'})`
    const dezenas = `Dezenas: ${formatDezenas(fixture.listaDezenas)}`
    const arrecadacao = `Arrecadação: ${formatCurrency(fixture.valorArrecadado)}`
    const rateio = formatPremios(fixture.listaRateioPremio)
    const proximo = formatProximo(fixture.dataProximoConcurso, fixture.valorEstimadoProximoConcurso)

    console.log(header)
    console.log(`  ${dezenas}`)
    console.log(`  ${arrecadacao}`)
    console.log(`  ${rateio}`)
    console.log(`  ${proximo}`)
    console.log('')
  }

  console.log('Total de concursos nas fixtures:', stats.concursos)
  console.log('Somatório arrecadado:', formatCurrency(stats.arrecadado))
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
