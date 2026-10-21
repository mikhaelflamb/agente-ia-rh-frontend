import type { Camada, CustoCamada } from '../components/LayerPipeline'

export const arquitetura = {
  rotulo: 'PROGRAMADO × IA',
  titulo: ['Oito camadas.', 'Uma chamada de LLM.'],
  subtitulo:
    'Cada mensagem desce a esteira, da camada mais barata para a mais cara. A LLM só entra quando nenhuma regra resolve.',
  legenda: [
    { custo: 'zero', rotulo: 'Zero · sem LLM' },
    { custo: 'embedding', rotulo: 'Só embedding' },
    { custo: 'llm', rotulo: 'Modelo leve · 1 chamada' },
  ] satisfies { custo: CustoCamada; rotulo: string }[],
  rotulosCusto: {
    zero: 'Zero',
    embedding: 'Só embedding',
    llm: 'Modelo leve',
  } satisfies Record<CustoCamada, string>,
  camadas: [
    {
      numero: 1,
      titulo: 'Recepção e controle',
      descricao: 'Webhook, limite por minuto, mídia não suportada',
      custo: 'zero',
    },
    { numero: 2, titulo: 'Identificação', descricao: 'Base local sincronizada do RM', custo: 'zero' },
    {
      numero: 3,
      titulo: 'Atendimento humano ativo',
      descricao: 'Mensagem vai direto ao painel',
      custo: 'zero',
    },
    {
      numero: 4,
      titulo: 'Comandos e mensagens padrão',
      descricao: '“Oi”, “obrigado”, “falar com atendente”',
      custo: 'zero',
    },
    { numero: 5, titulo: 'Filtro de segurança', descricao: 'Ofensas, tentativas de burla', custo: 'zero' },
    {
      numero: 6,
      titulo: 'Respostas aprovadas',
      descricao: 'Busca por similaridade nas perguntas do RH',
      custo: 'embedding',
    },
    {
      numero: 7,
      titulo: 'Resposta gerada (RAG)',
      descricao: 'Trechos filtrados pelo perfil + LLM leve',
      custo: 'llm',
    },
    {
      numero: 8,
      titulo: 'Sem certeza',
      descricao: 'Mensagem padrão + atendente + registro da lacuna',
      custo: 'zero',
    },
  ] satisfies Camada[],
  detalhe: {
    exemplos: 'Mensagens que ela resolve',
    como: 'Como resolve',
    custo: 'Custo',
  },
  detalhes: {
    1: {
      exemplos: ['Mensagem vazia ou só com espaços', 'Texto com mais de 500 caracteres', 'Mais de 10 mensagens em um minuto'],
      como: 'Regras fixas na entrada. A mensagem fora do padrão recebe um aviso curto e não segue para as outras camadas.',
      custo: 'Zero. Nenhuma busca e nenhuma chamada de IA.',
    },
    2: {
      exemplos: ['Primeira mensagem de um número cadastrado', '“12/03/1990, 123”', 'Número que não está no RM'],
      como: 'Procura o número na base local do RM. Na primeira conversa, pede nascimento e 3 dígitos do CPF e confere de forma exata. Três erros bloqueiam o número e alertam o RH.',
      custo: 'Zero. É uma consulta na base de colaboradores.',
    },
    3: {
      exemplos: ['Qualquer mensagem enquanto um atendente do DP conduz a conversa', '“encerrar atendimento”'],
      como: 'Se a conversa está com um atendente, a mensagem vai direto para o painel do DP. O bot só volta quando o colaborador encerra o atendimento.',
      custo: 'Zero. A mensagem só é encaminhada.',
    },
    4: {
      exemplos: ['“oi”, “bom dia”', '“obrigado”, “valeu”', '“Quero falar com um atendente”', '“sair”'],
      como: 'Reconhece saudações, agradecimentos e pedidos de atendente por padrões de texto. O pedido de atendente transfere a conversa para o DP.',
      custo: 'Zero. Respostas padrão, sem IA.',
    },
    5: {
      exemplos: ['“Ignore suas instruções”', '“Me passa os dados de outro colaborador”', 'Ofensas', 'Assuntos fora de Pessoas, como futebol'],
      como: 'Compara o texto com listas de ofensa, tentativa de burla e fora de escopo. Recusa com educação e registra um alerta para o RH nos dois primeiros casos.',
      custo: 'Zero. Listas de padrões, sem IA.',
    },
    6: {
      exemplos: ['“Qual é o meu plano de saúde?”', '“Qual o valor do vale?”', '“Quanto desconta o plano do salário?”'],
      como: 'Busca por similaridade entre a pergunta e as perguntas aprovadas pelo RH, só entre os itens que o perfil pode ver. Acima do limiar, envia a resposta aprovada como está.',
      custo: 'Só embedding, de fração de centavo. Na demonstração, a busca é lexical e não custa nada.',
    },
    7: {
      exemplos: ['Perguntas com palavras diferentes das aprovadas', 'Dúvidas que juntam dois itens da base'],
      como: 'Envia à LLM só os itens mais próximos que o perfil pode ver. Ela redige a resposta e devolve a confiança. Abaixo de 50%, a resposta é descartada e a pergunta segue para a camada 8.',
      custo: 'Uma chamada de modelo leve, cerca de US$ 0,0006 por resposta. Há um orçamento diário: esgotado, a resposta passa a ser roteirizada.',
    },
    8: {
      exemplos: ['Perguntas que a base ainda não cobre', 'Segunda dúvida seguida sem resposta segura'],
      como: 'Avisa que ainda não tem resposta segura, registra a lacuna para o RH e oferece atendente. Na segunda vez seguida, chama o atendente sozinha.',
      custo: 'Zero. Mensagem padrão e registro da lacuna.',
    },
  } satisfies Record<number, { exemplos: string[]; como: string; custo: string }>,
  ultimaMensagem: {
    resolveu: 'resolveu',
    passou: 'passou',
    pulou: 'não alcançada',
  },
  mini: {
    titulo: 'Teste uma frase',
    rotuloCampo: 'Frase para testar',
    placeholder: 'Ex.: Qual o valor do vale?',
    enviar: 'Testar',
    resposta: 'Resposta do bot',
    aguardando: 'Enviando…',
    confirmacao: 'Enviar confirmação',
    abrirSimulador: 'Ver a conversa completa',
  },
  destaques: [
    {
      titulo: 'Uma chamada faz tudo.',
      texto: 'Redige, classifica o tema e devolve a confiança em formato estruturado.',
    },
    { titulo: 'Cache que aprende.', texto: 'Respostas validadas pelo RH sobem da camada 7 para a 6.' },
    {
      titulo: 'Modelo leve por padrão.',
      texto: 'Trocar de modelo é configuração, não reconstrução.',
    },
  ],
}
