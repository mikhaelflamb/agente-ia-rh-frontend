import type { Mensagem } from '../components/PhoneMock'

export type IconePrincipio = 'base' | 'conversa' | 'ia' | 'perfil' | 'incremental' | 'rastreavel'

export interface Principio {
  icone: IconePrincipio
  titulo: string
  texto: string
  variante: 'padrao' | 'wine' | 'dark'
}

export const visaoGeral = {
  rotulo: 'GRUPO FLAMBOYANT · TECNOLOGIA DA INFORMAÇÃO',
  titulo: 'Agente de IA de Pessoas.',
  subtitulo: 'Dúvidas de RH respondidas no WhatsApp, 24 horas por dia, só com o que o RH aprovou.',
  botoes: [
    { rotulo: 'Ver a jornada', to: '/jornada', variante: 'cheio' },
    { rotulo: 'Ver os custos', to: '/custos', variante: 'contorno' },
  ] as const,
  conversa: [
    { de: 'colaborador', texto: 'oi, entrei dia 18, vou receber o vale esse mês?' },
    {
      de: 'agente',
      texto:
        'Oi, Ana! Antes de continuar, me confirma sua data de nascimento e os 3 primeiros dígitos do seu CPF?',
    },
    { de: 'colaborador', texto: '12/03/1990, 123' },
    {
      de: 'agente',
      texto:
        'Obrigado, Ana. Como você entrou depois da compra mensal (por volta do dia 15), vai receber o valor proporcional neste mês e o mês seguinte integral. O cartão Ticket fica disponível no DP cerca de 7 dias após a admissão.',
    },
  ] satisfies Mensagem[],
  numeros: [
    { valor: '510', legenda: 'colaboradores, com margem para 550' },
    { valor: '8', legenda: 'camadas, da regra fixa à LLM' },
    { valor: '1', legenda: 'chamada de LLM por pergunta' },
  ],
  tituloPrincipios: 'Seis princípios.',
  principios: [
    {
      icone: 'base',
      titulo: 'Só responde o que está na base.',
      texto: 'Sem certeza, não inventa: encaminha para um humano.',
      variante: 'wine',
    },
    {
      icone: 'conversa',
      titulo: 'Conversa livre, sem menus.',
      texto: 'O colaborador escreve como quiser; a IA interpreta.',
      variante: 'padrao',
    },
    {
      icone: 'ia',
      titulo: 'IA só onde agrega.',
      texto: 'Tudo que é previsível é programado, para reduzir custo e risco.',
      variante: 'padrao',
    },
    {
      icone: 'perfil',
      titulo: 'Personalizado pelo perfil.',
      texto: 'Cargo, nível, contrato, área e unidade vêm do TOTVS RM.',
      variante: 'padrao',
    },
    {
      icone: 'incremental',
      titulo: 'Base incremental.',
      texto: 'Cada tema novo entra como conteúdo, sem mudar o sistema.',
      variante: 'padrao',
    },
    {
      icone: 'rastreavel',
      titulo: 'Rastreável.',
      texto: 'Toda conversa fica registrada para validação do RH.',
      variante: 'dark',
    },
  ] satisfies Principio[],
}
