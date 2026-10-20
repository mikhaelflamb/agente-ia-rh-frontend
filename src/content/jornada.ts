export type IdEtapa =
  | 'inicio'
  | 'numero-rm'
  | 'confirmacao'
  | 'certeza'
  | 'resposta'
  | 'nao-cadastrado'
  | 'bloqueio'
  | 'oferece-atendente'
  | 'atendente'

export interface EtapaJornada {
  id: IdEtapa
  texto: string
  tipo: 'acao' | 'pergunta' | 'resposta' | 'alerta' | 'atendente'
}

export interface RamoJornada {
  /** Etapa principal de onde sai o desvio */
  origem: IdEtapa
  passos: { condicao: string; etapa: EtapaJornada }[]
}

export const jornada = {
  rotulo: 'JORNADA DO COLABORADOR',
  titulo: 'O colaborador só escreve a dúvida.',
  subtitulo: 'Identificação, escolha da resposta e transbordo acontecem por trás.',
  etapas: [
    { id: 'inicio', texto: 'Colaborador envia mensagem', tipo: 'acao' },
    { id: 'numero-rm', texto: 'Número está no RM?', tipo: 'pergunta' },
    { id: 'confirmacao', texto: 'Confirma nascimento + dígitos do CPF', tipo: 'acao' },
    { id: 'certeza', texto: 'Base tem certeza?', tipo: 'pergunta' },
    { id: 'resposta', texto: 'Resposta no tom do RH', tipo: 'resposta' },
  ] satisfies EtapaJornada[],
  ramos: [
    {
      origem: 'numero-rm',
      passos: [
        {
          condicao: 'não',
          etapa: { id: 'nao-cadastrado', texto: 'Canal exclusivo: orienta o cadastro', tipo: 'acao' },
        },
      ],
    },
    {
      origem: 'confirmacao',
      passos: [
        {
          condicao: '3 erros',
          etapa: { id: 'bloqueio', texto: 'Bloqueio + alerta ao RH', tipo: 'alerta' },
        },
      ],
    },
    {
      origem: 'certeza',
      passos: [
        {
          condicao: 'não',
          etapa: {
            id: 'oferece-atendente',
            texto: 'Oferece atendente e registra a lacuna',
            tipo: 'acao',
          },
        },
        {
          condicao: 'aceita',
          etapa: { id: 'atendente', texto: 'Atendente do DP assume no WhatsApp', tipo: 'atendente' },
        },
      ],
    },
  ] satisfies RamoJornada[],
  nota: 'A confirmação de dados só é pedida na primeira conversa ou quando a sessão vence.',
}
