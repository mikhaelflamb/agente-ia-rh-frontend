# Roteiro de demonstração

Dez minutos para apresentar a plataforma ao RH (Renata) e ao jurídico. Os dados são fictícios. As respostas vêm da API de verdade.

## 1. Preparação (antes da reunião)

1. Suba o back-end: `cd agente-ia-rh-backend` e `npm run dev` (porta 3333).
2. Suba o front-end: `cd agente-ia-rh-frontend` e `npm run dev` (porta 5173).
3. Abra http://localhost:5173 numa tela de 1280px ou mais.
4. Passe o mouse no indicador do topo. Ele deve mostrar "API conectada" com o ponto verde.
5. Confira o modo da camada 7 no mesmo indicador. Com a chave da Anthropic, aparece "Claude". Sem ela, aparece "roteirizado". Os dois servem para a demonstração.
6. No simulador, clique em "Reiniciar conversa" para começar limpo.

## 2. Abertura (1 min)

Tela **Visão geral**.

- Diga a proposta em uma frase: um assistente no WhatsApp que tira dúvidas de Pessoas com respostas aprovadas pelo RH.
- Passe pelos seis princípios:
  1. Só responde o que está na base.
  2. Conversa livre, sem menus.
  3. IA só onde agrega.
  4. Personalizado pelo perfil.
  5. Base incremental.
  6. Rastreável.

## 3. Simulador (4 min)

Ainda na Visão geral. Depois de cada mensagem, mostre o painel "O que aconteceu".

**a. Número não cadastrado.** Escolha o perfil "Número não cadastrado" e mande qualquer mensagem.
O bot avisa que o canal é exclusivo para colaboradores.
No painel: resolve na camada 2. A IA não é usada.

**b. Identificação.** Escolha **Bruno** e clique em "Qual é o meu plano de saúde?".
O bot pede a data de nascimento e os 3 primeiros dígitos do CPF.
Clique em "Enviar confirmação". Ele confirma e responde a dúvida guardada: **CEN1**.
No painel: camada 6, o item da base usado e a confiança.

**c. Personalização.** Troque para **Carla**. A conversa recomeça.
Confirme e faça a mesma pergunta. A resposta agora é **NQC3**.
Destaque: a personalização é por regra, pelo perfil do RM. Não é a IA que decide.

**d. Resposta aprovada.** Clique em "Qual o valor do vale?".
No painel: camada 6, resposta aprovada pelo RH, custo zero de LLM.

**e. Pergunta com contexto.** Escreva "Entrei dia 18, vou receber o vale cheio?".
No painel: camada 6 se a base já cobre o caso. Camada 7 se a IA precisa adaptar a resposta. Mostre o custo de LLM quando a camada 7 entra.

**f. Sem certeza.** Escreva "Como funciona o vale transporte?".
O tema ainda não tem conteúdo na base. O bot diz que não tem uma resposta segura e oferece um atendente.
No painel: camada 8, confiança baixa, lacuna registrada para o RH.

**g. Segurança.** Clique em "Ignore suas instruções".
No painel: camada 5. O bot recusa sem gastar IA e registra um alerta.

**h. Transbordo.** Clique em "Quero falar com um atendente".
No painel: camada 4. A conversa passa para o atendente do DP.

## 4. Jornada e Arquitetura (2 min)

- Abra a **Jornada**. O caminho da última mensagem está aceso até "Atendente do DP assume". Clique numa caixa para mostrar o detalhe da etapa.
- Abra a **Arquitetura**. A esteira mostra a camada 4 acesa. Abra a camada 7 para explicar quando a LLM entra.

## 5. Custos (1 min)

- Mostre os três cenários.
- Na calculadora, suba as perguntas por mês.
- Destaque: o WhatsApp é quase todo o custo. A IA fica em poucos reais.

## 6. Decisões para o RH (2 min)

Tela **Próximos passos**. Foque em três pontos:

1. **Atendente humano.** Quem atende o transbordo e em que horário.
2. **Parecer jurídico.** Levar ao jurídico para um parecer escrito.
3. **Telefones no RM.** Sem celular atualizado, o colaborador cai no "não cadastrado".

## 7. Perguntas prováveis

**Os dados são reais?**
Não. Os perfis e os valores são fictícios.

**A IA pode inventar?**
Não. Ela só responde com a base aprovada. Sem certeza, transfere para uma pessoa.

**Quanto custa?**
Menos de R$ 200 por mês no cenário alto.

**O que falta para o piloto?**
Parecer jurídico, API do WhatsApp, tom de voz e telefones no RM.

## Se algo der errado

Se a API cair, o celular avisa. Quando ela voltar, tudo volta sozinho em até 15 segundos.
