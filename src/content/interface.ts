// Textos fixos da interface (topo, paginação, rodapé e componentes compartilhados)

export const topo = {
  marca: 'Pessoas Flamboyant',
  menu: 'Menu',
  rotuloNav: 'Telas',
  api: {
    sigla: 'API',
    carregando: 'Verificando API',
    online: 'API conectada',
    offline: 'API offline',
  },
  camada7: (modo: 'claude' | 'roteirizado') =>
    `Camada 7: ${modo === 'claude' ? 'Claude' : 'Roteirizado'}`,
}

export const paginacao = {
  rotuloNav: 'Paginação entre telas',
  contador: (atual: number, total: number) => `${atual} de ${total}`,
}

export const rodape = {
  texto:
    'Documento de produto consolidado em 20/10/2026 · Mikhael Maia (TI) · Renata Guimarães (RH)',
  fontes: [
    { rotulo: 'Pricing · Meta', url: 'https://developers.secure.facebook.com/docs/whatsapp/pricing' },
    {
      rotulo: 'Preços 2026 · respond.io',
      url: 'https://respond.io/blog/whatsapp-pricing-change-2026',
    },
    {
      rotulo: 'Política de IA · respond.io',
      url: 'https://respond.io/blog/whatsapp-general-purpose-chatbots-ban',
    },
  ],
}

export const celular = {
  rotulo: 'Exemplo de conversa no celular',
  nome: 'Pessoas Flamboyant',
  conta: 'toque para dados do contato',
  digitando: 'digitando…',
  hora: '9:41',
  hoje: 'Hoje',
  aviso: 'Mensagens de demonstração. Dados fictícios.',
  campo: 'Mensagem',
  autores: { colaborador: 'Colaborador: ', agente: 'Agente: ', atendente: 'Atendente do DP: ' },
}

export const comum = {
  sim: 'sim',
  nao: 'não',
  portao: (nome: string) => `Portão: ${nome}`,
  legendaCusto: 'Legenda de custo',
  fluxoJornada: 'Fluxo da jornada do colaborador',
}

export const naoEncontrada = {
  titulo: 'Página não encontrada',
  rotulo: 'ERRO 404',
  subtitulo: 'O endereço não corresponde a nenhuma das 11 telas. Volte ao início e use o menu do topo.',
  botao: 'Ir para a Visão geral',
}

/** Título da aba do navegador */
export const tituloAba = (tela: string) => `${tela} | Agente de IA de Pessoas`
