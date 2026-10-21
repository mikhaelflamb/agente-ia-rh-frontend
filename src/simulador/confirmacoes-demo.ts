// Dados de confirmação dos perfis de teste, copiados de src/data/perfis.json do back-end.
// O /api/perfis remove nascimento e CPF de propósito (o agente não expõe dados de confirmação),
// então o simulador guarda aqui os valores para a pílula "Enviar confirmação". São fictícios.

export const confirmacoesDemo: Record<string, string> = {
  ana: '14/02/1992, 381',
  bruno: '12/03/1990, 123',
  carla: '05/09/1985, 547',
  diego: '30/07/2003, 902',
}
