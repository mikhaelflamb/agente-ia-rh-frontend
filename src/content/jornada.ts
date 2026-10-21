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
  faixa: {
    comResultado: (pergunta: string, perfil: string) =>
      `Última mensagem do simulador: “${pergunta}” (${perfil})`,
    semResultado: 'Envie uma dúvida no simulador e veja aqui o caminho que ela percorre.',
    link: 'Testar no simulador',
    antes: (camada: number) => `Resolvida antes da jornada de resposta (camada ${camada})`,
  },
  detalhe: {
    rotulo: 'Detalhe da etapa',
    ajuda: 'Clique numa etapa para ver o que acontece nela.',
    oQue: 'O que acontece',
    ia: 'Usa IA?',
    exemplo: 'Exemplo de mensagem do bot',
    semExemplo: 'Nesta etapa o bot não envia mensagem.',
  },
  detalhes: {
    inicio: {
      oQue: 'O colaborador escreve a dúvida no WhatsApp, do jeito dele. Não há menu nem palavra-chave. Antes de tudo, o sistema descarta mensagem vazia, longa demais ou em excesso.',
      ia: 'Não. São regras fixas de recepção e controle (camada 1).',
      exemplo: 'Recebi muitas mensagens em pouco tempo. Aguarde um instante e envie a sua dúvida de novo, por favor.',
    },
    'numero-rm': {
      oQue: 'O número do WhatsApp é procurado na base local, sincronizada com o RM. Ela traz o cargo, o nível e o contrato, que filtram tudo o que o colaborador pode ver.',
      ia: 'Não. É uma consulta na base de colaboradores (camada 2).',
      exemplo: null,
    },
    confirmacao: {
      oQue: 'Na primeira conversa, o bot pede a data de nascimento e os 3 primeiros dígitos do CPF. A dúvida enviada antes fica guardada e é respondida logo depois da confirmação.',
      ia: 'Não. A conferência é exata, sem interpretação (camada 2).',
      exemplo: 'Olá, Bruno! Eu sou o assistente de Pessoas. Para sua segurança, preciso confirmar quem é você. Envie a sua data de nascimento e os 3 primeiros dígitos do seu CPF, por exemplo: 12/03/1990, 123.',
    },
    certeza: {
      oQue: 'A pergunta é comparada com as perguntas aprovadas pelo RH para aquele perfil. Se uma delas é bem parecida, a resposta sai pronta. Se só há itens próximos, a IA redige a partir deles. Se nada serve, não há certeza.',
      ia: 'Em parte. A busca é por similaridade (camada 6), e só os casos sem resposta pronta vão para a LLM (camada 7).',
      exemplo: null,
    },
    resposta: {
      oQue: 'O colaborador recebe a resposta no tom do RH, com os dados do perfil dele. Uma resposta aprovada é enviada como o RH escreveu. Uma resposta gerada usa só os trechos que o perfil pode ver.',
      ia: 'Só quando a resposta é gerada (camada 7). Respostas aprovadas não chamam a LLM.',
      exemplo: 'Boa pergunta, Bruno. O seu plano é o CEN1 Nacional Enfermaria, da Bradesco Seguros. A mensalidade é de R$ 430,68, e o desconto em folha vai de 8% a 25%, conforme a faixa salarial.',
    },
    'nao-cadastrado': {
      oQue: 'O número não está no cadastro. O bot explica que o canal é exclusivo para colaboradores, orienta a atualizar o telefone no DP e não responde mais nada.',
      ia: 'Não. É uma mensagem fixa (camada 2).',
      exemplo: 'Olá! Este é um canal exclusivo para colaboradores, e não encontrei o seu número no nosso cadastro. Se você é colaborador, procure o Departamento Pessoal para atualizar o seu telefone.',
    },
    bloqueio: {
      oQue: 'Depois de 3 confirmações erradas, o canal é bloqueado para aquele número e o RH recebe um alerta. A liberação é feita pelo DP.',
      ia: 'Não. É uma regra fixa de segurança (camada 2).',
      exemplo: 'Por segurança, o atendimento por este canal foi bloqueado depois de 3 tentativas sem sucesso. Procure o Departamento Pessoal para liberar o acesso.',
    },
    'oferece-atendente': {
      oQue: 'Sem resposta segura, o bot não inventa. Ele avisa, registra a dúvida como lacuna para o RH e oferece um atendente. Na segunda vez seguida, chama o atendente sozinho.',
      ia: 'Não. É uma mensagem padrão (camada 8). A lacuna registrada ajuda o RH a ampliar a base.',
      exemplo: 'Bruno, ainda não tenho uma resposta segura para essa pergunta. Anotei a dúvida para a equipe de Pessoas. Se quiser, escreva "atendente" que eu chamo uma pessoa para falar com você.',
    },
    atendente: {
      oQue: 'Uma pessoa do DP assume a conversa no mesmo WhatsApp. Enquanto isso, o bot só encaminha as mensagens. O colaborador volta ao bot escrevendo "encerrar atendimento".',
      ia: 'Não. O pedido de atendente é reconhecido por regra (camada 4), e o atendimento é humano (camada 3).',
      exemplo: 'Certo, Bruno. Vou chamar uma pessoa da equipe de Pessoas para continuar com você. O atendimento humano funciona de segunda a sexta, das 8h às 18h.',
    },
  } satisfies Record<IdEtapa, { oQue: string; ia: string; exemplo: string | null }>,
}
