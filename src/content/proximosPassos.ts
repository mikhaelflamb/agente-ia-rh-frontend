export const proximosPassos = {
  rotulo: 'RISCOS E PRÓXIMOS PASSOS',
  titulo: ['O que pode atrasar', 'não é técnico.'],
  subtitulo: 'Telefones no RM, parecer do jurídico e o modelo de atendente humano.',
  rotuloRisco: 'RISCO',
  riscos: [
    {
      titulo: 'Telefones desatualizados no RM',
      mitigacao: 'Medir a cobertura antes do piloto; mensagem clara de como atualizar.',
    },
    {
      titulo: 'Atraso no parecer jurídico',
      mitigacao: 'Enviar este documento e o fluxo de identificação ao jurídico já.',
    },
    {
      titulo: 'Transbordo sem equipe escalada',
      mitigacao: 'Alinhar com o RH antes do desenvolvimento; horário claro.',
    },
    {
      titulo: 'Resposta errada com confiança',
      mitigacao: 'Só responde com trecho da base; auditoria semanal no piloto.',
    },
    {
      titulo: 'Política da Meta para IA',
      mitigacao: 'Uso específico e interno; confirmar o enquadramento no cadastro da conta.',
    },
    {
      titulo: 'Preferência por áudio',
      mitigacao: 'Medir no piloto; transcrição como evolução.',
    },
  ],
  tituloPassos: 'Próximos passos',
  colunas: [
    {
      titulo: 'RH',
      passos: [
        { titulo: 'Alinhar o modelo de transbordo e quem atende.' },
        { titulo: 'Enviar a tabela do VA/VR e o tom de voz.' },
        { titulo: 'Levar ao jurídico para parecer escrito.' },
        { titulo: 'Indicar validadores e o canal dos alertas.' },
      ],
    },
    {
      titulo: 'TI',
      passos: [
        { titulo: 'Medir celulares válidos no RM com o Otácio.' },
        { titulo: 'Número dedicado e verificação no Meta Business.' },
        { titulo: 'Definir provedor de LLM e hospedagem.' },
        { titulo: 'Levantar o volume atual de dúvidas do DP.' },
      ],
    },
    {
      titulo: 'TI + RH',
      passos: [
        {
          titulo:
            'Montar o roteiro de testes do piloto: perguntas por perfil, fora de escopo e tentativas de burla.',
        },
      ],
    },
  ],
  tituloDecisoes: 'Decisões em aberto',
  decisoes: [
    'Atendente no WhatsApp ou só contatos?',
    'Dados da confirmação e validade da sessão',
    'Retenção das conversas',
    'Canal dos alertas',
    'Horário e equipe de atendimento',
    'Plano de Saúde: faixa ou desconto?',
    'Provedor de LLM',
    'Painel próprio ou contratado',
  ],
}
