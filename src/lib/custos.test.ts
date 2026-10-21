import { describe, expect, it } from 'vitest'
import { custos } from '../content/custos'
import { calcularCusto, PREMISSAS } from './custos'

const [baixo, medio, alto] = custos.cenarios

describe('calcularCusto', () => {
  it('cenário baixo: 500 perguntas, 200 identificações', () => {
    const r = calcularCusto(baixo)
    expect(r.mensagensBot).toBe(1200)
    expect(r.mensagensPagas).toBe(200)
    expect(r.whatsapp).toBeCloseTo(7, 6)
    expect(r.llm).toBeCloseTo(0.927, 6)
    expect(r.total).toBeCloseTo(7.927, 6)
  })

  it('cenário médio: 1.500 perguntas, 300 identificações', () => {
    const r = calcularCusto(medio)
    expect(r.mensagensBot).toBe(3300)
    expect(r.mensagensPagas).toBe(2300)
    expect(r.whatsapp).toBeCloseTo(80.5, 6)
    expect(r.llm).toBeCloseTo(2.781, 6)
    expect(r.total).toBeCloseTo(83.281, 6)
    expect(r.porPergunta).toBeCloseTo(83.281 / 1500, 9)
  })

  it('cenário alto: 3.000 perguntas, 400 identificações', () => {
    const r = calcularCusto(alto)
    expect(r.mensagensBot).toBe(6400)
    expect(r.mensagensPagas).toBe(5400)
    expect(r.whatsapp).toBeCloseTo(189, 6)
    expect(r.llm).toBeCloseTo(5.562, 6)
    expect(r.total).toBeCloseTo(194.562, 6)
  })

  it('parâmetros explícitos iguais às premissas dão o mesmo resultado', () => {
    const explicito = calcularCusto({
      ...medio,
      mensagensPorPergunta: PREMISSAS.mensagensPorPergunta,
      fracaoLlm: PREMISSAS.fracaoLlm,
      numerosWhatsapp: PREMISSAS.numerosWhatsapp,
    })
    expect(explicito).toEqual(calcularCusto(medio))
  })

  it('dois números dobram a franquia grátis', () => {
    const r = calcularCusto({ ...medio, numerosWhatsapp: 2 })
    expect(r.mensagensPagas).toBe(1300)
    expect(r.whatsapp).toBeCloseTo(45.5, 6)
  })

  it('sem perguntas não divide por zero', () => {
    const r = calcularCusto({ perguntas: 0, identificacoes: 0 })
    expect(r.total).toBe(0)
    expect(r.porPergunta).toBe(0)
  })
})
