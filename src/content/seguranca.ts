export const seguranca = {
  rotulo: 'IDENTIFICAÇÃO E SEGURANÇA',
  titulo: 'Telefone + confirmação.',
  subtitulo:
    'Nenhum tema é respondido antes disso, nem no piloto. Combinação sujeita ao parecer do jurídico.',
  fatores: [
    {
      rotulo: '1º FATOR',
      titulo: 'O número está no RM.',
      texto: 'Só colaboradores ativos, pela base local sincronizada diariamente.',
    },
    {
      rotulo: '2º FATOR',
      titulo: 'Nascimento + 3 dígitos do CPF.',
      texto:
        'Sessão válida por um período (sugestão: 30 dias por aparelho). Três erros bloqueiam.',
    },
  ],
  passos: [
    { titulo: 'Número procurado na base local do RM.' },
    { titulo: 'Não encontrado: mensagem padrão, sem LLM.' },
    { titulo: 'Encontrado: cumprimenta pelo nome e pede a confirmação.' },
    { titulo: 'Confirmado: sessão aberta; não pede de novo.' },
    { titulo: 'Três erros: bloqueio temporário e alerta ao RH.' },
  ],
  aviso: 'Pré-requisito: medir a cobertura de celulares válidos no RM antes do piloto.',
  tituloLgpd: 'LGPD',
  lgpd: [
    { titulo: 'Base legal por escrito', texto: 'Finalidade e retenção definidas pelo jurídico.' },
    { titulo: 'Aviso na 1ª conversa', texto: 'Curto, com link para a política completa.' },
    {
      titulo: 'Mínimo para a LLM',
      texto: 'Perfil resumido, sem CPF nem nascimento. Sem uso para treino.',
    },
    { titulo: 'Acesso registrado', texto: 'Só RH e TI responsável, com log de quem acessou.' },
  ],
}
