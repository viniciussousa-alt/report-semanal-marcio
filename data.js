// Gerado automaticamente pela atualização agendada. Não editar à mão.
const SNAPSHOT = "2026-12-08T07:32";
const TODAY = "2026-12-08";
const DATA = {
 "inicio": "2026-09-28",
 "fim": "2026-12-17",
 "ferias": {
  "ini": "2026-10-13",
  "fim": "2026-10-25"
 },
 "jira": [
  {
   "key": "BI-77",
   "board": "BI",
   "frente": "jelou",
   "titulo": "Jelou · atendente indisponível recebeu transferência de chat",
   "status": "done",
   "prio": "Medium",
   "created": "2026-12-03",
   "since": "2026-12-07",
   "updated": "2026-12-07",
   "horas": 0,
   "done": "2026-12-07",
   "proxy": true,
   "due": null,
   "ctx": "Uma atendente estava com status de indisponível no Jelou e mesmo assim recebeu um chat transferido. O caso foi aberto no suporte da Jelou (ticket 23239) com prints, com o Márcio em cópia. Em 07/12 a Jelou informou que identificou a falha e aplicou um ajuste interno; o atendimento foi avisado de que o operador ausente não recebe mais chats.",
   "next": "nenhum: card concluído; reabrir com a Jelou se o problema voltar",
   "updates": [
    {
     "d": "2026-12-07",
     "h": "17:05",
     "t": "A Jelou corrigiu a falha; atendimento avisado no #tech-support de que o operador ausente não recebe mais chats. Card concluído."
    },
    {
     "d": "2026-12-03",
     "h": "15:09",
     "t": "Chamado aberto no suporte da Jelou com evidências; card fica bloqueado aguardando a resposta."
    }
   ],
   "info": "O status de indisponível voltou a ser respeitado, evitando chats parados com quem não está atendendo."
  },
  {
   "key": "BI-76",
   "board": "BI",
   "frente": "jelou",
   "titulo": "Jelou · contato duplicado de motorista",
   "status": "done",
   "prio": "Medium",
   "created": "2026-12-01",
   "since": "2026-12-02",
   "updated": "2026-12-02",
   "horas": 0.25,
   "done": "2026-12-02",
   "proxy": true,
   "due": null,
   "ctx": "O atendimento viu a mesma motorista abrir duas conversas com o mesmo número. A análise mostrou que ela entrou pelos números de Atendimento e de Operações SFS, que levam à mesma fila.",
   "next": "nenhum; retorno dado e confirmado pelo atendimento",
   "updates": [
    {
     "d": "2026-12-02",
     "h": "09:27",
     "t": "Explicação registrada: comportamento esperado quando o motorista usa mais de um número oficial. Card concluído."
    }
   ],
   "info": "Não é falha da plataforma: o mesmo motorista pode abrir conversa por mais de um número da Shippify."
  },
  {
   "key": "PROD-298",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "Jelou · Webcontinental: link de rastreio automático no WhatsApp quando o entregador sai para entrega",
   "status": "todo",
   "prio": "High",
   "created": "2026-11-30",
   "since": "2026-11-30",
   "updated": "2026-12-03",
   "horas": 0.5,
   "done": null,
   "proxy": false,
   "due": null,
   "ctx": "Teste de envio automático, pelo WhatsApp, do link de acompanhamento da entrega para o cliente da Webcontinental no momento em que o entregador sai para a rota.",
   "next": "agendar com a responsável pela dash a ativação das configurações e então rodar os testes",
   "updates": [
    {
     "d": "2026-12-03",
     "h": "11:58",
     "t": "Testes travados: algumas configurações da dash estão desligadas e não há permissão para ativá-las; será marcada uma conversa para a ativação."
    }
   ],
   "info": "O cliente final passa a receber o link de rastreio sozinho, o que reduz contatos perguntando onde está o pedido."
  },
  {
   "key": "PROD-299",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "Jelou · erro ao baixar relatórios da plataforma (Ticket #23136)",
   "status": "done",
   "prio": "High",
   "created": "2026-11-30",
   "since": "2026-11-30",
   "updated": "2026-11-30",
   "horas": 1,
   "done": "2026-11-30",
   "proxy": true,
   "due": null,
   "ctx": "Nenhum relatório baixava pela plataforma, em todos os canais. O erro foi reportado à Jelou com gravação de tela; a Jelou publicou uma correção no mesmo dia e o download foi validado.",
   "next": "nenhum: card concluído",
   "updates": [
    {
     "d": "2026-11-30",
     "h": "11:38",
     "t": "Erro reportado e reproduzido em vídeo; a Jelou está corrigindo e mandou o relatório do Food de novembro como alternativa."
    },
    {
     "d": "2026-11-30",
     "h": "16:09",
     "t": "A Jelou publicou a correção; o download de relatórios foi testado e voltou a funcionar. Card concluído."
    }
   ],
   "info": "Os relatórios do Jelou voltaram a ser baixados direto pela plataforma, sem depender de pedidos manuais."
  },
  {
   "key": "PROD-300",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "Jelou · perfil só para alterar horários das filas (Ticket #23137)",
   "status": "done",
   "prio": "Medium",
   "created": "2026-11-30",
   "since": "2026-12-02",
   "updated": "2026-12-02",
   "horas": 5,
   "done": "2026-12-02",
   "proxy": true,
   "due": null,
   "ctx": "A operação queria ajustar sozinha os horários das filas de atendimento sem poder desativar ou excluir filas, porque elas estão ligadas ao Brain (o robô de atendimento). Com a Jelou foi criado um perfil específico que só permite editar o horário das filas que o usuário supervisiona.",
   "next": "nenhum; perfil liberado e manual entregue à liderança do atendimento",
   "updates": [
    {
     "d": "2026-12-02",
     "h": "16:30",
     "t": "Perfil liberado para a liderança do atendimento, com manual passo a passo, para 5 filas (Aprovação de cadastro, Alocações SFS, Suporte em rota, Outros assuntos CX e Suporte financeiro). Card concluído."
    },
    {
     "d": "2026-12-02",
     "h": "16:05",
     "t": "Após os ajustes da Jelou, o perfil de teste foi validado: permite editar o horário das filas sem criar usuários, criar equipes, desativar ou excluir filas."
    },
    {
     "d": "2026-12-02",
     "h": "09:38",
     "t": "Esclarecido à Jelou (com cópia ao Márcio) que não se trata de tempos de resposta nem de mensagens automáticas: é editar o horário das filas que o usuário supervisiona. Vídeo do fluxo reenviado; segue bloqueado aguardando a Jelou."
    },
    {
     "d": "2026-12-01",
     "h": "16:54",
     "t": "Cobrança reenviada ao endereço correto da Jelou; ela voltou a perguntar qual parâmetro de tempo precisa ser editável."
    },
    {
     "d": "2026-12-01",
     "h": "09:05",
     "t": "Enviado à Jelou um vídeo mostrando o ajuste de horário que o usuário precisa fazer; o tempo de espera da fila pode ficar no padrão de 1 hora. Card bloqueado à espera da Jelou. Atenção: os últimos e-mails foram para um endereço que devolve erro e precisam ser reenviados."
    },
    {
     "d": "2026-11-30",
     "h": "16:52",
     "t": "Dois perfis de teste avaliados com a Jelou: os bloqueios funcionaram, mas falta liberar a alteração do horário das filas. A Jelou pediu para indicarmos exatamente qual tempo precisa ser editável; o retorno ficou para 01/12."
    },
    {
     "d": "2026-11-30",
     "h": "11:55",
     "t": "Pedido aberto com a Jelou; ela confirmou que não existe perfil tão específico e que exigiria desenvolvimento. Enviado o escopo: pode editar horários, não pode desativar nem excluir filas."
    }
   ],
   "info": "A liderança do atendimento passou a mudar sozinha os horários das filas, sem risco de quebrar o robô de atendimento."
  },
  {
   "key": "BI-75",
   "board": "BI",
   "frente": "jelou",
   "titulo": "Jelou · restringir envio de campanhas a analistas e gestão (Operações SFS)",
   "status": "done",
   "prio": "High",
   "created": "2026-11-30",
   "since": "2026-12-01",
   "updated": "2026-12-01",
   "horas": 0.25,
   "done": "2026-12-01",
   "proxy": true,
   "due": null,
   "ctx": "Operações SFS pediu para concentrar o disparo de campanhas em analistas e gestão, para reduzir envios que falham e mensagens repetidas para os mesmos contatos. Dois analistas seguem liberados e seis assistentes foram bloqueados; com o bloqueio eles perdem todo o acesso à plataforma, inclusive relatórios, o que foi alinhado com a área.",
   "next": "nenhum: card concluído",
   "updates": [
    {
     "d": "2026-11-30",
     "h": "15:26",
     "t": "Bloqueio aplicado: 2 analistas mantidos e 6 assistentes de Operações SFS sem acesso; pedida a validação da área no #tech-support."
    },
    {
     "d": "2026-12-01",
     "h": "10:48",
     "t": "Card concluído: o envio de campanhas ficou restrito a analistas e gestão de Operações SFS."
    }
   ],
   "info": "Menos gente disparando campanhas significa menos envios falhos e repetidos, o que ajuda a segurar o custo do Jelou."
  },
  {
   "key": "BI-73",
   "board": "BI",
   "frente": "jelou",
   "titulo": "Jelou · registrar o resultado dos atendimentos de captação de entregadores",
   "status": "done",
   "prio": "High",
   "created": "2026-11-25",
   "since": "2026-11-27",
   "updated": "2026-11-27",
   "horas": 1,
   "done": "2026-11-27",
   "proxy": false,
   "due": null,
   "ctx": "O time de Comunidade pediu 17 novas marcações para registrar o resultado das conversas de captação de entregadores (ex.: modalidade não atende, sem CNPJ/MEI, desistência). Foram usadas as Etiquetas do Jelou, que saem em coluna própria no relatório; as 17 etiquetas foram cadastradas no número da Comunidade em 27/11 e conferidas no relatório \"Casos\".",
   "next": "acompanhar o uso das etiquetas pelo time de Comunidade e avaliar levar o modelo a outros números",
   "updates": [
    {
     "d": "2026-11-27",
     "h": "09:21",
     "t": "17 etiquetas de captação cadastradas no número da Comunidade e testadas no relatório \"Casos\"; time avisado e card concluído no prazo combinado."
    },
    {
     "d": "2026-11-26",
     "h": "14:50",
     "t": "Time ajustou os nomes na planilha; proposto prazo de entrega para amanhã, 27/11."
    },
    {
     "d": "2026-11-26",
     "h": "11:22",
     "t": "Comunidade aprovou o uso de Etiquetas. Pedido ajuste dos nomes que passam do limite de 25 caracteres antes de definir prazo; card marcado como bloqueado aguardando o ajuste."
    },
    {
     "d": "2026-11-25",
     "h": "16:28",
     "t": "Confirmado que a coluna Etiquetas sai no relatório; alertado que a etiqueta fica salva no contato do motorista e aparece nos próximos atendimentos. Aguardando o time decidir."
    },
    {
     "d": "2026-11-25",
     "h": "16:15",
     "t": "Card criado a partir do pedido no #tech-support, com o histórico da conversa e a nova proposta de usar Etiquetas."
    }
   ],
   "info": "Permite ao time de Comunidade medir, por relatório, quantos entregadores abordados seguiram ou desistiram e por quê, sem planilha paralela."
  },
  {
   "key": "SRGDT-3",
   "board": "SRGDT",
   "frente": "seg",
   "titulo": "SRG · vincular e-mail corporativo e telefone de todos os colaboradores no Midpoint",
   "status": "todo",
   "prio": "Medium",
   "created": "2026-11-24",
   "since": "2026-11-24",
   "updated": "2026-11-24",
   "horas": 0,
   "done": null,
   "proxy": false,
   "due": null,
   "ctx": "Cadastrar no Midpoint, para a empresa toda, o e-mail corporativo e o número de telefone em uso de cada colaborador ativo, a partir de uma planilha base validada com os gestores de cada time. A planilha fica com acesso restrito ao time de SRG por conter dados pessoais.",
   "next": "levantar a lista de colaboradores ativos com o RH e montar a planilha base",
   "updates": [
    {
     "d": "2026-11-24",
     "h": "10:31",
     "t": "Card criado no backlog com escopo, passo a passo e critérios de aceite."
    }
   ],
   "info": "Saber qual número e qual e-mail pertencem a cada pessoa facilita controlar e retirar acessos quando alguém muda de time ou sai da empresa."
  },
  {
   "key": "PROD-297",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "Jelou · perfil para criar campanhas e ver o relatório, sem criar modelos",
   "status": "done",
   "prio": "Medium",
   "created": "2026-11-24",
   "since": "2026-11-24",
   "updated": "2026-11-24",
   "horas": 1,
   "done": "2026-11-24",
   "proxy": false,
   "due": null,
   "ctx": "A separação entre criar modelos e criar campanhas funcionou, mas quem perdeu a permissão de criar modelos também perdeu o acesso ao relatório de campanhas. A Jelou criou um perfil novo, em teste, que cria campanhas e vê o relatório, sem criar modelos; o teste foi aprovado no mesmo dia.",
   "next": "atribuir o novo perfil a quem dispara campanhas, retirar o perfil antigo, dar um nome definitivo ao perfil e atualizar o manual de acessos",
   "updates": [
    {
     "d": "2026-11-24",
     "h": "14:38",
     "t": "Jelou criou o perfil \"Gerente Campañas prueba\" (cria campanhas e vê o relatório, sem criar modelos); teste feito e aprovado, card concluído."
    },
    {
     "d": "2026-11-24",
     "h": "11:22",
     "t": "Times avisados de que a visualização do relatório de campanhas fica pendente até a Jelou responder; por enquanto passam a quantidade de envios manualmente."
    },
    {
     "d": "2026-11-24",
     "h": "11:21",
     "t": "E-mail enviado à Jelou, com o Márcio e a gerente de conta em cópia, pedindo o novo perfil de acesso."
    }
   ],
   "info": "Os times precisam ver o resultado das próprias campanhas sem ganhar de volta a permissão de criar modelos."
  },
  {
   "key": "PROD-296",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "Jelou · agrupamento de mensagens de serviço para reduzir custo",
   "status": "done",
   "prio": "Medium",
   "created": "2026-11-24",
   "since": "2026-11-24",
   "updated": "2026-11-24",
   "horas": 1.5,
   "done": "2026-11-24",
   "proxy": true,
   "due": null,
   "ctx": "A Jelou passou a agrupar mensagens de serviço: textos seguidos que o atendente manda na mesma conversa chegam ao entregador como uma única mensagem. A Jelou explicou onde ativar (Monitoramento > Configurações > Agrupamento de mensagens, com tempo de espera de 1 a 20 segundos). A configuração vale para a empresa toda e só afeta mensagens de atendentes, não as do bot.",
   "next": "acompanhar nas próximas faturas a queda no número de mensagens de serviço cobradas",
   "updates": [
    {
     "d": "2026-11-24",
     "h": "11:55",
     "t": "Agrupamento ativado e testado: funcionou corretamente. Card encerrado."
    },
    {
     "d": "2026-11-24",
     "h": "11:21",
     "t": "A Jelou explicou como o recurso funciona e onde ativá-lo no Monitoramento."
    },
    {
     "d": "2026-11-24",
     "h": "09:53",
     "t": "E-mail enviado ao suporte da Jelou, com o Márcio e a gerente de conta em cópia, pedindo vídeo do procedimento; a Jelou abriu o chamado 23034."
    }
   ],
   "info": "Com menos mensagens cobradas por conversa, o custo de mensagens de serviço do Jelou tende a cair sem mudar o atendimento."
  },
  {
   "key": "BI-72",
   "board": "BI",
   "frente": "jelou",
   "titulo": "Jelou · pedido do atendimento para ligar aos entregadores pela plataforma",
   "status": "done",
   "prio": "Medium",
   "created": "2026-11-23",
   "since": "2026-12-07",
   "updated": "2026-12-07",
   "horas": 0,
   "done": "2026-12-07",
   "proxy": false,
   "due": null,
   "ctx": "O atendimento operacional pediu no #tech-support uma função de ligação no Jelou para falar direto com os entregadores. O tema já é avaliado no PROD-293 (ligações de WhatsApp via Jelou). Em 07/12 o atendimento foi informado de que a proposta e o fluxo das ligações chegaram da Jelou e que os custos estão em avaliação.",
   "next": "nenhum: card concluído; a decisão segue no PROD-293",
   "updates": [
    {
     "d": "2026-12-07",
     "h": "17:25",
     "t": "Retorno dado ao atendimento: proposta e fluxo das ligações recebidos da Jelou, custos em avaliação; se aprovado, será marcada uma apresentação ao time. Card concluído."
    },
    {
     "d": "2026-11-23",
     "h": "14:38",
     "t": "Retorno dado ao atendimento: a ideia já está em avaliação, com atenção ao custo alto que a Meta cobra pelas ligações."
    },
    {
     "d": "2026-11-23",
     "h": "14:10",
     "t": "Pedido vinculado ao PROD-293, onde a proposta de ligações da Jelou está em análise."
    }
   ],
   "info": "Mostra que a necessidade de ligar para os entregadores vem da própria operação; a decisão depende do custo das ligações."
  },
  {
   "key": "BI-71",
   "board": "BI",
   "frente": "jelou",
   "titulo": "Jelou · reativar filas de Suporte Financeiro e Aprovação de Cadastro",
   "status": "done",
   "prio": "Medium",
   "created": "2026-11-20",
   "since": "2026-11-23",
   "updated": "2026-11-23",
   "horas": 0.25,
   "done": "2026-11-23",
   "proxy": false,
   "due": null,
   "ctx": "No feriado de 20/11 a área tentou pausar a fila de Suporte Financeiro e acabou excluindo as filas de Suporte Financeiro e Cadastro por engano. As duas foram reativadas.",
   "next": "—",
   "updates": [
    {
     "d": "2026-11-23",
     "h": "10:19",
     "t": "Filas de Suporte Financeiro e Aprovação de Cadastro reativadas. Orientado que mudanças em filas sejam pedidas com antecedência ao time de Tecnologia, porque elas afetam o WhatsApp e o widget."
    }
   ],
   "info": "Devolveu o atendimento de financeiro e de cadastro aos motoristas, que tinha parado após as filas serem apagadas sem querer."
  },
  {
   "key": "BI-70",
   "board": "BI",
   "frente": "jelou",
   "titulo": "Jelou · menu exclusivo para Boticário e Autoglass na fila de Alocação SFS",
   "status": "done",
   "prio": "Medium",
   "created": "2026-11-18",
   "since": "2026-11-23",
   "updated": "2026-11-23",
   "horas": 0.25,
   "done": "2026-11-23",
   "proxy": true,
   "due": null,
   "ctx": "Opções O Boticário e Autoglass incluídas no menu de WhatsApp da fila de Alocação SFS, com uma equipe própria (\"Pilotos\") para atender essas operações.",
   "next": "—",
   "updates": [
    {
     "d": "2026-11-23",
     "h": "13:59",
     "t": "Concluído: filas criadas e o menu da fila de Alocação SFS (O Boticário e Autoglass, equipe \"Pilotos\") funcionando corretamente."
    },
    {
     "d": "2026-11-19",
     "h": "09:33",
     "t": "Menu com O Boticário e Autoglass criado e equipe \"Pilotos\" configurada; falta Operações informar o horário de atendimento para o fluxo funcionar 100%."
    }
   ],
   "info": "Facilita o acompanhamento das operações de Boticário e Autoglass, separando esses atendimentos dentro da fila de SFS."
  },
  {
   "key": "BI-69",
   "board": "BI",
   "frente": "jelou",
   "titulo": "Jelou · unificar filas de SFS e restringir acesso ao monitor",
   "status": "done",
   "prio": "Medium",
   "created": "2026-11-17",
   "since": "2026-11-18",
   "updated": "2026-11-18",
   "horas": 0.25,
   "done": "2026-11-18",
   "proxy": false,
   "due": null,
   "ctx": "Pedido de Operações SFS para juntar as filas 'Quero Rotas' e 'Alocação de SFS' em uma só dentro do Jelou e deixar o monitor visível apenas para analistas e gestão.",
   "next": "concluído",
   "updates": [
    {
     "d": "2026-11-18",
     "h": "09:17",
     "t": "Concluído: 6 usuários removidos do monitor e filas 'Quero Rotas' e 'Alocação de SFS' unificadas em 'Alocações SFS'; retorno dado a Operações."
    }
   ],
   "info": "O atendimento de SFS passou a ter uma fila única e o monitor ficou visível só para analistas e gestão, protegendo os dados da operação."
  },
  {
   "key": "PROD-294",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "Jelou · permissões separadas para modelos e campanhas + limite diário de envios",
   "status": "done",
   "prio": "High",
   "created": "2026-11-16",
   "since": "2026-11-24",
   "updated": "2026-11-24",
   "horas": 1,
   "done": "2026-11-24",
   "proxy": true,
   "due": null,
   "ctx": "Pedido à Jelou para que algumas pessoas só possam enviar campanhas (sem criar modelos) e para travar um limite de envios por dia em cada número/time. Depois de várias rodadas de teste, a Jelou corrigiu o perfil \"Criador de campanhas\" em 23/11 e a separação foi validada em 24/11. O limite diário de envios não existe hoje na plataforma e é tratado à parte com a gerente de conta.",
   "next": "trava de limite diário de envios segue à parte com a gerente de conta da Jelou",
   "updates": [
    {
     "d": "2026-11-24",
     "h": "09:24",
     "t": "Confirmação enviada à Jelou e card encerrado."
    },
    {
     "d": "2026-11-24",
     "h": "09:22",
     "t": "Teste com o usuário de teste aprovado: com o perfil \"Criador de campanhas\" ele envia campanhas, mas não consegue criar modelos."
    },
    {
     "d": "2026-11-24",
     "h": "08:55",
     "t": "Acesso de criação de modelos retirado de quem não deve criar modelos, com aviso aos times."
    },
    {
     "d": "2026-11-23",
     "h": "20:00",
     "t": "Jelou informou que ajustou as permissões do perfil \"Criador de campanhas\" e pediu nova validação em até 12 horas (antes, sair da conta e limpar o cache do navegador); sem retorno, o chamado será encerrado."
    },
    {
     "d": "2026-11-23",
     "h": "12:14",
     "t": "O chamado anterior foi encerrado pela Jelou por falta de resposta (o teste não pôde ser feito no feriado de 20/11). Caso reenviado com um usuário de teste que só tem o perfil \"Criador de campanhas\" e mesmo assim cria modelos; a Jelou abriu um novo chamado."
    },
    {
     "d": "2026-11-19",
     "h": "14:31",
     "t": "Jelou verificou que a usuária de teste estava com os dois perfis novos ao mesmo tempo (criador de modelos e de campanhas), o que explica ela ainda ver os dois módulos."
    },
    {
     "d": "2026-11-19",
     "h": "08:31",
     "t": "Novo teste com uma usuária sem perfil de administrador: o erro continua (ainda vê modelos e campanhas). Retorno enviado à Jelou."
    },
    {
     "d": "2026-11-17",
     "h": "08:44",
     "t": "Jelou recebeu o resultado do teste e vai revisar os perfis de acesso; card bloqueado até a resposta, sem prazo informado."
    },
    {
     "d": "2026-11-16",
     "h": "16:55",
     "t": "Teste dos novos perfis falhou: com 'Gerente de campanhas' o usuário ainda vê modelos e campanhas; só com 'Criação de campanhas' não vê nenhum dos dois. Retorno enviado à Jelou."
    },
    {
     "d": "2026-11-16",
     "h": "16:44",
     "t": "Primeiros passos feitos: perfis definidos por usuário e aplicados na plataforma para teste."
    },
    {
     "d": "2026-11-16",
     "h": "15:28",
     "t": "Jelou criou dois perfis novos (criador de modelos e criador de campanhas); o limite diário é requisito novo e deve ser tratado com a gerente de conta."
    },
    {
     "d": "2026-11-16",
     "h": "14:26",
     "t": "Pedido enviado à Jelou (chamado #22874): separar permissões de modelos e campanhas e criar trava de limite diário de envios."
    }
   ],
   "info": "Dá controle sobre o que é enviado no WhatsApp e ajuda a conter o custo do Jelou, evitando que um time dispare além do combinado."
  },
  {
   "key": "PROD-293",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "Jelou · ligações de WhatsApp entre atendente e motorista (análise da proposta)",
   "status": "blocked",
   "prio": "Medium",
   "created": "2026-11-16",
   "since": "2026-12-02",
   "updated": "2026-12-07",
   "horas": 1.75,
   "done": null,
   "proxy": false,
   "due": null,
   "ctx": "A Jelou respondeu as dúvidas e enviou a proposta: usa os números atuais, o motorista precisa autorizar as ligações, até 100 ligações atendidas por dia por motorista, funciona só no navegador. Custo: implantação única de US$ 1.600 + US$ 0,028 por minuto; prazo de cerca de 1 mês e meio após o aceite; dá para fazer piloto com um número e um time. Em 17/11 foram enviadas dúvidas sobre custo, limites, ligações recebidas e gravações; o card aguarda a resposta da Jelou. Em 07/12 a proposta voltou a ser avaliada: a liderança de Operações abriu uma consulta com os líderes para saber se as ligações resolvem problemas reais de alocação e captação antes de decidir.",
   "next": "reunir a opinião dos líderes de Operações e, com os custos, decidir se a implantação segue",
   "updates": [
    {
     "d": "2026-12-07",
     "h": "19:20",
     "t": "Vídeo da demonstração enviado ao Márcio e à liderança de Operações; a operação abriu um grupo com os líderes para avaliar onde as ligações ajudam (alocação e captação), riscos e volume de mensagens por rota."
    },
    {
     "d": "2026-12-02",
     "h": "16:50",
     "t": "A Jelou vai enviar o documento da proposta mesmo sabendo que ele não resolve a necessidade; o documento serve para justificar à operação a complexidade do processo. Card bloqueado aguardando o envio."
    },
    {
     "d": "2026-12-02",
     "h": "11:45",
     "t": "Informado à Jelou que aguardamos a documentação por e-mail e que provavelmente não seguiremos com as ligações. A Jelou confirmou que o pedido de autorização da ligação pode ir como mensagem de serviço (mais barata); a Shippify respondeu que o maior impacto é no fluxo de atendimento, não só no custo."
    },
    {
     "d": "2026-11-24",
     "h": "13:20",
     "t": "A Jelou perguntou para quando a Shippify prevê definir, comercialmente, as ligações entre atendente e motorista."
    },
    {
     "d": "2026-11-23",
     "h": "14:39",
     "t": "Reunião com a Jelou marcada para quarta 25/11 às 15h para tratar das ligações; card voltou para andamento. Um novo pedido do atendimento (BI-72) para ligar aos entregadores pelo Jelou passou a ser acompanhado aqui."
    },
    {
     "d": "2026-11-19",
     "h": "14:06",
     "t": "Jelou propôs datas para a reunião de escopo: segunda 23/11 (11h30 ou 15h) ou terça 24/11 (15h)."
    },
    {
     "d": "2026-11-19",
     "h": "10:13",
     "t": "Respondido à Jelou com disponibilidade para a próxima semana para a reunião de escopo das ligações."
    },
    {
     "d": "2026-11-17",
     "h": "09:36",
     "t": "Dúvidas enviadas à Jelou antes da aprovação comercial: como o motorista autoriza as ligações, composição do custo (campanha + US$ 0,028/min, taxa de US$ 1.600), limites diários, ligações recebidas e tempo de guarda das gravações."
    },
    {
     "d": "2026-11-16",
     "h": "09:00",
     "t": "Jelou enviou respostas técnicas, custos (US$ 1.600 de implantação + US$ 0,028/min) e prazo (~1,5 mês após aceite)."
    }
   ],
   "info": "Avalia a proposta para o atendimento ligar para o motorista pelo próprio WhatsApp, sem usar telefone pessoal; o card registra custos e regras antes de decidir."
  },
  {
   "key": "PROD-291",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "Jelou · relatórios de campanhas por categoria (marketing x serviço) e conferência da fatura de outubro",
   "status": "done",
   "prio": "Medium",
   "created": "2026-11-13",
   "since": "2026-11-24",
   "updated": "2026-11-24",
   "horas": 2,
   "done": "2026-11-24",
   "proxy": true,
   "due": null,
   "ctx": "Os totais do relatório enviado pelo suporte da Jelou não batiam com a fatura de outubro (serviço 242 mil x 199 mil cobrados). O faturamento da Jelou confirmou que o suporte mandou o relatório errado. Com os relatórios corretos baixados da plataforma, os números bateram com a fatura.",
   "next": "usar os relatórios da plataforma para conferir as próximas faturas e seguir com o dashboard de envios por número/time",
   "updates": [
    {
     "d": "2026-11-24",
     "h": "09:37",
     "t": "Relatórios corretos baixados da plataforma: os números bateram com a fatura de outubro, que está correta. Card encerrado."
    },
    {
     "d": "2026-11-23",
     "h": "16:19",
     "t": "A Jelou enviou o material mostrando onde baixar os relatórios de consumo na plataforma (marketing/utilidade, licenças e serviço), depois de o faturamento deles admitir que o suporte tinha mandado o relatório errado."
    },
    {
     "d": "2026-11-19",
     "h": "11:00",
     "t": "Gerente de conta da Jelou levou a diferença ao time de faturamento deles (relatório soma 242.716 mensagens de serviço x 199.356 na fatura)."
    },
    {
     "d": "2026-11-18",
     "h": "09:45",
     "t": "A resposta da Jelou não explica a diferença: o problema é de volume (242 mil mensagens de serviço no relatório x 199 mil na fatura), e a cobrança por usuário não muda essa contagem; a diferença de marketing também ficou sem resposta. Card segue bloqueado."
    },
    {
     "d": "2026-11-16",
     "h": "10:47",
     "t": "Resumo da conferência registrado: além da diferença em serviço, o Márcio apontou diferença em marketing (fatura ~173 mil x relatório ~212 mil). Cobrar a Jelou se não houver retorno até 18/11."
    },
    {
     "d": "2026-11-13",
     "h": "23:47",
     "t": "Jelou informou que vai revisar internamente a fatura e os dados para validar as diferenças apontadas."
    },
    {
     "d": "2026-11-13",
     "h": "15:53",
     "t": "Diferença entre relatório e fatura enviada formalmente à Jelou, com a soma por canal para conferência."
    }
   ],
   "info": "Card que acompanha a conferência da conta do Jelou: separar quanto custou marketing e quanto custou serviço e confirmar se a cobrança de outubro está correta."
  },
  {
   "key": "BI-68",
   "board": "BI",
   "frente": "jelou",
   "titulo": "Jelou · aviso de campanhas repetidas para o mesmo motorista",
   "status": "done",
   "prio": "Medium",
   "created": "2026-11-03",
   "since": "2026-11-06",
   "updated": "2026-11-06",
   "horas": 0.25,
   "done": "2026-11-06",
   "proxy": true,
   "due": null,
   "ctx": "Controle de envios repetidos fica com os próprios times, sem desenvolvimento na Jelou. O relatório de cada campanha traz o código de erro da Meta, usado para limpar a base antes de novos disparos.",
   "next": "",
   "updates": [
    {
     "d": "2026-11-06",
     "h": "10:30",
     "t": "Card concluído: Jelou mostrou onde ver o código de erro no relatório e Operações confirmou a limpeza da base antes das próximas campanhas."
    },
    {
     "d": "2026-11-05",
     "h": "20:10",
     "t": "Operações informou que, com o código de erro do relatório, vai sanear a base de contatos antes dos próximos disparos."
    },
    {
     "d": "2026-11-05",
     "h": "09:55",
     "t": "Decisão: por enquanto sem desenvolvimento pago na Jelou; controle de disparos será feito internamente entre os times. Chamado 22628 encerrado."
    },
    {
     "d": "2026-11-04",
     "h": "15:15",
     "t": "Proposta a Operações: calendário único de disparos entre canais, limpar listas, reenviar só após 24h e usar templates de utilidade para avisos de rota."
    },
    {
     "d": "2026-11-04",
     "h": "09:44",
     "t": "Pergunta enviada à Jelou (chamado 22628) sobre bloqueio ou alerta de campanha repetida para o mesmo número."
    }
   ],
   "info": "Evitar que dois atendentes falem com o mesmo motorista ao mesmo tempo: o Jelou avisaria se um contato da campanha já está em fila com outra pessoa."
  },
  {
   "key": "BI-67",
   "board": "BI",
   "frente": "jelou",
   "titulo": "Relatório de campanhas do Jelou: código de erro e controle de envios em 24h",
   "status": "done",
   "prio": "High",
   "created": "2026-10-30",
   "since": "2026-11-05",
   "updated": "2026-11-05",
   "horas": 0,
   "done": "2026-11-05",
   "proxy": true,
   "due": null,
   "ctx": "Sem personalização: o código de erro da Meta já aparece na coluna \"Comentário\" do relatório de cada campanha. Operações testou e vai limpar a base antes de novos envios.",
   "next": "acompanhar se a limpeza da base reduz a taxa de falha das próximas campanhas",
   "updates": [
    {
     "d": "2026-11-05",
     "h": "15:49",
     "t": "Orientação repassada a Operações: baixar o relatório da campanha, ver o erro na coluna \"Comentário\" e retirar esses números antes do próximo envio. Chamado encerrado."
    },
    {
     "d": "2026-10-30",
     "h": "14:28",
     "t": "Pedido enviado à Angela: código e descrição do erro no relatório, controle de envios em 24h e extração de outubro com os erros."
    }
   ],
   "info": "Relatório que mostra por que as campanhas de WhatsApp falham (código de erro da Meta) e evita reenviar para quem já recebeu mensagem nas últimas 24h."
  },
  {
   "key": "BI-65",
   "board": "BI",
   "frente": "jelou",
   "titulo": "Jelou · mensagens do Instagram não eram enviadas (Ticket #22512)",
   "status": "done",
   "prio": "High",
   "created": "2026-10-28",
   "since": "2026-10-29",
   "updated": "2026-10-29",
   "horas": 0,
   "done": "2026-10-29",
   "proxy": false,
   "due": "2026-10-29",
   "ctx": "Canais do Instagram e do Facebook excluídos e reconectados; envio restabelecido dentro do prazo.",
   "next": "",
   "updates": [],
   "info": "Correção urgente: as mensagens do Instagram e do Facebook não saíam pelo Jelou. Resolvido reconectando os canais."
  },
  {
   "key": "BI-64",
   "board": "BI",
   "frente": "dash",
   "titulo": "Dashboard Faturamento Consolidado (SFS + EDSP) no Claude",
   "status": "blocked",
   "prio": "Medium",
   "created": "2026-10-27",
   "since": "2026-12-01",
   "updated": "2026-12-01",
   "horas": 1.25,
   "done": null,
   "proxy": false,
   "due": null,
   "ctx": "Painel único de faturamento (SFS, EDSP e Consolidado) pronto e publicado, lendo as planilhas do Financeiro em tempo real, com filtros, indicadores de faturado, recebido, em aberto e vencido e lista de notas em atraso. Regras de negócio confirmadas com a Yara. Faturado de dez/25 a out/26 para conferência: R$ 158,6 milhões no consolidado.",
   "next": "aguardar o Financeiro validar o novo filtro de período e responder os pontos em aberto (perdas/extravio no EDSP, prints de referência e planilha do Middle Mile)",
   "updates": [
    {
     "d": "2026-12-01",
     "h": "15:41",
     "t": "1ª rodada de ajustes do Financeiro entregue: filtro de período com seleção de vários meses (atalhos últimos 12 meses, tudo e limpar). Outros 7 pedidos viraram lista de próximas rodadas; card bloqueado à espera da validação e de respostas do Financeiro."
    },
    {
     "d": "2026-12-01",
     "h": "11:55",
     "t": "Card voltou para Em andamento: a versão ajustada do painel foi enviada ao Financeiro para validar as mudanças no link publicado."
    },
    {
     "d": "2026-11-19",
     "h": "10:44",
     "t": "Primeira versão do painel único enviada à Yara para validar números e layout; card bloqueado até o retorno. Yara já pediu filtro com seleção de várias opções."
    },
    {
     "d": "2026-11-11",
     "h": "17:36",
     "t": "O BI-61 (painel EDSP) foi unificado neste card; todo o acompanhamento do faturamento SFS + EDSP segue aqui."
    },
    {
     "d": "2026-11-11",
     "h": "10:24",
     "t": "Card saiu de Bloqueado e voltou para Em andamento: desenvolvimento do painel único retomado."
    },
    {
     "d": "2026-11-09",
     "h": "09:37",
     "t": "Proposta aceita pela Yara: um só painel com três botões (SFS, EDSP e Consolidado), todos com acesso às três telas. Desenvolvimento retomado; testes serão feitos em conjunto."
    },
    {
     "d": "2026-11-04",
     "h": "09:30",
     "t": "Desenvolvimento pausado até o alinhamento com a Yara sobre consolidar as duas bases num único BI."
    }
   ],
   "info": "Painel que junta o faturamento do Ship from Store e da operação EDSP numa visão única, para o Financeiro acompanhar a receita total do mês sem cruzar planilhas."
  },
  {
   "key": "BI-63",
   "board": "BI",
   "frente": "dash",
   "titulo": "Dashboard KAM OTD/SLA · Cobasi e PetLove (artefato)",
   "status": "blocked",
   "prio": "Medium",
   "created": "2026-10-27",
   "since": "2026-11-24",
   "updated": "2026-11-25",
   "horas": 6,
   "done": null,
   "proxy": false,
   "due": null,
   "ctx": "Dashboard novo com base automática: relatório \"Claude KAM\" atualiza todo dia uma planilha única de Cobasi e PetLove. OTD de 01 a 10/11: Cobasi 92,6% e PetLove 96,3%.",
   "next": "alinhar com o time técnico os detalhes da coluna Source e acompanhar quando ela entra em sprint",
   "updates": [
    {
     "d": "2026-11-25",
     "h": "08:43",
     "t": "Time técnico confirmou que a coluna Source não entra na sprint atual; card segue bloqueado. Pedido um alinhamento para detalhar a necessidade."
    },
    {
     "d": "2026-11-24",
     "h": "14:33",
     "t": "Card voltou para bloqueado: segue dependendo da coluna Source no relatório (TEC-2695) e da confirmação das regras pendentes com o KAM."
    },
    {
     "d": "2026-11-10",
     "h": "10:55",
     "t": "Dashboard OTD Cobasi e PetLove agora lê uma base que se atualiza sozinha todo dia (27 mil pedidos do último mês). Upload de arquivo removido; nova regra da PetLove com corte por loja própria e franquia."
    },
    {
     "d": "2026-11-04",
     "h": "09:34",
     "t": "Agenda marcada com o Lucas para alinhar pontos do dashboard e montar os indicadores de OTD da PetLove."
    },
    {
     "d": "2026-11-03",
     "h": "12:14",
     "t": "Nova regra de OTD da Cobasi e dashboard por upload de Excel, com incidências e exportação de prazos. OTD cliente 95,2%, motorista 98,0%."
    },
    {
     "d": "2026-10-30",
     "h": "10:23",
     "t": "Sessão de trabalho com Lucas e Maria Luiza para corrigir os cálculos de OTD e os painéis, e validar os números juntos."
    }
   ],
   "info": "Painel de nível de serviço do time de KAM: mostra entregas no prazo (OTD) e cumprimento de SLA da Cobasi e da PetLove, usado nas conversas com esses clientes."
  },
  {
   "key": "BI-62",
   "board": "BI",
   "frente": "jelou",
   "titulo": "Habilitar criação e envio de campanhas no Jelou (Gustavo Faiad)",
   "status": "done",
   "prio": "Medium",
   "created": "2026-10-26",
   "since": "2026-10-27",
   "updated": "2026-10-27",
   "horas": 0.5,
   "done": "2026-10-27",
   "proxy": false,
   "due": null,
   "ctx": "Pedido do #tech-support (TEC-2634) resolvido em menos de 24h.",
   "next": "",
   "updates": [],
   "info": "Liberação de permissão no Jelou para o Gustavo Faiad criar e disparar campanhas de WhatsApp para entregadores."
  },
  {
   "key": "BI-61",
   "board": "BI",
   "frente": "dash",
   "titulo": "Dashboard Faturamento e Recebíveis · Operação EDSP",
   "status": "done",
   "prio": "Medium",
   "created": "2026-09-28",
   "since": "2026-11-11",
   "updated": "2026-11-11",
   "horas": 0.75,
   "done": "2026-11-11",
   "proxy": false,
   "due": null,
   "ctx": "Card encerrado em 11/11: o escopo do EDSP foi absorvido pelo painel único de faturamento (BI-64), que passa a concentrar todo o acompanhamento.",
   "next": "",
   "updates": [
    {
     "d": "2026-11-11",
     "h": "17:35",
     "t": "Card concluído e marcado como duplicado do BI-64: a visão EDSP passa a ser entregue dentro do painel único de faturamento."
    },
    {
     "d": "2026-11-11",
     "h": "10:24",
     "t": "Card saiu de Bloqueado e voltou para Em andamento no Jira."
    },
    {
     "d": "2026-10-30",
     "h": "10:21",
     "t": "Ainda aguardando a Yara validar cards e visualizações antes de publicar."
    }
   ],
   "info": "Painel do Financeiro com o faturamento e os valores a receber da operação EDSP, para comparar o que foi faturado com o que entrou no caixa."
  },
  {
   "key": "BI-56",
   "board": "BI",
   "frente": "dash",
   "titulo": "Dashboard Canal Suporte TOTVS (referência, fluxo, fórmulas e SLA)",
   "status": "done",
   "prio": "Low",
   "created": "2026-09-15",
   "since": "2026-10-06",
   "updated": "2026-10-06",
   "horas": 1.75,
   "done": "2026-10-06",
   "proxy": false,
   "due": "2026-10-13",
   "ctx": "Entregue 7 dias antes do prazo; link enviado ao Diego e ao Angel.",
   "next": "",
   "updates": [],
   "info": "Painel do canal de suporte TOTVS: volume de chamados, origem dos dados, fórmulas usadas e SLA de atendimento."
  },
  {
   "key": "BI-59",
   "board": "BI",
   "frente": "jelou",
   "titulo": "Filtro para visualizar mensagens não lidas no Jelou",
   "status": "done",
   "prio": "Low",
   "created": "2026-09-25",
   "since": "2026-11-05",
   "updated": "2026-11-05",
   "horas": 0,
   "done": "2026-11-05",
   "proxy": true,
   "due": null,
   "ctx": "A Jelou confirmou que o filtro \"Não lidos\" já está em produção no Painel Multiagente, sem custo nem desenvolvimento.",
   "next": "nenhum — operadores já usam o filtro",
   "updates": [
    {
     "d": "2026-11-05",
     "h": "15:37",
     "t": "Filtro \"Não lidos\" já disponível no Painel Multiagente; solicitante avisado e chamado encerrado."
    },
    {
     "d": "2026-11-05",
     "h": "10:35",
     "t": "A Jelou confirmou que o filtro de não lidas não existe e não está no roadmap; vai estimar as horas de desenvolvimento."
    }
   ],
   "info": "Filtro no Jelou para os atendentes verem só as conversas com mensagens não lidas, evitando motorista sem resposta."
  },
  {
   "key": "BI-29",
   "board": "BI",
   "frente": "dash",
   "titulo": "Dashboard Executivo KAM · clientes prioritários",
   "status": "done",
   "prio": "High",
   "created": "2026-06-23",
   "since": "2026-10-06",
   "updated": "2026-10-06",
   "horas": 27.83,
   "done": "2026-10-06",
   "proxy": false,
   "due": null,
   "ctx": "Evolução segue no BI-63 (versão em artefato).",
   "next": "",
   "updates": [],
   "info": "Painel executivo do KAM com o desempenho operacional dos clientes prioritários (volume, prazo e ocorrências)."
  },
  {
   "key": "BI-46",
   "board": "BI",
   "frente": "dash",
   "titulo": "BI Marketplace 2.0",
   "status": "done",
   "prio": "Low",
   "created": "2026-08-10",
   "since": "2026-11-09",
   "updated": "2026-11-09",
   "horas": 28.5,
   "done": "2026-11-09",
   "proxy": true,
   "due": null,
   "ctx": "O time de Marketplace decidiu usar o painel que a Venddor já oferece para acompanhar as métricas; o BI interno deixou de ser necessário.",
   "next": "",
   "updates": [
    {
     "d": "2026-11-09",
     "h": "14:16",
     "t": "Card encerrado: o Marketplace vai usar o painel da Venddor, então o BI Marketplace 2.0 em Power BI não será desenvolvido."
    }
   ],
   "info": "Nova versão do BI do Marketplace (sellers, pedidos e receita) com modelagem refeita."
  },
  {
   "key": "BI-53",
   "board": "BI",
   "frente": "jelou",
   "titulo": "Jelou · retorno incorreto via WhatsApp para DDDs 31, 32 e 33 (MG)",
   "status": "done",
   "prio": "Medium",
   "created": "2026-08-24",
   "since": "2026-10-01",
   "updated": "2026-10-01",
   "horas": 0.5,
   "done": "2026-10-01",
   "proxy": true,
   "due": null,
   "ctx": "",
   "next": "",
   "updates": [],
   "info": "Correção de fluxo: motoristas de MG (DDDs 31, 32 e 33) recebiam a mensagem de retorno errada no WhatsApp."
  },
  {
   "key": "BI-60",
   "board": "BI",
   "frente": "jelou",
   "titulo": "Adicionar operação MELI ao número da Comunidade",
   "status": "done",
   "prio": "Low",
   "created": "2026-09-25",
   "since": "2026-09-28",
   "updated": "2026-09-28",
   "horas": 1,
   "done": "2026-09-28",
   "proxy": false,
   "due": null,
   "ctx": "",
   "next": "",
   "updates": [],
   "info": "Inclusão da operação Mercado Livre no número de WhatsApp da Comunidade de entregadores."
  },
  {
   "key": "PROD-288",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "Jelou · atendimento do RH: construir, testar e publicar o fluxo",
   "status": "blocked",
   "prio": "Medium",
   "created": "2026-10-28",
   "since": "2026-11-04",
   "updated": "2026-12-02",
   "horas": 3,
   "done": null,
   "proxy": false,
   "due": null,
   "ctx": "O RH enviou os fluxos e a estrutura do atendimento está sendo montada no Jelou; os menus de Férias e de Benefícios já estão prontos.",
   "next": "gravar os vídeos de tutorial e incluí-los no fluxo; depois testar todos os caminhos do menu (reunião com o RH em 03/12 às 16h)",
   "updates": [
    {
     "d": "2026-11-05",
     "h": "10:22",
     "t": "Reunião de alinhamento com o RH feita; aguardando o RH terminar os fluxos restantes (motivos de contato, opções de menu e textos padrão)."
    },
    {
     "d": "2026-12-02",
     "h": "13:40",
     "t": "Mais uma parte do fluxo do RH montada no Jelou: menus de Férias (agendar, alterar, pagamento) e de Benefícios (alimentação e transporte, convênios, bem-estar, educação, bônus). Faltam os vídeos de tutorial antes dos testes."
    }
   ],
   "info": "Fluxo de atendimento do RH no Jelou: colaboradores falam com o RH pelo WhatsApp oficial, com filas e respostas organizadas."
  },
  {
   "key": "PROD-273",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "Jelou · reestruturação de fluxos (fase 2): limpeza, estrutura e testes com IA",
   "status": "blocked",
   "prio": "Medium",
   "created": "2026-10-05",
   "since": "2026-11-25",
   "updated": "2026-11-25",
   "horas": 10.25,
   "done": null,
   "proxy": false,
   "due": null,
   "ctx": "Atendimento com IA para motoristas funcionando, inclusive a passagem para um atendente humano (ajuste feito pela Jelou no chamado 22714). Falta o Marketing validar o tom das respostas.",
   "next": "definir com a Jelou se os fluxos de atendimento precisam mudar para passar a usar a IA",
   "updates": [
    {
     "d": "2026-11-25",
     "h": "08:40",
     "t": "Validação com o Marketing concluída: a IA responde bem às principais dúvidas dos motoristas. Falta definir se os fluxos atuais precisam mudar para passar a usar a IA."
    },
    {
     "d": "2026-11-24",
     "h": "09:37",
     "t": "Card voltou para a fila de pendentes (etapa de UX), sem atividade em andamento no momento."
    },
    {
     "d": "2026-11-16",
     "h": "15:05",
     "t": "Card voltou para em andamento; reunião presencial sobre a estrutura de atendimento com IA no Jelou às 15h."
    },
    {
     "d": "2026-11-09",
     "h": "14:30",
     "t": "Teste aprovado: a IA encerra o atendimento e transfere para o time humano. Card aguarda o Marketing testar a linguagem usada com os motoristas."
    },
    {
     "d": "2026-11-09",
     "h": "09:28",
     "t": "Diagnóstico: a IA não encerrava a conversa nem passava para um humano. Prompt reescrito (v2) com regras claras de quando transferir e para qual fila."
    },
    {
     "d": "2026-10-30",
     "h": "10:15",
     "t": "Sessão com o Denny será agendada para definir como usar IA nos fluxos de atendimento."
    }
   ],
   "info": "Segunda fase da reorganização dos fluxos do Jelou: remover fluxos antigos, padronizar a estrutura e testar o atendimento com IA."
  },
  {
   "key": "PROD-238",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "Auditoria de números de WhatsApp · manter x desativar",
   "status": "blocked",
   "prio": "High",
   "created": "2026-08-11",
   "since": "2026-08-25",
   "updated": "2026-11-23",
   "horas": 6,
   "done": null,
   "proxy": false,
   "due": null,
   "ctx": "Planilha da auditoria de números (cancelar / manter / números em CPF) entregue ao time de Facilities e Financeiro, que segue com a operadora. Compra dos aparelhos (pedido 001545) destravada no TOTVS e em fase de nota fiscal e boleto.",
   "next": "aguardar a chegada dos aparelhos e entregar aparelhos e chips ao time B2B2C",
   "updates": [
    {
     "d": "2026-11-23",
     "h": "13:59",
     "t": "Erro de aprovação no TOTVS resolvido: o pedido de compra dos aparelhos seguiu para nota fiscal e boleto. Planilha da auditoria (cancelar, manter e números em CPF) entregue em 19/11; os próximos passos com a operadora ficaram com a Pamela."
    },
    {
     "d": "2026-11-09",
     "h": "11:03",
     "t": "Aprovação da compra dos aparelhos travada por erro no TOTVS. Financeiro confirmou que o cadastro está certo e vai acionar os consultores externos."
    },
    {
     "d": "2026-10-27",
     "h": "08:56",
     "t": "Definido: 14 chips serão entregues à operação B2B2C."
    },
    {
     "d": "2026-10-30",
     "h": "10:13",
     "t": "+5 aparelhos incluídos no pedido. A compra aguarda aprovação da Naiara e do Hector."
    }
   ],
   "info": "Levantamento de todos os números de WhatsApp da empresa para decidir quais ficam e quais são desativados, reduzindo custo e risco."
  },
  {
   "key": "PROD-22",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "RH · integração do número de telefone com o Jelou",
   "status": "done",
   "prio": "Medium",
   "created": "2026-06-15",
   "since": "2026-10-26",
   "updated": "2026-10-26",
   "horas": 6.5,
   "done": "2026-10-26",
   "proxy": true,
   "due": null,
   "ctx": "",
   "next": "",
   "updates": [],
   "info": "Conexão do número de telefone do RH ao Jelou, primeiro passo para o RH atender pela plataforma."
  },
  {
   "key": "PROD-261",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "Estruturar CSAT no atendimento do Jelou",
   "status": "doing",
   "prio": "Low",
   "created": "2026-09-14",
   "since": "2026-12-07",
   "updated": "2026-12-07",
   "horas": 11.25,
   "done": null,
   "proxy": false,
   "due": null,
   "ctx": "Escopo do CSAT fechado com a Jelou: pesquisa em 6 times (Comunidade, Food, Ship From Store, Backoffice, Reclame Aqui e Atendimento), gravando área, canal, atendente, nota, resolução e comentário. Valor de US$ 400 (único), aprovado pelo Márcio em 26/11, com pagamento em janeiro. Em 04/12 o teste interno no Comunidade foi aprovado: a resposta da pesquisa foi gravada corretamente no banco de dados. Em 07/12 o CSAT foi testado e já está em produção nos canais de WhatsApp de Food, Ship From Store, Backoffice, Reclame Aqui e Atendimento; o canal do aplicativo ainda está em teste e o Shippify Driver Brasil ficou de fora por não ter número oficial conectado. Em 07/12 também foi publicado o dashboard de CSAT, que lê as avaliações gravadas no Jelou por uma planilha (sem expor o telefone dos motoristas), e o link foi enviado às lideranças da operação. Na reunião com a Jelou ficou combinado verificar o CSAT no canal do aplicativo e no Instagram e Facebook do Atendimento; a Jelou vai informar o prazo.",
   "next": "aguardar a Jelou habilitar o CSAT no canal do aplicativo e no Instagram/Facebook do Atendimento, com prazo; automatizar a atualização da planilha do dashboard",
   "updates": [
    {
     "d": "2026-12-07",
     "h": "16:11",
     "t": "Reunião com a Jelou: teste pelo aplicativo chegou ao atendimento e as respostas estão indo para o banco. A Jelou vai verificar o CSAT no canal do aplicativo e no Instagram e Facebook do Atendimento e informar o prazo. Card passou para Teste."
    },
    {
     "d": "2026-12-07",
     "h": "16:11",
     "t": "Dashboard de CSAT publicado: nota média, % de satisfeitos e insatisfeitos, CSAT por área, equipe e canal, ranking de atendentes e mural de comentários. Dados vêm de uma planilha atualizada a partir do Jelou, sem o telefone dos motoristas. Primeiras 3 avaliações reais registradas (notas 5, 4 e 4)."
    },
    {
     "d": "2026-12-07",
     "h": "09:44",
     "t": "CSAT testado e em produção em 5 canais de WhatsApp (Food, Ship From Store, Backoffice, Reclame Aqui e Atendimento). Pendente: canal do aplicativo em teste e definição sobre Instagram e Web; sessão de alinhamento com a Jelou marcada para hoje às 15h."
    },
    {
     "d": "2026-12-04",
     "h": "16:16",
     "t": "Teste interno do CSAT no Comunidade aprovado: o atendimento foi encerrado com avaliação e a resposta foi gravada corretamente no banco de dados. Informado à Jelou o nome do projeto de WhatsApp do time de Atendimento e pedido que siga para os próximos números."
    },
    {
     "d": "2026-12-03",
     "h": "15:24",
     "t": "Jelou concluiu o CSAT no Comunidade e propôs uma sessão de testes; pedido o roteiro de testes e o acesso para uma rodada interna antes, e perguntado se basta testar com um usuário só."
    },
    {
     "d": "2026-12-02",
     "h": "09:43",
     "t": "Pedido à Jelou o prazo de desenvolvimento do CSAT aprovado; a Jelou vai cobrar o cronograma do time técnico."
    },
    {
     "d": "2026-11-27",
     "h": "09:23",
     "t": "Card atualizado com a aprovação do Márcio (26/11) ao desenvolvimento e às condições de pagamento; falta combinar com a Jelou o início e as datas dos testes."
    },
    {
     "d": "2026-11-24",
     "h": "10:53",
     "t": "Jelou enviou a proposta formal (técnica e comercial) e aceitou o pagamento da implantação nos primeiros 10 dias de janeiro; aguarda a confirmação da Shippify para começar."
    },
    {
     "d": "2026-11-23",
     "h": "15:09",
     "t": "Antes do OK final, pedido à Jelou: pagamento dos US$ 400 em janeiro de 2027 e proposta formal com escopo, valor e condição de pagamento."
    },
    {
     "d": "2026-11-19",
     "h": "12:53",
     "t": "Jelou aceitou a condição especial de US$ 400 (valor único) para o desenvolvimento; resposta dada de que o OK final vem após confirmar com o Márcio."
    },
    {
     "d": "2026-11-19",
     "h": "09:12",
     "t": "Contraproposta enviada à Jelou: seguir com o desenvolvimento por US$ 400, valor aprovado internamente (orçamento original de US$ 960)."
    },
    {
     "d": "2026-11-17",
     "h": "11:19",
     "t": "Jelou orçou o pedido em 12 horas de desenvolvimento, custo único de US$ 960, e pediu aprovação para seguir."
    },
    {
     "d": "2026-11-17",
     "h": "10:37",
     "t": "Operadores de teste definidos (um por time: Comunidade, Food, Ship From Store, Backoffice, Reclame Aqui e Atendimento) e cobrança enviada à Jelou pela data do teste."
    },
    {
     "d": "2026-11-16",
     "h": "14:47",
     "t": "Escopo final confirmado com a Jelou: CSAT em 6 times (Comunidade, Food, Ship From Store, Backoffice, Reclame Aqui e Atendimento), gravando área, canal, usuário, nota, resolução e comentário. Novo pedido: o atendente escolhe se envia ou não a pesquisa."
    },
    {
     "d": "2026-11-16",
     "h": "11:12",
     "t": "Respostas de escopo enviadas à Jelou: áreas definidas (sem RH e Marketplace por ora, com Brasil CX Team), mesmo questionário, colunas extras e descarte dos registros de teste. Card volta a aguardar a Jelou."
    },
    {
     "d": "2026-11-16",
     "h": "10:44",
     "t": "Jelou confirmou que pode replicar o CSAT nas áreas pedidas, sem desenvolvimento, e mandou 5 perguntas para fechar o escopo."
    },
    {
     "d": "2026-11-13",
     "h": "16:03",
     "t": "Respostas enviadas à Jelou: CSAT igual para Comunidade, Food, Ship From Store, Marketplace, Backoffice, RH e Reclame Aqui, gravando área e atendente. Card voltou a bloqueado aguardando a Jelou aplicar o ajuste."
    },
    {
     "d": "2026-11-13",
     "h": "11:23",
     "t": "Card saiu de bloqueado e voltou para andamento, depois que a Jelou confirmou que basta ajustar o fluxo, sem desenvolvimento."
    },
    {
     "d": "2026-11-09",
     "h": "14:20",
     "t": "Pedido de desenvolvimento enviado à Jelou (viabilidade, prazo e custo) para gravar atendente e canal no fechamento do chat. Segue bloqueado aguardando resposta."
    },
    {
     "d": "2026-10-30",
     "h": "10:10",
     "t": "Sessão com o Denny será agendada para fechar o campo Comentário e os campos canal/agente do CSAT."
    }
   ],
   "info": "Pesquisa de satisfação (CSAT) enviada ao final dos atendimentos do Jelou, para medir a qualidade do atendimento."
  },
  {
   "key": "PROD-268",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "Jelou Marketplace · atendimento com IA + integração API Venddor",
   "status": "blocked",
   "prio": "Low",
   "created": "2026-09-22",
   "since": "2026-11-17",
   "updated": "2026-12-01",
   "horas": 1.25,
   "done": null,
   "proxy": false,
   "due": null,
   "ctx": "A IA no Jelou depende da API da Venddor, que segue sem funcionar, e de uma migração do Jelou para o novo modelo de fluxos (cerca de US$ 7 mil). A proposta da Venddor para o WhatsApp da loja soma R$ 34.850 em 3 fases. Decidido em 01/12 começar com o fluxo básico do Jelou, com atendimento humano, que já existe e pode entrar no ar em um dia.",
   "next": "refazer o menu principal e ativar o fluxo do Jelou assim que o Marketplace enviar as opções; pedir a correção da conexão com a API da Venddor; levar o custo da IA no Jelou ao Márcio",
   "updates": [
    {
     "d": "2026-11-17",
     "h": "11:11",
     "t": "Card bloqueado: a Venddor tem no radar um atendimento com IA dentro da própria plataforma. Pergunta enviada à liderança do Marketplace (seguir no Jelou ou esperar a Venddor); ela vai conversar com a Venddor hoje."
    },
    {
     "d": "2026-11-16",
     "h": "11:14",
     "t": "Card voltou para andamento. Marketplace informou que a Venddor vai documentar o que dá ou não para fazer; decisão sobre seguir no Jelou ou aguardar a Venddor ficou para alinhar com a liderança de Marketplace."
    },
    {
     "d": "2026-11-05",
     "h": "10:09",
     "t": "A API da Venddor devolve sempre o pedido 7714, qualquer que seja o número enviado; dúvida levada à Venddor pelo time de Marketplace, que vai abrir chamado."
    },
    {
     "d": "2026-10-30",
     "h": "10:18",
     "t": "Sessão com Denny e Patrick será agendada para rodar os testes e fechar a integração com a API Venddor."
    },
    {
     "d": "2026-12-01",
     "h": "10:37",
     "t": "Reunião do WhatsApp da Loja do entregador: decidido lançar com o fluxo básico do Jelou e atendimento humano (duas filas, B2B prioritária e B2C). A IA fica para depois, porque exige migração paga do Jelou e a API da Venddor ainda não funciona. O lançamento do site está previsto para 03/12."
    }
   ],
   "info": "Atendimento automático com IA para o Marketplace, consultando dados de pedidos pela API da Venddor."
  },
  {
   "key": "PROD-252",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "Jelou · reorganização geral dos fluxos (fase 1)",
   "status": "done",
   "prio": "Medium",
   "created": "2026-09-01",
   "since": "2026-09-30",
   "updated": "2026-09-30",
   "horas": 3.5,
   "done": "2026-09-30",
   "proxy": true,
   "due": null,
   "ctx": "",
   "next": "",
   "updates": [],
   "info": "Primeira fase da reorganização dos fluxos de atendimento que já existiam no Jelou."
  },
  {
   "key": "PROD-255",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "Manual: como criar uma conta WhatsApp Business",
   "status": "done",
   "prio": "Low",
   "created": "2026-09-09",
   "since": "2026-09-29",
   "updated": "2026-09-29",
   "horas": 0.5,
   "done": "2026-09-29",
   "proxy": true,
   "due": null,
   "ctx": "",
   "next": "",
   "updates": [],
   "info": "Manual interno que ensina as áreas a criar uma conta de WhatsApp Business."
  },
  {
   "key": "PROD-267",
   "board": "PROD",
   "frente": "jelou",
   "titulo": "Jelou · criar e configurar a fila do time BKO",
   "status": "done",
   "prio": "Medium",
   "created": "2026-09-22",
   "since": "2026-09-28",
   "updated": "2026-09-28",
   "horas": 1,
   "done": "2026-09-28",
   "proxy": true,
   "due": null,
   "ctx": "",
   "next": "",
   "updates": [],
   "info": "Criação da fila de atendimento do time de Backoffice (BKO) no Jelou."
  },
  {
   "key": "SRGDT-1",
   "board": "SRGDT",
   "frente": "seg",
   "titulo": "SRG · app de alerta de e-mails urgentes (conta da Cobrança)",
   "status": "doing",
   "prio": "Medium",
   "created": "2026-11-12",
   "since": "2026-11-12",
   "updated": "2026-12-01",
   "horas": 0.5,
   "done": null,
   "proxy": false,
   "due": null,
   "ctx": "Primeiro card do levantamento de ferramentas usadas pelos times: um assistente de IA ligado à conta compartilhada de e-mail da Cobrança, usado para acompanhar pendências e guardar o histórico. Tesouraria e Fiscal usam o mesmo esquema.",
   "next": "levar a sugestão de automação no Slack para a Triagem de Dados com Segurança e acompanhar o chamado no SRG",
   "updates": [
    {
     "d": "2026-11-30",
     "h": "14:13",
     "t": "Segurança informou que vai abrir um chamado no SRG para tratar o caso dentro das regras do Midpoint (controle de acessos)."
    },
    {
     "d": "2026-11-16",
     "h": "15:14",
     "t": "Levantado o uso: a conta da Cobrança tem um assistente de IA conectado para acompanhar e-mails pendentes e manter o histórico quando alguém entra ou sai do time; as contas da Tesouraria e do Fiscal usam o mesmo esquema."
    },
    {
     "d": "2026-11-13",
     "h": "16:11",
     "t": "Mapeado quem usa a conta compartilhada de e-mail da Cobrança (3 pessoas do time financeiro)."
    },
    {
     "d": "2026-11-12",
     "h": "11:55",
     "t": "Card aberto: descobrir quais times usam a conta de e-mail da Cobrança ligada ao aplicativo."
    },
    {
     "d": "2026-12-01",
     "h": "09:08",
     "t": "A Cobrança explicou que a ferramenta serve para acompanhar os principais e-mails que entram e saem da conta. Sugerido trocar por uma automação no Slack, mais organizada e dentro das regras de Segurança."
    }
   ],
   "info": "Verifica se uma ferramenta usada pela Cobrança é segura e autorizada, para decidir se continua, troca ou é desligada."
  },
  {
   "key": "SRGDT-2",
   "board": "SRGDT",
   "frente": "seg",
   "titulo": "SRG · uso do WhatsApp Messenger pelos times",
   "status": "todo",
   "prio": "Medium",
   "created": "2026-11-12",
   "since": "2026-11-12",
   "updated": "2026-11-12",
   "horas": 0,
   "done": null,
   "proxy": false,
   "due": null,
   "ctx": "Card para mapear as contas de WhatsApp usadas pelos times: Comercial, Comunicação, Facilities, Financeiro, Jurídico, Middle Mile, Operações B2B2C e Operações EDSP.",
   "next": "levantar com cada time quais números usam e para quê",
   "updates": [],
   "info": "Mapeia os vários números de WhatsApp espalhados pela empresa, para controlar acessos e reduzir riscos de segurança e custo."
  }
 ],
 "agenda": [
  {
   "d": "2026-09-28",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-09-28",
   "s": "17:00",
   "e": "17:45",
   "t": "Weekly BI Meeting",
   "fr": "dash",
   "com": "Márcio",
   "marcio": true,
   "destaque": false,
   "info": "Reunião semanal com o Márcio para revisar entregas, prioridades e bloqueios de BI.",
   "rel": []
  },
  {
   "d": "2026-09-29",
   "s": "14:00",
   "e": "14:30",
   "t": "IA · Marketplace",
   "fr": "jelou",
   "com": "Marjury, Gabriel",
   "marcio": false,
   "destaque": false,
   "info": "Desenho do atendimento com IA para o time de Marketplace (PROD-268).",
   "rel": [
    "PROD-268"
   ]
  },
  {
   "d": "2026-09-29",
   "s": "16:30",
   "e": "17:30",
   "t": "Support Jelou",
   "fr": "jelou",
   "com": "Sairys",
   "marcio": false,
   "destaque": false,
   "info": "Sessão com a Sairys sobre o suporte técnico do Jelou.",
   "rel": []
  },
  {
   "d": "2026-09-30",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-09-30",
   "s": "14:30",
   "e": "15:00",
   "t": "Alinhamento números B2B2C",
   "fr": "jelou",
   "com": "Sofia, Naiara",
   "marcio": false,
   "destaque": false,
   "info": "Definição dos números de WhatsApp do time B2B2C, parte da auditoria de números (PROD-238).",
   "rel": [
    "PROD-238"
   ]
  },
  {
   "d": "2026-09-30",
   "s": "16:00",
   "e": "17:30",
   "t": "Weekly Product Meeting",
   "fr": "ops",
   "com": "Márcio + produto",
   "marcio": true,
   "destaque": false,
   "info": "Reunião semanal do time de Produto com o Márcio: status das frentes e priorização.",
   "rel": []
  },
  {
   "d": "2026-10-01",
   "s": "11:00",
   "e": "12:00",
   "t": "Jelou · Sesión 3 (integração Torre de Controle, AI routing)",
   "fr": "jelou",
   "com": "Jelou",
   "marcio": false,
   "destaque": false,
   "info": "Sessão com a Jelou sobre integração com a Torre de Controle, base V2, roteamento com IA, resumo de chat e chamadas pelo WhatsApp.",
   "rel": []
  },
  {
   "d": "2026-10-02",
   "s": "09:30",
   "e": "10:15",
   "t": "Márcio / Vinicius",
   "fr": "ops",
   "com": "Márcio",
   "marcio": true,
   "destaque": false,
   "info": "Alinhamento individual com o Márcio.",
   "rel": []
  },
  {
   "d": "2026-10-02",
   "s": "16:00",
   "e": "18:00",
   "t": "Monthly Tech Meeting",
   "fr": "ops",
   "com": "Tech",
   "marcio": false,
   "destaque": false,
   "info": "Reunião mensal do time de Tecnologia com resultados e próximos passos.",
   "rel": []
  },
  {
   "d": "2026-10-05",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-10-05",
   "s": "11:15",
   "e": "11:45",
   "t": "Solicitação TOTVS",
   "fr": "dash",
   "com": "Amanda",
   "marcio": false,
   "destaque": false,
   "info": "Levantamento de requisitos do dashboard do canal TOTVS (BI-56).",
   "rel": [
    "BI-56"
   ]
  },
  {
   "d": "2026-10-05",
   "s": "17:00",
   "e": "17:45",
   "t": "Weekly BI Meeting",
   "fr": "dash",
   "com": "Márcio",
   "marcio": true,
   "destaque": false,
   "info": "Reunião semanal com o Márcio para revisar entregas, prioridades e bloqueios de BI.",
   "rel": []
  },
  {
   "d": "2026-10-06",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-10-06",
   "s": "15:00",
   "e": "15:30",
   "t": "Marketplace · Produtos",
   "fr": "dash",
   "com": "Marjury, Gabriel",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento com o Marketplace sobre BI e atendimento.",
   "rel": []
  },
  {
   "d": "2026-10-07",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-10-07",
   "s": "13:30",
   "e": "14:00",
   "t": "Acesso Kiro",
   "fr": "ops",
   "com": "Tech",
   "marcio": false,
   "destaque": false,
   "info": "Configuração de acesso ao Kiro, ferramenta de IA da AWS usada pelo time de Tecnologia.",
   "rel": []
  },
  {
   "d": "2026-10-07",
   "s": "16:00",
   "e": "16:30",
   "t": "Jelou · melhorias",
   "fr": "jelou",
   "com": "Paulo N., Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Levantamento das melhorias pedidas pela operação para o Jelou.",
   "rel": []
  },
  {
   "d": "2026-10-08",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-10-08",
   "s": "11:00",
   "e": "12:00",
   "t": "Jelou · Sesión 4 (CSAT, AI routing, adenda Meta)",
   "fr": "jelou",
   "com": "Jelou",
   "marcio": false,
   "destaque": false,
   "info": "Sessão com a Jelou sobre o novo CSAT, roteamento com IA, resumo de chat e adendo de contrato da Meta.",
   "rel": [
    "PROD-261"
   ]
  },
  {
   "d": "2026-10-09",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-10-12",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-10-12",
   "s": "17:00",
   "e": "17:45",
   "t": "Weekly BI Meeting",
   "fr": "dash",
   "com": "Márcio",
   "marcio": true,
   "destaque": false,
   "info": "Reunião semanal com o Márcio para revisar entregas, prioridades e bloqueios de BI.",
   "rel": []
  },
  {
   "d": "2026-10-26",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-10-26",
   "s": "15:30",
   "e": "16:00",
   "t": "Alinhamento",
   "fr": "ops",
   "com": "",
   "marcio": false,
   "destaque": false,
   "info": "Reunião de alinhamento sem pauta registrada na agenda.",
   "rel": []
  },
  {
   "d": "2026-10-27",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-10-27",
   "s": "14:00",
   "e": "15:00",
   "t": "Weekly BI Meeting",
   "fr": "dash",
   "com": "Márcio",
   "marcio": true,
   "destaque": false,
   "info": "Reunião semanal com o Márcio para revisar entregas, prioridades e bloqueios de BI.",
   "rel": []
  },
  {
   "d": "2026-10-28",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-10-28",
   "s": "11:30",
   "e": "12:00",
   "t": "Leonardo / Vinicius",
   "fr": "ops",
   "com": "Leonardo",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento com o Leonardo (Tecnologia).",
   "rel": []
  },
  {
   "d": "2026-10-29",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-10-29",
   "s": "16:00",
   "e": "17:00",
   "t": "Jelou · planejamento de redução de custos",
   "fr": "jelou",
   "com": "Pamela, Márcio",
   "marcio": true,
   "destaque": false,
   "info": "Reunião com Pamela e Márcio para reduzir o custo de mensagens do Jelou depois da mudança de preço da Meta.",
   "rel": []
  },
  {
   "d": "2026-10-30",
   "s": "09:00",
   "e": "10:00",
   "t": "Weekly Product Meeting",
   "fr": "ops",
   "com": "Márcio + produto",
   "marcio": true,
   "destaque": false,
   "info": "Reunião semanal do time de Produto com o Márcio: status das frentes e priorização.",
   "rel": []
  },
  {
   "d": "2026-10-30",
   "s": "14:00",
   "e": "15:00",
   "t": "Clickstack Presentation",
   "fr": "ops",
   "com": "Tech",
   "marcio": false,
   "destaque": false,
   "info": "Apresentação do Clickstack, ferramenta de observabilidade avaliada pelo time de Tecnologia.",
   "rel": []
  },
  {
   "d": "2026-10-30",
   "s": "16:00",
   "e": "16:30",
   "t": "Gabriel / Vinicius",
   "fr": "jelou",
   "com": "Gabriel Goldner",
   "marcio": false,
   "destaque": false,
   "info": "Alinhar a migração da comunicação com motoristas do WhatsApp para o chat do app, uma das frentes de redução de custo do Jelou.",
   "rel": [
    "PROD-273"
   ]
  },
  {
   "d": "2026-11-03",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-11-03",
   "s": "11:00",
   "e": "12:00",
   "t": "Dados <> KAM · reconciliação Cobasi",
   "fr": "dash",
   "com": "Lucas S., Maria Luiza",
   "marcio": false,
   "destaque": true,
   "info": "Reconciliar a base do BI com a do KAM (divergência da Cobasi) e validar juntos o dashboard do KAM.",
   "rel": [
    "BI-63"
   ]
  },
  {
   "d": "2026-11-03",
   "s": "15:00",
   "e": "16:00",
   "t": "Apresentação Case iFood",
   "fr": "ops",
   "com": "Salesforce",
   "marcio": false,
   "destaque": false,
   "info": "Case do iFood apresentado pela Salesforce, referência de atendimento e CRM.",
   "rel": []
  },
  {
   "d": "2026-11-03",
   "s": "15:00",
   "e": "15:30",
   "t": "Otimização Jelou",
   "fr": "jelou",
   "com": "Elti, Paulo N., Naiara, Alcione, Samantha",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento com a Elti e o Paulo sobre o treinamento para reduzir mensagens e custo no Jelou.",
   "rel": [
    "PROD-273"
   ]
  },
  {
   "d": "2026-11-03",
   "s": "16:00",
   "e": "16:30",
   "t": "Dashboard EDSP",
   "fr": "dash",
   "com": "Yara, Adriano (sem resposta)",
   "marcio": false,
   "destaque": true,
   "info": "Conversa com a Yara e o Adriano para validar o dashboard financeiro da operação EDSP (BI-61).",
   "rel": [
    "BI-61",
    "BI-64"
   ]
  },
  {
   "d": "2026-11-03",
   "s": "16:45",
   "e": "17:30",
   "t": "Weekly BI Meeting",
   "fr": "dash",
   "com": "Márcio",
   "marcio": true,
   "destaque": true,
   "info": "Reunião semanal com o Márcio para revisar entregas, prioridades e bloqueios de BI.",
   "rel": []
  },
  {
   "d": "2026-11-03",
   "s": "17:30",
   "e": "18:00",
   "t": "1:1 Vinícius | Márcio",
   "fr": "ops",
   "com": "Márcio",
   "marcio": true,
   "destaque": true,
   "info": "Conversa individual com o Márcio sobre prioridades e feedback.",
   "rel": []
  },
  {
   "d": "2026-11-04",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-11-04",
   "s": "11:00",
   "e": "11:30",
   "t": "Fernanda / Vinicius",
   "fr": "jelou",
   "com": "Fernanda",
   "marcio": false,
   "destaque": true,
   "info": "Alinhar com a Fernanda as dúvidas dos fluxos de atendimento do RH antes de publicar no Jelou.",
   "rel": [
    "PROD-288"
   ]
  },
  {
   "d": "2026-11-04",
   "s": "12:00",
   "e": "13:30",
   "t": "Jelou · Sesión 5",
   "fr": "jelou",
   "com": "Jelou, Patrick",
   "marcio": false,
   "destaque": true,
   "info": "Sessão com a Jelou: concluir o CSAT, revisar os custos, IA do Marketplace via API e filtros do PMA.",
   "rel": [
    "PROD-261",
    "PROD-268",
    "BI-67"
   ]
  },
  {
   "d": "2026-11-04",
   "s": "14:00",
   "e": "15:00",
   "t": "Apresentação · Auditoria Interna",
   "fr": "ops",
   "com": "Auditoria",
   "marcio": false,
   "destaque": true,
   "info": "Apresentação da auditoria interna da empresa.",
   "rel": []
  },
  {
   "d": "2026-11-04",
   "s": "15:30",
   "e": "16:00",
   "t": "Gabriel / Vinicius",
   "fr": "ops",
   "com": "Gabriel Goldner",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento de trabalho com o Gabriel Goldner.",
   "rel": []
  },
  {
   "d": "2026-11-04",
   "s": "16:00",
   "e": "17:00",
   "t": "Weekly Product Meeting",
   "fr": "ops",
   "com": "Márcio + produto",
   "marcio": true,
   "destaque": false,
   "info": "Reunião semanal do time de Produto com o Márcio: status das frentes e priorização.",
   "rel": []
  },
  {
   "d": "2026-11-05",
   "s": "11:30",
   "e": "12:00",
   "t": "Jelou · revisão da proposta comercial",
   "fr": "jelou",
   "com": "Angela (Jelou), Márcio",
   "marcio": true,
   "destaque": true,
   "info": "Revisão da proposta comercial da Jelou com o Márcio. Decisão que impacta diretamente o custo da plataforma.",
   "rel": [
    "PROD-238"
   ]
  },
  {
   "d": "2026-11-06",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-11-06",
   "s": "11:00",
   "e": "11:45",
   "t": "Reunião Geral · Fechamento 3º trimestre",
   "fr": "ops",
   "com": "Empresa",
   "marcio": false,
   "destaque": true,
   "info": "Resultados do 3º trimestre apresentados para toda a empresa.",
   "rel": []
  },
  {
   "d": "2026-11-06",
   "s": "13:30",
   "e": "14:00",
   "t": "BI · Financeiro",
   "fr": "dash",
   "com": "Financeiro",
   "marcio": false,
   "destaque": true,
   "info": "Adiada a pedido do Vinicius para segunda (09/11), presencial; objetivo segue sendo ver se o faturamento SFS e EDSP cabe num único BI.",
   "rel": [
    "BI-61",
    "BI-64"
   ]
  },
  {
   "d": "2026-11-06",
   "s": "16:00",
   "e": "18:00",
   "t": "Monthly Tech Meeting",
   "fr": "ops",
   "com": "Tech",
   "marcio": false,
   "destaque": false,
   "info": "Reunião mensal do time de Tecnologia com resultados e próximos passos.",
   "rel": []
  },
  {
   "d": "2026-11-09",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-11-09",
   "s": "11:30",
   "e": "12:00",
   "t": "Dúvidas Jelou",
   "fr": "jelou",
   "com": "Beatriz",
   "marcio": false,
   "destaque": false,
   "info": "Sessão para tirar dúvidas de uso do Jelou com a Beatriz (remarcada de 05/11 para 09/11).",
   "rel": []
  },
  {
   "d": "2026-11-09",
   "s": "14:00",
   "e": "15:00",
   "t": "BI · Marketplace",
   "fr": "dash",
   "com": "Marketplace",
   "marcio": false,
   "destaque": true,
   "info": "Reunião com o Marketplace que definiu usar o painel da Venddor; com isso o BI Marketplace 2.0 foi encerrado.",
   "rel": [
    "BI-46"
   ]
  },
  {
   "d": "2026-11-09",
   "s": "15:00",
   "e": "16:00",
   "t": "Alinhamento de cronograma",
   "fr": "ops",
   "com": "Gustavo",
   "marcio": false,
   "destaque": false,
   "info": "Reunião para alinhar prazos e ordem das próximas entregas.",
   "rel": []
  },
  {
   "d": "2026-11-10",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-11-10",
   "s": "11:00",
   "e": "12:00",
   "t": "BI · KAM",
   "fr": "dash",
   "com": "KAM",
   "marcio": false,
   "destaque": true,
   "info": "Remarcada de 09/11: ajustes no painel de OTD da Cobasi e início dos indicadores de OTD da PetLove.",
   "rel": [
    "BI-63"
   ]
  },
  {
   "d": "2026-11-10",
   "s": "14:00",
   "e": "14:30",
   "t": "Shippify WhatsApp · Jelou",
   "fr": "jelou",
   "com": "Jelou",
   "marcio": false,
   "destaque": true,
   "info": "Reunião com a Jelou sobre a migração das contas do WhatsApp do cartão de crédito para linha de crédito, e como fazer isso sem parar o atendimento.",
   "rel": []
  },
  {
   "d": "2026-11-11",
   "s": "09:00",
   "e": "09:45",
   "t": "Weekly BI Meeting",
   "fr": "dash",
   "com": "Márcio",
   "marcio": true,
   "destaque": false,
   "info": "Remarcada de 09/11 (17h) para 11/11 às 9h: reunião semanal com o Márcio para revisar entregas, prioridades e bloqueios de BI.",
   "rel": []
  },
  {
   "d": "2026-11-11",
   "s": "10:00",
   "e": "11:00",
   "t": "SRG · Dados",
   "fr": "dash",
   "com": "Time SRG (suporte e infraestrutura)",
   "marcio": false,
   "destaque": false,
   "info": "Reunião com o time SRG para entender quais dados e indicadores eles precisam acompanhar no BI.",
   "rel": []
  },
  {
   "d": "2026-11-11",
   "s": "10:30",
   "e": "11:00",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-11-11",
   "s": "15:00",
   "e": "16:00",
   "t": "Vinicius / Gustavo",
   "fr": "ops",
   "com": "Gustavo",
   "marcio": false,
   "destaque": false,
   "info": "Conversa individual com o Gustavo, marcada no mesmo dia, para alinhar andamento e próximos passos das entregas.",
   "rel": []
  },
  {
   "d": "2026-11-11",
   "s": "16:00",
   "e": "17:00",
   "t": "Weekly Product Meeting",
   "fr": "ops",
   "com": "Márcio + produto",
   "marcio": true,
   "destaque": false,
   "info": "Reunião semanal do time de Produto com o Márcio: status das frentes e priorização.",
   "rel": []
  },
  {
   "d": "2026-11-12",
   "s": "17:00",
   "e": "17:45",
   "t": "Planejamento Estratégico Ops",
   "fr": "ops",
   "com": "Líderes de cada área",
   "marcio": false,
   "destaque": false,
   "info": "Encontro semanal com um representante de cada área para planejar a operação em datas especiais e fins de semana.",
   "rel": []
  },
  {
   "d": "2026-11-13",
   "s": "09:30",
   "e": "10:15",
   "t": "Jelou · Plano de Ação",
   "fr": "jelou",
   "com": "Márcio, Operações, Comunidade",
   "marcio": true,
   "destaque": true,
   "info": "Reunião convocada pelo Márcio para definir ações que reduzam a fatura do Jelou depois do salto das mensagens de marketing em outubro.",
   "rel": [
    "BI-67",
    "BI-68"
   ]
  },
  {
   "d": "2026-11-16",
   "s": "15:00",
   "e": "16:00",
   "t": "Estrutura de atendimento com IA",
   "fr": "jelou",
   "com": "Operações, times de atendimento",
   "marcio": false,
   "destaque": false,
   "info": "Encontro presencial marcado pelo Vinicius para revisar como o atendimento com IA vai funcionar dentro do Jelou.",
   "rel": [
    "PROD-273",
    "PROD-268"
   ]
  },
  {
   "d": "2026-11-17",
   "s": "11:15",
   "e": "11:45",
   "t": "Envio WhatsApp - Webcontinental Reversa",
   "fr": "jelou",
   "com": "Comercial",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento com o Comercial sobre o envio de mensagens de WhatsApp pelo Jelou para a operação de reversa (devoluções) da Webcontinental.",
   "rel": []
  },
  {
   "d": "2026-11-17",
   "s": "14:00",
   "e": "14:45",
   "t": "Weekly BI Meeting",
   "fr": "dash",
   "com": "Márcio",
   "marcio": true,
   "destaque": false,
   "info": "Remarcada de segunda (16/11, 17h) para terça às 14h; a reunião semanal com o Márcio passa a ser às terças, para revisar entregas, prioridades e bloqueios de BI.",
   "rel": []
  },
  {
   "d": "2026-11-17",
   "s": "15:00",
   "e": "15:30",
   "t": "Gestão das Contas Claro",
   "fr": "ops",
   "com": "Times internos",
   "marcio": false,
   "destaque": false,
   "info": "Conversa sobre quem controla e acompanha as linhas e contas de telefonia da Claro usadas pela empresa.",
   "rel": []
  },
  {
   "d": "2026-11-17",
   "s": "15:30",
   "e": "16:00",
   "t": "Ajuste workflow Jelou",
   "fr": "jelou",
   "com": "Atendimento",
   "marcio": false,
   "destaque": false,
   "info": "Sessão marcada pelo Vinicius com o time de atendimento para ajustar um fluxo de trabalho dentro do Jelou.",
   "rel": []
  },
  {
   "d": "2026-11-18",
   "s": "11:00",
   "e": "11:30",
   "t": "Criação de modelos Jelou - Responsáveis",
   "fr": "jelou",
   "com": "Responsáveis de cada time",
   "marcio": false,
   "destaque": true,
   "info": "Alinhamento com as pessoas escolhidas para criar modelos de mensagem no Jelou; depois disso, os demais só poderão disparar campanhas com modelos prontos.",
   "rel": [
    "PROD-294"
   ]
  },
  {
   "d": "2026-11-18",
   "s": "16:00",
   "e": "17:00",
   "t": "Weekly Product Meeting",
   "fr": "ops",
   "com": "Márcio + produto",
   "marcio": true,
   "destaque": false,
   "info": "Reunião semanal do time de Produto com o Márcio: status das frentes e priorização.",
   "rel": []
  },
  {
   "d": "2026-11-19",
   "s": "16:00",
   "e": "18:00",
   "t": "Apresentação Datadog",
   "fr": "ops",
   "com": "Tech, QA e Datadog",
   "marcio": false,
   "destaque": false,
   "info": "Apresentação da ferramenta de monitoramento Datadog para o time de tecnologia, para avaliar se ela ajuda a acompanhar falhas e desempenho dos sistemas.",
   "rel": []
  },
  {
   "d": "2026-11-23",
   "s": "11:00",
   "e": "12:00",
   "t": "Gustavo / Vinicius",
   "fr": "ops",
   "com": "Gustavo (Tecnologia)",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento individual marcado pelo Vinicius com o Gustavo, do time de Tecnologia.",
   "rel": []
  },
  {
   "d": "2026-11-23",
   "s": "15:00",
   "e": "15:45",
   "t": "Daily · Jelou",
   "fr": "jelou",
   "com": "Isabela",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento diário com a Isabela sobre atendimento, filas e incidentes do Jelou.",
   "rel": []
  },
  {
   "d": "2026-11-24",
   "s": "14:00",
   "e": "14:45",
   "t": "Weekly BI Meeting",
   "fr": "dash",
   "com": "Márcio",
   "marcio": true,
   "destaque": false,
   "info": "Reunião semanal com o Márcio, agora fixa às terças às 14h, para revisar entregas, prioridades e bloqueios de BI.",
   "rel": []
  },
  {
   "d": "2026-11-24",
   "s": "16:00",
   "e": "17:00",
   "t": "2ª rodada · validação do atendimento com IA",
   "fr": "jelou",
   "com": "Marketing e Comunidade",
   "marcio": false,
   "destaque": true,
   "info": "Segunda rodada de testes do atendimento com IA para motoristas, remarcada para a tarde, antes de liberar para todos.",
   "rel": [
    "PROD-273"
   ]
  },
  {
   "d": "2026-11-25",
   "s": "10:00",
   "e": "11:00",
   "t": "Weekly Product Meeting",
   "fr": "ops",
   "com": "Márcio + produto",
   "marcio": true,
   "destaque": false,
   "info": "Reunião semanal do time de Produto com o Márcio: status das frentes e priorização. Nesta semana foi antecipada para quarta às 10h.",
   "rel": []
  },
  {
   "d": "2026-11-25",
   "s": "14:00",
   "e": "15:00",
   "t": "Shippify Data · catch up",
   "fr": "seg",
   "com": "Tecnologia (dados e acessos)",
   "marcio": false,
   "destaque": false,
   "info": "Substitui a conversa de hoje com o Gustavo: alinhamento com o time de Tecnologia, incluindo a apresentação do Midpoint já com acesso para o Vinicius.",
   "rel": [
    "SRGDT-3"
   ]
  },
  {
   "d": "2026-11-25",
   "s": "15:30",
   "e": "17:00",
   "t": "Apresentação · Roadmap 2027",
   "fr": "ops",
   "com": "Líderes técnicos e produto",
   "marcio": true,
   "destaque": true,
   "info": "Apresentação do roadmap de 2027 para líderes técnicos e produto; até 26/11 o grupo entrega ao Márcio um prazo macro de cada projeto.",
   "rel": []
  },
  {
   "d": "2026-11-26",
   "s": "11:45",
   "e": "12:15",
   "t": "Alinhamento Cobrança Jelou · Webcontinental",
   "fr": "jelou",
   "com": "Comercial e Financeiro",
   "marcio": false,
   "destaque": false,
   "info": "Define como cobrar da Webcontinental os envios de WhatsApp feitos pelo Jelou na reversa. Remarcada para quinta, a pedido do Vinicius, para não coincidir com o roadmap.",
   "rel": []
  },
  {
   "d": "2026-11-26",
   "s": "15:00",
   "e": "15:45",
   "t": "Extensão e-mail cobranca@shippify.co",
   "fr": "seg",
   "com": "Financeiro, Tecnologia",
   "marcio": false,
   "destaque": false,
   "info": "Conversa sobre a extensão criada pelo Financeiro para alertar e-mails urgentes da conta de Cobrança, para entender o uso do e-mail e do ChatGPT e definir uma forma segura e oficial de substituir. Antecipada para cerca de 14h40 a pedido do Financeiro.",
   "rel": [
    "SRGDT-1"
   ]
  },
  {
   "d": "2026-11-26",
   "s": "15:30",
   "e": "17:00",
   "t": "Estimativa 1 · Roadmap 2027",
   "fr": "ops",
   "com": "Líderes técnicos e produto",
   "marcio": true,
   "destaque": true,
   "info": "Primeira sessão para estimar o prazo de cada projeto do roadmap 2027; coincide em parte com a conversa sobre a extensão de e-mail da Cobrança (15h).",
   "rel": []
  },
  {
   "d": "2026-11-26",
   "s": "17:00",
   "e": "17:30",
   "t": "Márcio / Vinicius",
   "fr": "jelou",
   "com": "Márcio e Vinicius",
   "marcio": true,
   "destaque": true,
   "info": "Conversa pedida pelo Márcio para fechar dois assuntos cobrados pela Jelou (aprovação do CSAT e pagamento da fatura de outubro sem parcelamento) e passar novos pedidos.",
   "rel": [
    "PROD-261"
   ]
  },
  {
   "d": "2026-11-27",
   "s": "10:30",
   "e": "10:45",
   "t": "Painel de Faturamento · ajustes do Financeiro",
   "fr": "dash",
   "com": "Financeiro",
   "marcio": false,
   "destaque": false,
   "info": "Conversa rápida com o Financeiro para entender os ajustes pedidos no painel (valor recebido x faturado, extravios, vencidos), antes de mexer nele.",
   "rel": [
    "BI-64"
   ]
  },
  {
   "d": "2026-11-27",
   "s": "11:00",
   "e": "11:45",
   "t": "Jelou · ligações de WhatsApp via atendimento",
   "fr": "jelou",
   "com": "Jelou",
   "marcio": false,
   "destaque": true,
   "info": "Reunião remarcada de 25/11: tirar com a Jelou as dúvidas de custo, limites e gravações da proposta de ligações entre atendente e motorista.",
   "rel": [
    "PROD-293"
   ]
  },
  {
   "d": "2026-11-27",
   "s": "15:30",
   "e": "17:00",
   "t": "Estimativa 2 · Roadmap 2027",
   "fr": "ops",
   "com": "Líderes técnicos e produto",
   "marcio": true,
   "destaque": false,
   "info": "Segunda sessão de estimativa dos projetos do roadmap 2027, para fechar os prazos que vão ao Márcio.",
   "rel": []
  },
  {
   "d": "2026-11-30",
   "s": "10:30",
   "e": "11:30",
   "t": "Jelou · alinhamento com o RH",
   "fr": "jelou",
   "com": "RH",
   "marcio": false,
   "destaque": false,
   "info": "Conversa com o RH sobre o uso do Jelou pela área.",
   "rel": []
  },
  {
   "d": "2026-11-30",
   "s": "14:00",
   "e": "15:00",
   "t": "Weekly Data <> SRG",
   "fr": "dash",
   "com": "Time SRG e dados",
   "marcio": false,
   "destaque": false,
   "info": "Novo encontro semanal com o time SRG para acompanhar dados e ferramentas, incluindo a volta do Metabase.",
   "rel": []
  },
  {
   "d": "2026-12-01",
   "s": "10:00",
   "e": "10:30",
   "t": "WhatsApp da Loja do entregador",
   "fr": "jelou",
   "com": "Marketing, Márcio",
   "marcio": true,
   "destaque": true,
   "info": "Decidido lançar o WhatsApp da loja com atendimento humano no Jelou; a IA fica para depois por causa do custo.",
   "rel": [
    "PROD-268"
   ]
  },
  {
   "d": "2026-12-01",
   "s": "11:00",
   "e": "12:00",
   "t": "Canais de contato ativo dos galpões",
   "fr": "ops",
   "com": "Operações, Tecnologia, Márcio",
   "marcio": true,
   "destaque": false,
   "info": "Definir por quais canais e números da empresa a Shippify vai contatar ativamente as equipes dos galpões.",
   "rel": []
  },
  {
   "d": "2026-12-01",
   "s": "14:45",
   "e": "15:45",
   "t": "Triagem de Dados",
   "fr": "seg",
   "com": "Time SRG",
   "marcio": false,
   "destaque": false,
   "info": "Sessão com Segurança para revisar e classificar os dados e ferramentas usados pelos times.",
   "rel": [
    "SRGDT-1"
   ]
  },
  {
   "d": "2026-12-02",
   "s": "11:00",
   "e": "11:30",
   "t": "Alinhamento - Jelou",
   "fr": "jelou",
   "com": "Fernanda",
   "marcio": false,
   "destaque": false,
   "info": "Alinhamento com a área de RH/galpões sobre o uso do Jelou no dia a dia; remarcado de 01/12 17h para 02/12 11h.",
   "rel": []
  },
  {
   "d": "2026-12-02",
   "s": "14:00",
   "e": "16:00",
   "t": "Gustavo / Vinicius",
   "fr": "dash",
   "com": "Dados (SRG)",
   "marcio": false,
   "destaque": false,
   "info": "Sessão de trabalho para preparar a apresentação do novo programa de dados ao time de Produto.",
   "rel": []
  },
  {
   "d": "2026-12-03",
   "s": "11:00",
   "e": "11:45",
   "t": "Automação Webcontinental",
   "fr": "jelou",
   "com": "Marketplace / operações",
   "marcio": false,
   "destaque": false,
   "info": "Alinhar o envio automático do link de rastreio por WhatsApp para os clientes da Webcontinental (remarcada de 02/12 15h para 03/12 11h).",
   "rel": [
    "PROD-298"
   ]
  },
  {
   "d": "2026-12-03",
   "s": "16:00",
   "e": "17:00",
   "t": "Jelou · fluxo de atendimento do RH",
   "fr": "jelou",
   "com": "RH",
   "marcio": false,
   "destaque": false,
   "info": "Revisar com o RH o fluxo de atendimento montado no Jelou antes dos testes.",
   "rel": [
    "PROD-288"
   ]
  },
  {
   "d": "2026-12-04",
   "s": "15:30",
   "e": "16:30",
   "t": "Weekly Product Meeting",
   "fr": "ops",
   "com": "Márcio + produto",
   "marcio": true,
   "destaque": false,
   "info": "Reunião semanal do time de Produto com o Márcio: status das frentes e priorização (remarcada para sexta 04/12 às 15h30).",
   "rel": []
  },
  {
   "d": "2026-12-08",
   "s": "14:00",
   "e": "14:45",
   "t": "Weekly BI Meeting",
   "fr": "dash",
   "com": "Márcio",
   "marcio": true,
   "destaque": false,
   "info": "Reunião semanal com o Márcio para revisar entregas, prioridades e bloqueios de BI.",
   "rel": []
  },
  {
   "d": "2026-12-09",
   "s": "16:00",
   "e": "17:00",
   "t": "Weekly Product Meeting",
   "fr": "ops",
   "com": "Márcio + produto",
   "marcio": true,
   "destaque": false,
   "info": "Reunião semanal do time de Produto com o Márcio: status das frentes e priorização.",
   "rel": []
  },
  {
   "d": "2026-12-10",
   "s": "17:00",
   "e": "17:45",
   "t": "Planejamento Estratégico Ops",
   "fr": "ops",
   "com": "Líderes de cada área",
   "marcio": false,
   "destaque": false,
   "info": "Encontro semanal com um representante de cada área para planejar a operação em datas especiais e fins de semana.",
   "rel": []
  },
  {
   "d": "2026-12-11",
   "s": "16:00",
   "e": "18:00",
   "t": "Monthly Tech Meeting",
   "fr": "ops",
   "com": "Tech",
   "marcio": false,
   "destaque": false,
   "info": "Reunião mensal do time de Tecnologia com resultados e próximos passos (remarcada de 04/12 para 11/12).",
   "rel": []
  },
  {
   "d": "2026-12-16",
   "s": "16:00",
   "e": "17:00",
   "t": "Weekly Product Meeting",
   "fr": "ops",
   "com": "Márcio + produto",
   "marcio": true,
   "destaque": false,
   "info": "Reunião semanal do time de Produto com o Márcio: status das frentes e priorização.",
   "rel": []
  },
  {
   "d": "2026-12-17",
   "s": "17:00",
   "e": "17:45",
   "t": "Planejamento Estratégico Ops",
   "fr": "ops",
   "com": "Líderes de cada área",
   "marcio": false,
   "destaque": false,
   "info": "Encontro semanal com um representante de cada área para planejar a operação em datas especiais e fins de semana.",
   "rel": []
  },
  {
   "d": "2026-12-09",
   "s": "14:00",
   "e": "15:00",
   "t": "Apresentação · programa de Data Analytics",
   "fr": "dash",
   "com": "Márcio + time de dados",
   "marcio": true,
   "destaque": true,
   "info": "Apresentação do novo programa de dados para o time, marcada pelo Vinicius; o Márcio e a maior parte do time já confirmaram presença.",
   "rel": []
  },
  {
   "d": "2026-12-04",
   "s": "11:00",
   "e": "12:00",
   "t": "Jelou · alinhamento com o RH",
   "fr": "jelou",
   "com": "RH e T&D",
   "marcio": false,
   "destaque": false,
   "info": "Conversa com o RH sobre o uso do Jelou no atendimento deles, antes do alinhamento do fluxo de T&D na próxima semana.",
   "rel": [
    "PROD-288"
   ]
  },
  {
   "d": "2026-12-08",
   "s": "09:00",
   "e": "18:00",
   "t": "AWS Agent Storm · agentes de IA com a AWS",
   "fr": "ops",
   "com": "Márcio + time de produto e dados",
   "marcio": true,
   "destaque": true,
   "info": "Dia inteiro de trabalho presencial com a AWS sobre agentes de IA; ocupa a agenda toda e coincide com a Weekly BI das 14h.",
   "rel": []
  },
  {
   "d": "2026-12-07",
   "s": "17:45",
   "e": "19:05",
   "t": "Fechamento do Roadmap 2027",
   "fr": "ops",
   "com": "Márcio + time de produto",
   "marcio": true,
   "destaque": true,
   "info": "Reunião para fechar as prioridades e entregas de produto e dados para 2027.",
   "rel": []
  },
  {
   "d": "2026-12-07",
   "s": "12:00",
   "e": "13:00",
   "t": "Jelou · permissões e limites de envio com a operação",
   "fr": "jelou",
   "com": "Operação SFS e Food",
   "marcio": false,
   "destaque": false,
   "info": "Reunião de emergência para definir quem pode enviar campanhas no Jelou e como funcionam os limites diários de cada time, depois que o Food ficou sem acesso.",
   "rel": []
  },
  {
   "d": "2026-12-07",
   "s": "15:00",
   "e": "15:45",
   "t": "Jelou · sessão de testes do CSAT",
   "fr": "jelou",
   "com": "Jelou",
   "marcio": false,
   "destaque": true,
   "info": "Sessão com a Jelou para revisar os testes da pesquisa de satisfação e combinar os próximos canais.",
   "rel": [
    "PROD-261"
   ]
  },
  {
   "d": "2026-12-07",
   "s": "16:00",
   "e": "17:00",
   "t": "Jelou · atendimento do RH",
   "fr": "jelou",
   "com": "RH",
   "marcio": false,
   "destaque": false,
   "info": "Remarcada das 10h para as 16h; a parte de T&D não pôde participar e o assunto segue no alinhamento de quinta (10/12).",
   "rel": [
    "PROD-288"
   ]
  },
  {
   "d": "2026-12-07",
   "s": "17:00",
   "e": "17:30",
   "t": "Alinhamento 1:1 com produto",
   "fr": "ops",
   "com": "Produto",
   "marcio": false,
   "destaque": false,
   "info": "Conversa rápida com o time de produto antes do fechamento do Roadmap 2027.",
   "rel": []
  },
  {
   "d": "2026-12-10",
   "s": "15:00",
   "e": "16:00",
   "t": "Jelou · mensagens do atendimento do RH",
   "fr": "jelou",
   "com": "RH",
   "marcio": false,
   "destaque": false,
   "info": "Definir os textos das mensagens que o RH vai usar no atendimento pelo Jelou.",
   "rel": [
    "PROD-288"
   ]
  },
  {
   "d": "2026-12-10",
   "s": "10:30",
   "e": "11:30",
   "t": "Jelou · atendimento do RH",
   "fr": "jelou",
   "com": "RH",
   "marcio": false,
   "destaque": false,
   "info": "Continuação do alinhamento do fluxo de atendimento do RH no Jelou, incluindo a parte de Treinamento e Desenvolvimento (remarcada de 07/12).",
   "rel": [
    "PROD-288"
   ]
  }
 ],
 "comms": [
  {
   "d": "2026-10-02",
   "h": "10:11",
   "src": "slack",
   "t": "Novo contrato do Jelou repassado ao Márcio",
   "det": "Contrato revisado enviado pelo Jhon (Jelou) para validação.",
   "tag": "Aprovação",
   "fr": "jelou",
   "marcio": true,
   "link": null,
   "info": "Nova versão do contrato com a Jelou precisa da validação do Márcio antes da assinatura."
  },
  {
   "d": "2026-10-02",
   "h": "10:39",
   "src": "slack",
   "t": "Pedido de aparelhos ajustado para 9 unidades",
   "det": "Retificação da quantidade da operação enviada ao Márcio.",
   "tag": "Info",
   "fr": "ops",
   "marcio": false,
   "link": null,
   "info": "Quantidade final de celulares para a operação, base da compra pedida ao Jonathan."
  },
  {
   "d": "2026-10-05",
   "h": "09:02",
   "src": "email",
   "t": "Declaração de adesão Jelou",
   "det": "Angela (Jelou) enviou para Vinicius, Eduardo Braz e Márcio.",
   "tag": "Aprovação",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a10bf13891ee881",
   "info": "Documento formal de adesão ao contrato da Jelou, que precisa de assinatura da Shippify."
  },
  {
   "d": "2026-10-05",
   "h": "10:12",
   "src": "email",
   "t": "Problema no armazenamento do CSAT",
   "det": "Chamado aberto no suporte da Jelou (bloqueia PROD-261).",
   "tag": "Bloqueio",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a0fcef25c51ef04",
   "info": "As respostas da pesquisa de satisfação não estão sendo gravadas. É o que bloqueia o PROD-261."
  },
  {
   "d": "2026-10-05",
   "h": "11:12",
   "src": "email",
   "t": "Termos em elaboração com o Jurídico",
   "det": "Thread com Jurídico interno e escritório externo, Márcio em cópia.",
   "tag": "Info",
   "fr": "ops",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a0c94792d45a2a8",
   "info": "Termos de uso em revisão com o Jurídico interno e o escritório externo."
  },
  {
   "d": "2026-10-05",
   "h": "18:56",
   "src": "email",
   "t": "Erro de DDD (MG): retorno da Jelou",
   "det": "Angela respondeu sobre o caso do BI-53.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a0e803bf3393fc4",
   "info": "Resposta da Jelou sobre a correção do BI-53."
  },
  {
   "d": "2026-10-06",
   "h": "10:22",
   "src": "email",
   "t": "Canal e projeto conectados ao chat do aplicativo",
   "det": "Solicitação enviada ao suporte da Jelou.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a1115def5aaae78",
   "info": "Pedido para ligar o chat do app ao projeto certo no Jelou."
  },
  {
   "d": "2026-10-06",
   "h": "10:26",
   "src": "slack",
   "t": "KAM será o piloto da nova ferramenta de dashboards",
   "det": "Comunicado ao Lucas Sousa e à Maria Luiza: troca de ferramenta começa pelo KAM.",
   "tag": "Decisão",
   "fr": "dash",
   "marcio": false,
   "link": null,
   "info": "Dashboards passam a ser feitos como páginas web no Claude, dando mais autonomia às áreas. O KAM testa primeiro."
  },
  {
   "d": "2026-10-06",
   "h": "10:43",
   "src": "slack",
   "t": "RH ainda não começou a usar o Jelou",
   "det": "Ofereci apoio à Sofia e à Fernanda para iniciar o uso.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Mesmo com o número integrado, o RH não iniciou o uso. Sem adoção, o investimento na integração não gera retorno."
  },
  {
   "d": "2026-10-06",
   "h": "12:18",
   "src": "slack",
   "t": "Dashboard Suporte TOTVS compartilhado",
   "det": "Link enviado ao Diego (06/10) e ao Angel (07/10).",
   "tag": "Entrega",
   "fr": "dash",
   "marcio": false,
   "link": null,
   "info": "Entrega do BI-56 para quem acompanha o canal TOTVS."
  },
  {
   "d": "2026-10-07",
   "h": "18:43",
   "src": "email",
   "t": "Mudança na precificação da Meta",
   "det": "Angela (Jelou) avisa impacto no custo de mensagens.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a11852862d44d07",
   "info": "A Meta mudou o preço das mensagens de WhatsApp, o que aumenta o custo do Jelou."
  },
  {
   "d": "2026-10-08",
   "h": "09:30",
   "src": "slack",
   "t": "Teste do chat do app integrado ao Jelou",
   "det": "Evidências alinhadas com o Gabriel Goldner.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Validação de que mensagens do chat do aplicativo chegam corretamente ao Jelou."
  },
  {
   "d": "2026-10-09",
   "h": "10:20",
   "src": "slack",
   "t": "Cobertura de férias: acesso total ao Jelou para a Sairys",
   "det": "Garantir resposta a urgências durante as férias.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Garante que alguém consiga mudar configurações urgentes do Jelou durante as férias."
  },
  {
   "d": "2026-10-09",
   "h": "16:58",
   "src": "slack",
   "t": "Alinhamento de férias com o Márcio",
   "det": "Jelou só com suporte (Sairys e Lucas), melhorias pausadas; BIs atualizando, exceto Marketplace (pausado a pedido); novos dashboards via Claude.",
   "tag": "Decisão",
   "fr": "ops",
   "marcio": true,
   "link": null,
   "info": "Combinado do que ficou pausado e de quem cobria cada frente durante as férias."
  },
  {
   "d": "2026-10-13",
   "h": "09:52",
   "src": "slack",
   "t": "#tech-support: inclusão na fila Rappi Food (Jelou)",
   "det": "Pedido do João Batista, recebido durante as férias.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Pedido de acesso a uma fila de atendimento. Mostra a demanda recorrente de gestão de acessos do Jelou."
  },
  {
   "d": "2026-10-15",
   "h": "11:47",
   "src": "slack",
   "t": "#tech-support: acesso à fila de Backoffice (Jelou)",
   "det": "Pedido do Tiago Pimentel, recebido durante as férias.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Pedido de acesso à fila do BKO criada no PROD-267."
  },
  {
   "d": "2026-10-16",
   "h": "13:30",
   "src": "slack",
   "t": "#tech-support: dúvida sobre regras de atribuição do Jelou",
   "det": "Hadassa pergunta o limite de atendimentos por usuário.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Pergunta sobre quantos atendimentos cada usuário pode receber. Indica falta de documentação para a operação."
  },
  {
   "d": "2026-10-20",
   "h": "08:56",
   "src": "slack",
   "t": "#tech-support: acesso da Isabela bloqueado no Jelou",
   "det": "Recebido durante as férias.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Usuária-chave da operação ficou sem acesso. Risco de atendimento parado."
  },
  {
   "d": "2026-10-20",
   "h": "11:05",
   "src": "email",
   "t": "Consumo de mensagens de serviço até 15/10 e projeção",
   "det": "Jelou antecipa o custo do mês.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a159a1d8b64e1b4",
   "info": "Projeção da Jelou para o custo do mês, base para o plano de redução."
  },
  {
   "d": "2026-10-20",
   "h": "12:07",
   "src": "slack",
   "t": "#tech-support: acessos para nova atendente (Jessica)",
   "det": "Gustavo Faiad pede 4 filas de CX.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Onboarding de nova atendente em 4 filas de CX."
  },
  {
   "d": "2026-10-22",
   "h": "09:00",
   "src": "email",
   "t": "Jelou envia análise dos fluxos que mais geram custo",
   "det": "Na thread de cobrança com o Financeiro; Pamela pediu fatura ajustada.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1637ba8599f321",
   "info": "Mostra quais fluxos consomem mais mensagens: é onde cortar primeiro."
  },
  {
   "d": "2026-10-22",
   "h": "16:44",
   "src": "email",
   "t": "Compra de telefones e chips · líderes e analista Meli",
   "det": "Alcione para o Márcio, Vinicius em cópia.",
   "tag": "Aprovação",
   "fr": "ops",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1372f9a46e9164",
   "info": "Pedido de equipamentos para a operação Mercado Livre, aguardando o Márcio."
  },
  {
   "d": "2026-10-23",
   "h": "13:35",
   "src": "slack",
   "t": "#tech-support: cadastro de usuários da Torre de Controle",
   "det": "Vitor Lousada pede cadastro de 8 usuários no Jelou.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Expansão do Jelou para a Torre de Controle (Middle Mile)."
  },
  {
   "d": "2026-10-26",
   "h": "09:28",
   "src": "email",
   "t": "Alteração no PMA",
   "det": "Pedido enviado ao suporte da Jelou.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a1782b7ebd4036b",
   "info": "Ajuste solicitado à Jelou na configuração do PMA."
  },
  {
   "d": "2026-10-26",
   "h": "10:40",
   "src": "slack",
   "t": "Pauta com a Jelou definida",
   "det": "Finalizar CSAT, revisar documento de custos e avaliar atendimento com IA do Marketplace.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Prioridades com a Jelou após as férias: CSAT, custos e IA do Marketplace."
  },
  {
   "d": "2026-10-26",
   "h": "11:27",
   "src": "slack",
   "t": "Marketplace: chip dedicado à prospecção",
   "det": "Pamela alinhou que o Vinicius entrega um chip exclusivo para prospecção.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Separar o número de prospecção do número de atendimento aos sellers atuais."
  },
  {
   "d": "2026-10-26",
   "h": "14:42",
   "src": "slack",
   "t": "Dashboard financeiro EDSP enviado à Yara",
   "det": "Versão para validação do Financeiro (BI-61).",
   "tag": "Entrega",
   "fr": "dash",
   "marcio": false,
   "link": null,
   "info": "Versão do BI-61 entregue para validação. O Financeiro precisa confirmar as regras."
  },
  {
   "d": "2026-10-26",
   "h": "15:34",
   "src": "email",
   "t": "Faturas Jelou 0067, 0068 e 0069 encaminhadas pelo Márcio",
   "det": "Para conferência do consumo.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1797e48b2b2fdc",
   "info": "Faturas para conferir o consumo cobrado pela Jelou."
  },
  {
   "d": "2026-10-26",
   "h": "15:59",
   "src": "slack",
   "t": "Pedido: habilitar campanhas no Jelou para o Gustavo Faiad",
   "det": "Aberto pela Hadassa; resolvido no dia seguinte (BI-62).",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Permissão para disparar campanhas, concluída no BI-62."
  },
  {
   "d": "2026-10-26",
   "h": "16:10",
   "src": "email",
   "t": "Solicitação de 9 aparelhos · equipe B2B2C",
   "det": "Enviado ao Jonathan, Márcio em cópia. Aguardando aprovação.",
   "tag": "Aprovação",
   "fr": "ops",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a10c3b7dc72ed36",
   "info": "Pedido formal de celulares para o B2B2C, depende de aprovação."
  },
  {
   "d": "2026-10-27",
   "h": "11:00",
   "src": "email",
   "t": "TEC-2627 e TEC-2634 aguardando revisão do suporte",
   "det": "Automação do Jira pede ação nos chamados.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a17da9b1efef38d",
   "info": "Chamados no suporte de Tecnologia parados aguardando revisão."
  },
  {
   "d": "2026-10-27",
   "h": "11:22",
   "src": "slack",
   "t": "Dashboard KAM liberado para teste com a Cobasi",
   "det": "Link enviado ao Lucas Sousa e à Maria Luiza.",
   "tag": "Entrega",
   "fr": "dash",
   "marcio": false,
   "link": null,
   "info": "Primeira versão do BI-63 em teste pelo time de KAM."
  },
  {
   "d": "2026-10-27",
   "h": "15:39",
   "src": "slack",
   "t": "6 perguntas à Yara para o faturamento consolidado",
   "det": "FM entra ou não, faturamento bruto x recebido, coluna oficial do SFS e data de competência.",
   "tag": "Pendência",
   "fr": "dash",
   "marcio": false,
   "link": null,
   "info": "Regras de negócio que definem o número oficial de faturamento. Sem as respostas, o BI-64 não avança."
  },
  {
   "d": "2026-10-27",
   "h": "16:45",
   "src": "email",
   "t": "Jelou cobra pagamento de fatura em aberto",
   "det": "Fatura 0069 paga; nova cobrança enviada ao Financeiro.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1637ba8599f321",
   "info": "Ainda há valor pendente com a Jelou mesmo após o pagamento da fatura 0069."
  },
  {
   "d": "2026-10-27",
   "h": "16:47",
   "src": "slack",
   "t": "Aprovação da compra de aparelhos",
   "det": "Pedi ao Márcio para checar o e-mail do Jonathan e indicar o gestor aprovador.",
   "tag": "Aprovação",
   "fr": "ops",
   "marcio": true,
   "link": null,
   "info": "A compra está parada porque não há gestor aprovador definido."
  },
  {
   "d": "2026-10-28",
   "h": "10:43",
   "src": "slack",
   "t": "KAM aponta divergência na Cobasi: 236 x 213 pedidos",
   "det": "Amostra de 22/10 (cerca de 10% de diferença). Revisão conjunta na sexta (30/10).",
   "tag": "Bloqueio",
   "fr": "dash",
   "marcio": true,
   "link": null,
   "info": "O BI mostra cerca de 10% menos pedidos que a base do KAM. Precisa ser resolvido antes de o painel ser usado com o cliente."
  },
  {
   "d": "2026-10-28",
   "h": "10:50",
   "src": "slack",
   "t": "Usuários da Torre de Controle no Jelou",
   "det": "Orientei o Lucas Colhado a abrir chamado na Jelou e reenviar convites expirados.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Convites do Jelou expiram em 24h. Orientação para reenviar e abrir chamado."
  },
  {
   "d": "2026-10-28",
   "h": "10:58",
   "src": "email",
   "t": "Chamado Jelou: adicionar usuários",
   "det": "Lucas Colhado abriu o chamado (Torre de Controle).",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a182cddd542af3b",
   "info": "Chamado formal para liberar os usuários da Torre de Controle."
  },
  {
   "d": "2026-10-28",
   "h": "15:32",
   "src": "email",
   "t": "Chamado aberto: Instagram sem envio de mensagens",
   "det": "Ticket #22512 aberto no suporte da Jelou, Márcio em cópia (BI-65).",
   "tag": "Bloqueio",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a183c95f96d9d88",
   "info": "Atendimento pelo Instagram parado. Afeta contato com clientes e motoristas."
  },
  {
   "d": "2026-10-28",
   "h": "17:12",
   "src": "email",
   "t": "Sairys abre chamado sobre o widget Driver Brasil Web",
   "det": "Dúvidas sobre o widget enviadas ao suporte da Jelou, Vinicius em cópia.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a18424590fc2449",
   "info": "Dúvidas sobre o widget de atendimento do site, aberto pela Sairys no suporte da Jelou."
  },
  {
   "d": "2026-10-28",
   "h": "17:19",
   "src": "email",
   "t": "Curso Claude 101 concluído",
   "det": "Capacitação da Anthropic Academy, base para os dashboards feitos no Claude.",
   "tag": "Info",
   "fr": "dash",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a1842a91a425fd6",
   "info": "Capacitação oficial da Anthropic sobre o uso do Claude."
  },
  {
   "d": "2026-10-29",
   "h": "10:00",
   "src": "email",
   "t": "Instagram e Facebook voltaram a funcionar",
   "det": "Canais excluídos e reconectados; confirmação enviada à Jelou.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a183c95f96d9d88",
   "info": "Problema do BI-65 resolvido em menos de 24h."
  },
  {
   "d": "2026-10-29",
   "h": "12:49",
   "src": "email",
   "t": "Nova cobrança da Jelou",
   "det": "Lembrete de pagamento enviado à Pamela, com Financeiro e Márcio em cópia.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1637ba8599f321",
   "info": "A Jelou segue cobrando valor em aberto. O Financeiro precisa conferir as faturas."
  },
  {
   "d": "2026-10-29",
   "h": "16:21",
   "src": "slack",
   "t": "Pedido à Jelou: bot de IA com atendimento via API",
   "det": "A Angela depende do Denny (em evento no México). O tema entra na Sesión 5 de 04/11.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Robô de IA que responde consultando dados por API, reduzindo atendimento humano e custo."
  },
  {
   "d": "2026-10-29",
   "h": "16:22",
   "src": "slack",
   "t": "Migrar a comunicação dos motoristas do WhatsApp para o app",
   "det": "Alinhamento marcado com o Gabriel Goldner para 30/10 às 16h.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Usar o chat do app em vez do WhatsApp reduz o custo por mensagem cobrado pela Meta."
  },
  {
   "d": "2026-10-30",
   "h": "09:12",
   "src": "slack",
   "t": "Treinamento para reduzir mensagens quebradas no Jelou",
   "det": "Ação alinhada com a Elti.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Mensagens enviadas em várias partes viram várias cobranças. Treinar o time reduz custo."
  },
  {
   "d": "2026-10-30",
   "h": "09:14",
   "src": "slack",
   "t": "Plano de redução de custos do Jelou",
   "det": "Treinamento para reduzir mensagens, IA primeiro no Marketplace e depois nos demais canais, e chat do app no lugar do WhatsApp.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": true,
   "link": null,
   "info": "Resultado da reunião de 29/10 com Pamela e Márcio: as três frentes para baixar a conta do Jelou."
  },
  {
   "d": "2026-10-30",
   "h": "10:01",
   "src": "slack",
   "t": "Cobrança à Yara sobre o dashboard EDSP",
   "det": "Validação ainda pendente (BI-61).",
   "tag": "Pendência",
   "fr": "dash",
   "marcio": false,
   "link": null,
   "info": "Sem a validação do Financeiro, o BI-61 não pode ser publicado."
  },
  {
   "d": "2026-10-30",
   "h": "13:25",
   "src": "email",
   "t": "Jelou reforça cobrança com o Financeiro",
   "det": "Lembrete de pagamento enviado à Camila, com Pamela, Tesouraria e Márcio em cópia.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1637ba8599f321",
   "info": "A Jelou segue cobrando valor em aberto. O Financeiro precisa conferir as faturas."
  },
  {
   "d": "2026-10-30",
   "h": "14:04",
   "src": "slack",
   "t": "Pedido do Paulo Nascimento sobre falhas nas campanhas",
   "det": "Encaminhado à Jelou; no futuro o chat do app evita os erros da Meta.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Origem do BI-67: a operação precisa entender por que tantas campanhas falham."
  },
  {
   "d": "2026-10-30",
   "h": "14:27",
   "src": "email",
   "t": "Pedido à Jelou: código de erro e controle de frequência",
   "det": "Falha de 21,13% nas campanhas de outubro. Márcio e Paulo em cópia (BI-67).",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a18dd8b9febad4c",
   "info": "Sem o código de erro não dá para saber se a falha é número inválido, bloqueio ou limite da Meta."
  },
  {
   "d": "2026-10-30",
   "h": "14:34",
   "src": "slack",
   "t": "Patrick incluído na Sesión 5 com a Jelou",
   "det": "Tirar dúvidas com o Denny para seguir com o atendimento com IA.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Destrava o atendimento com IA do Marketplace (PROD-268)."
  },
  {
   "d": "2026-11-03",
   "h": "09:33",
   "src": "slack",
   "t": "Fluxos do RH finalizados",
   "det": "Dúvidas a alinhar com a Fernanda esta semana (PROD-288).",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Avanço do PROD-288: o atendimento do RH pelo Jelou está perto de entrar no ar."
  },
  {
   "d": "2026-11-03",
   "h": "11:06",
   "src": "email",
   "t": "Chamado TEC-2655 (relatório de campanhas) escalado",
   "det": "Automação do Jira pede ação no chamado ligado ao BI-67.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a1a1bb73d43ce57",
   "info": "Chamado interno do BI-67, aguardando retorno da Jelou."
  },
  {
   "d": "2026-11-03",
   "h": "11:14",
   "src": "slack",
   "t": "Fila da Carol Faiad passa para Lojas Americanas",
   "det": "Com a saída da 99Food, a Scarley pediu o ajuste da fila no Jelou.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Mudança de cliente na operação exige ajustar as filas de atendimento do Jelou."
  },
  {
   "d": "2026-11-03",
   "h": "11:43",
   "src": "slack",
   "t": "KAM confirma a origem da divergência da Cobasi",
   "det": "196 pedidos com prazo em 30/10; os 8 'Não coletado - Pagável' explicam a diferença para os 188 do KAM.",
   "tag": "Decisão",
   "fr": "dash",
   "marcio": true,
   "link": null,
   "info": "A diferença era de regra, não de dado: o BI incluía pedidos que o KAM exclui do cálculo. O principal risco da semana passada foi resolvido."
  },
  {
   "d": "2026-11-03",
   "h": "11:58",
   "src": "slack",
   "t": "Yara pede conversa sobre o dashboard EDSP",
   "det": "Reunião marcada para hoje às 16h com Yara e Adriano.",
   "tag": "Pedido",
   "fr": "dash",
   "marcio": false,
   "link": null,
   "info": "Primeiro retorno do Financeiro desde 26/10. Pode destravar o BI-61."
  },
  {
   "d": "2026-11-03",
   "h": "14:52",
   "src": "slack",
   "t": "Opção 99Food removida do menu do Jelou",
   "det": "Com o fim da operação, a opção foi desativada e a Isabela transferiu os atendimentos pendentes.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "A operação 99Food acabou. Tirar a opção do menu evita que motoristas abram atendimentos para uma operação inexistente."
  },
  {
   "d": "2026-11-03",
   "h": "15:37",
   "src": "slack",
   "t": "Lucas Colhado abre o BI-68",
   "det": "Quer saber se o Jelou avisa quando contatos de uma campanha já estão em fila com outro atendente.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Pedido da Torre de Controle para evitar atendimento duplicado ao mesmo contato."
  },
  {
   "d": "2026-11-03",
   "h": "16:45",
   "src": "email",
   "t": "Chamado TEC-2667 (dúvidas do Jelou) escalado",
   "det": "Chamado aberto com Operações, escalado para a equipe técnica e marcado como muito importante.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a1a2d897ee540d4",
   "info": "Dúvidas de Operações sobre o Jelou aguardando retorno da equipe técnica."
  },
  {
   "d": "2026-11-04",
   "h": "09:34",
   "src": "slack",
   "t": "BI Marketplace: seguir internamente ou usar a Venddor",
   "det": "Reunião marcada com o time de Marketplace para decidir o caminho do BI (BI-46).",
   "tag": "Decisão",
   "fr": "dash",
   "marcio": false,
   "link": "",
   "info": "Evita construir um BI que a ferramenta da Venddor talvez já entregue."
  },
  {
   "d": "2026-11-04",
   "h": "09:44",
   "src": "email",
   "t": "Pedido à Jelou: bloqueio de campanhas repetidas",
   "det": "Chamado 22628 aberto pedindo bloqueio ou alerta de envio repetido para o mesmo número. Márcio em cópia (BI-68).",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1a69282dcd1948",
   "info": "Muitos motoristas não recebem as mensagens porque o WhatsApp barra quem recebe campanhas demais."
  },
  {
   "d": "2026-11-04",
   "h": "12:00",
   "src": "email",
   "t": "Jelou: não existe bloqueio prévio de campanha repetida",
   "det": "Das 314 falhas da campanha de 02/11, 285 foram limite de marketing do WhatsApp; esses motoristas receberam outras 7 campanhas em 3 dias. Alternativa: usar a URL de notificação para controlar quem já recebeu.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1a69282dcd1948",
   "info": "O limite é da Meta e soma todos os nossos canais; o controle precisa ser feito por nós ou pago como desenvolvimento à Jelou."
  },
  {
   "d": "2026-11-04",
   "h": "13:42",
   "src": "slack",
   "t": "CSAT: Jelou não envia variáveis ao fechar o chat",
   "det": "A Jelou confirmou que hoje isso não é possível; para seguir com o CSAT será preciso pedir esse desenvolvimento (PROD-261).",
   "tag": "Bloqueio",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Sem essa variável a pesquisa de satisfação não fica ligada ao atendimento que acabou de ser encerrado."
  },
  {
   "d": "2026-11-04",
   "h": "13:48",
   "src": "slack",
   "t": "Jelou indica ajuste no nó de API do fluxo do Patrick",
   "det": "Correção sem custo: mudar a variável da URL do nó de API. O Patrick testou às 15:22 e o valor ainda vem errado.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Erro de configuração no fluxo, não da plataforma; segue em teste com a Jelou."
  },
  {
   "d": "2026-11-04",
   "h": "13:50",
   "src": "slack",
   "t": "Jelou pede para refazer a verificação das contas de WhatsApp",
   "det": "Todas as contas da Shippify precisam refazer o onboarding com código por SMS; a Jelou quer combinar dia e horário.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Cada número de WhatsApp terá de ser verificado de novo; precisa ser planejado para não parar o atendimento."
  },
  {
   "d": "2026-11-04",
   "h": "13:54",
   "src": "slack",
   "t": "BI · Financeiro remarcada para 06/11",
   "det": "A Yara teve outra agenda; a conversa sobre os dashboards de faturamento passou para sexta às 13:30.",
   "tag": "Info",
   "fr": "dash",
   "marcio": false,
   "link": "",
   "info": "Os dashboards BI-61 e BI-64 seguem parados até essa conversa."
  },
  {
   "d": "2026-11-04",
   "h": "14:58",
   "src": "slack",
   "t": "Proposta comercial da Jelou: comparativo de custos a caminho",
   "det": "Angela vai enviar o que é cobrado hoje (SKUs e tarifas) e um comparativo com a nova proposta, para a reunião de 05/11 com o Márcio.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Base para entender usuários, workflows e campanhas cobrados antes de decidir a proposta."
  },
  {
   "d": "2026-11-04",
   "h": "14:58",
   "src": "email",
   "t": "Jelou: webhooks do widget não aceitam chave de segurança",
   "det": "Não é possível adicionar o header de autenticação; alternativas são um parâmetro secreto na URL ou liberar só os IPs da Jelou.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a18424590fc2449",
   "info": "Afeta o reforço de segurança da API da Shippify pedido pelo time técnico."
  },
  {
   "d": "2026-11-04",
   "h": "15:15",
   "src": "slack",
   "t": "Proposta de calendário único de disparos de WhatsApp",
   "det": "Enviada a Operações: um calendário entre Marketing, Marketplace, Reclame Aqui e SFS, limpeza de listas, reenvio só após 24h e templates de utilidade para avisos de rota.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Aguarda Operações decidir se o controle será interno ou se será pedido desenvolvimento pago à Jelou."
  },
  {
   "d": "2026-11-04",
   "h": "16:24",
   "src": "slack",
   "t": "CSAT: abrir chamado para registrar atendente e canal",
   "det": "Próximo passo do CSAT: pedir ao desenvolvimento que grave quem atendeu e por qual canal ao fechar o chat.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Sem esse registro a pesquisa de satisfação não consegue medir a nota por atendente e canal (PROD-261)."
  },
  {
   "d": "2026-11-04",
   "h": "16:58",
   "src": "slack",
   "t": "Fila de SFS no Jelou: acesso ajustado para atendente",
   "det": "Uma atendente não via a fila de SFS (só a de Food); o acesso foi corrigido para o número de Operações e validado.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "A atendente passa a responder os motoristas de SFS pelo canal certo."
  },
  {
   "d": "2026-11-04",
   "h": "17:21",
   "src": "slack",
   "t": "BI · KAM (10/11): incluir link do Meet e nova participante",
   "det": "O time de KAM pediu para adicionar o link da chamada no convite, pois mais uma pessoa da área vai participar.",
   "tag": "Pedido",
   "fr": "dash",
   "marcio": false,
   "link": "",
   "info": "Ajuste simples no convite para a reunião de validação do dashboard de KAM."
  },
  {
   "d": "2026-11-04",
   "h": "22:59",
   "src": "email",
   "t": "Jelou envia o modelo de cobrança atual para comparação",
   "det": "A Jelou mandou o documento com a forma de cobrança vigente, para comparar com o novo esquema antes da reunião de 05/11.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a1a96ede657970b",
   "info": "Base para avaliar se a nova proposta comercial da Jelou reduz ou aumenta o custo mensal."
  },
  {
   "d": "2026-11-04",
   "h": "22:59",
   "src": "email",
   "t": "Jelou envia o modelo de faturamento atual",
   "det": "Base para comparar o custo atual com a nova proposta comercial (a partir da página 6).",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a1a96ede657970b",
   "info": "Com esse documento dá para comparar quanto pagamos hoje com o que a Jelou está propondo."
  },
  {
   "d": "2026-11-05",
   "h": "09:37",
   "src": "slack",
   "t": "Spike: chat da Jelou no app para tirar o suporte do WhatsApp",
   "det": "Card AE-867 criado pelo time de produto: mapear a integração atual da Jelou no app do motorista e o caminho para o chat do app virar o canal principal de suporte.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "O custo do WhatsApp subiu mais de 100%; levar o suporte para o chat do app pode reduzir esse gasto."
  },
  {
   "d": "2026-11-05",
   "h": "09:52",
   "src": "slack",
   "t": "Dashboard KAM: preparar regra de SLA da PetLove",
   "det": "Combinado com o time de KAM montar a explicação de como funciona o SLA da PetLove antes da reunião BI · KAM.",
   "tag": "Pendência",
   "fr": "dash",
   "marcio": false,
   "link": "",
   "info": "Com a regra de SLA escrita, o painel da PetLove pode ser ajustado e testado na reunião de 10/11."
  },
  {
   "d": "2026-11-05",
   "h": "09:55",
   "src": "slack",
   "t": "Campanhas repetidas: controle interno, sem desenvolvimento na Jelou",
   "det": "Decisão de não pagar desenvolvimento agora; times vão coordenar disparos. Pedido ao Vinicius: levantar reenvios da campanha de 02/11.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Não haverá custo extra com a Jelou agora; o controle de quem recebe campanha fica com os próprios times."
  },
  {
   "d": "2026-11-05",
   "h": "10:06",
   "src": "slack",
   "t": "Venddor: API sempre devolve o mesmo pedido",
   "det": "Pedido ao time de Marketplace para levar à Venddor; às 14:38 confirmaram que vão abrir chamado.",
   "tag": "Bloqueio",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "O atendimento com IA do Marketplace não consegue consultar pedidos até a Venddor corrigir ou explicar a API."
  },
  {
   "d": "2026-11-05",
   "h": "10:12",
   "src": "slack",
   "t": "Márcio pede a proposta comercial da Jelou",
   "det": "Pedido antes da reunião de revisão da proposta (11:30).",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": true,
   "link": "",
   "info": "O Márcio precisa do documento da proposta para avaliar o novo custo da Jelou."
  },
  {
   "d": "2026-11-05",
   "h": "10:17",
   "src": "slack",
   "t": "Cobrança à Jelou: respostas formais pendentes",
   "det": "Pedidas por e-mail as respostas sobre o filtro de não lidas e o relatório de erros da Meta; a Jelou disse que ambos estão escalados.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "As áreas internas aguardam essas respostas; a cobrança acelerou o retorno da Jelou no mesmo dia."
  },
  {
   "d": "2026-11-05",
   "h": "10:25",
   "src": "email",
   "t": "Jelou: filtro de não lidas não existe e não está no roadmap",
   "det": "A Jelou vai estimar as horas de desenvolvimento para decidirmos se seguimos.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a0e81f9580a7a68",
   "info": "Ter o filtro de mensagens não lidas vai depender de desenvolvimento pago; a decisão vem depois da estimativa."
  },
  {
   "d": "2026-11-05",
   "h": "10:42",
   "src": "email",
   "t": "Pedido à Jelou: enviar variáveis ao fechar o chat (CSAT)",
   "det": "Solicitação formal de desenvolvimento para a pesquisa de satisfação funcionar no fim do atendimento.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1abf0bb15bbfa9",
   "info": "Sem isso a pesquisa de satisfação não consegue saber qual atendimento está sendo avaliado."
  },
  {
   "d": "2026-11-05",
   "h": "14:53",
   "src": "email",
   "t": "Jelou responde sobre relatório de campanhas",
   "det": "Código de erro já vem na coluna \"Comentário\"; não há filtro nativo de 24h — sugerem limpeza manual, script via API ou melhoria futura.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a18dd8b9febad4c",
   "info": "Já dá para analisar os motivos de falha das campanhas; evitar mensagens repetidas continua sendo trabalho nosso."
  },
  {
   "d": "2026-11-05",
   "h": "15:37",
   "src": "slack",
   "t": "Filtro \"Não lidos\" do Jelou já está funcionando",
   "det": "A Jelou confirmou que a funcionalidade já estava em produção; time de atendimento avisado e chamado encerrado sem custo.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Os atendentes já conseguem ver só as conversas sem resposta, reduzindo motorista esperando no WhatsApp."
  },
  {
   "d": "2026-11-05",
   "h": "15:49",
   "src": "slack",
   "t": "Operações orientado a usar o código de erro das campanhas",
   "det": "Relatório de cada campanha traz o erro da Meta na coluna \"Comentário\"; o time deve retirar esses números antes do próximo envio.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Com a base limpa antes de cada disparo, menos mensagens falham e menos motoristas são bloqueados por excesso."
  },
  {
   "d": "2026-11-05",
   "h": "20:10",
   "src": "email",
   "t": "Operações vai sanear a base antes dos próximos disparos",
   "det": "Após o retorno sobre o código de falha, Operações testou o relatório e vai limpar os contatos com erro antes de novas campanhas.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a1a2d897ee540d4",
   "info": "O controle de envios repetidos passa a ser feito pelo próprio time, sem custo de desenvolvimento na Jelou."
  },
  {
   "d": "2026-11-06",
   "h": "10:58",
   "src": "email",
   "t": "Jelou orienta como a IA passa o atendimento para um humano",
   "det": "Pedido enviado às 10:38. A Jelou revisou o fluxo \"Atendimento com IA\" e indicou ajustes: definir quando a IA deve transferir, mandar para uma equipe (não para uma pessoa), tratar as saídas de erro e testar pelo WhatsApp.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1b11218fd70472",
   "info": "Sem esses ajustes, o motorista com dúvida não resolvida pode ficar preso na IA sem chegar a um atendente."
  },
  {
   "d": "2026-11-06",
   "h": "11:43",
   "src": "email",
   "t": "Chamadas de voz pelo WhatsApp: Jelou detalha regras e pede volume",
   "det": "Dá para pedir permissão de ligação em campanha e o atendente ligar pelo navegador, mas exige desenvolvimento. Limite de 100 chamadas por dia por número; a Jelou pede o volume estimado de ligações para enviar a proposta.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a1b1507bad29342",
   "info": "Para receber o preço, a Shippify precisa informar quantas ligações por mês pretende fazer e confirmar o fluxo desejado."
  },
  {
   "d": "2026-11-06",
   "h": "13:07",
   "src": "email",
   "t": "Chamado do relatório de campanhas da Jelou encerrado",
   "det": "Tecnologia finalizou o chamado TEC-2655 depois da orientação sobre o código de erro nos relatórios.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a18dc6975057557",
   "info": "O assunto dos disparos repetidos está fechado; o controle agora é feito pelos próprios times."
  },
  {
   "d": "2026-11-06",
   "h": "13:20",
   "src": "slack",
   "t": "Reunião BI Financeiro adiada para segunda",
   "det": "Combinado com o Financeiro fazer a conversa na segunda-feira, presencialmente.",
   "tag": "Info",
   "fr": "dash",
   "marcio": false,
   "link": "",
   "info": "A definição do BI de faturamento SFS + EDSP fica para a próxima semana."
  },
  {
   "d": "2026-11-06",
   "h": "16:26",
   "src": "slack",
   "t": "Operações ainda não limpa a base antes das campanhas",
   "det": "Vinicius alertou que o time segue disparando sem retirar os contatos com erro; a dúvida levantada é se os envios continuam indo para as mesmas bases mesmo com taxa alta de falha.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Enquanto a base não for limpa, as campanhas continuam falhando e gastando mensagens com números que não recebem."
  },
  {
   "d": "2026-11-06",
   "h": "18:45",
   "src": "email",
   "t": "Jelou encerra chamado sobre a passagem da IA para atendente",
   "det": "Sem novos comentários nossos, a Jelou fechou o chamado 22684; os ajustes indicados no fluxo \"Atendimento com IA\" ficam com a Shippify.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1b11218fd70472",
   "info": "A Jelou já deu a orientação; agora cabe a nós ajustar e testar o fluxo para o motorista conseguir falar com um humano."
  },
  {
   "d": "2026-11-09",
   "h": "09:37",
   "src": "slack",
   "t": "Faturamento: um painel único com botões SFS, EDSP e Consolidado",
   "det": "Proposta feita à Yara e aceita: em vez de três BIs separados, uma tela só com três botões. Testes serão feitos em conjunto quando estiver pronto.",
   "tag": "Decisão",
   "fr": "dash",
   "marcio": false,
   "link": "",
   "info": "Simplifica a entrega do Financeiro: um único link para ver cada operação e o total (BI-64)."
  },
  {
   "d": "2026-11-09",
   "h": "11:07",
   "src": "slack",
   "t": "Pedido de reunião com a Jelou sobre chamadas de voz",
   "det": "Pedido à Jelou uma sessão para entender na prática as ligações pelo WhatsApp; a Jelou vai reunir o Denny e a equipe de implantação.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Antes de pedir proposta, precisamos entender como as ligações funcionariam e o que muda nos nossos números."
  },
  {
   "d": "2026-11-09",
   "h": "11:20",
   "src": "email",
   "t": "Jelou: limite de 1.000 mensagens vale para Operações e Sprint juntos",
   "det": "No chamado TEC-2667, a liderança reforçou que o limite é compartilhado entre os dois times e que cada um precisa ajustar os disparos ao tamanho da operação.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a1a2d897ee540d4",
   "info": "Os times precisam planejar melhor as campanhas para não estourar o limite diário de envios."
  },
  {
   "d": "2026-11-09",
   "h": "11:30",
   "src": "email",
   "t": "Atendimento com IA passa corretamente para um humano",
   "det": "Depois do ajuste da Jelou, os testes confirmaram que a IA encerra a conversa e transfere o motorista para o atendente. Falta o Marketing validar a linguagem.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1b11218fd70472",
   "info": "O motorista não fica mais preso no robô: quando precisa, é transferido para uma pessoa (PROD-273)."
  },
  {
   "d": "2026-11-09",
   "h": "13:10",
   "src": "slack",
   "t": "Pedido para antecipar a compra dos aparelhos do B2B2C",
   "det": "No canal de suporte do TOTVS, pedido a Compras para seguir com a compra mesmo com a aprovação travada no sistema.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Sem os aparelhos, a entrega dos chips corporativos ao time B2B2C continua parada (PROD-238)."
  },
  {
   "d": "2026-11-09",
   "h": "14:38",
   "src": "email",
   "t": "Chamadas de voz: lista de dúvidas enviada à Jelou",
   "det": "Enviadas perguntas sobre números, funcionamento, gravação/LGPD, cobrança e prazo, incluindo pedido de piloto com um número e uma equipe. Márcio em cópia.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1b1507bad29342",
   "info": "As respostas vão definir se as ligações pelo WhatsApp valem a pena e quanto vão custar."
  },
  {
   "d": "2026-11-10",
   "h": "10:27",
   "src": "email",
   "t": "Jelou confirma que o canal \"Tracking Shippify Brasil\" está ativo",
   "det": "Pedido de verificação enviado à Jelou; o suporte confirmou que o projeto está em uso e conectado a um canal web (widget). Márcio em cópia.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1c562af6188225",
   "info": "Esse canal não pode ser apagado na limpeza: ele ainda atende quem acompanha entregas pelo site."
  },
  {
   "d": "2026-11-10",
   "h": "14:17",
   "src": "slack",
   "t": "Pedido ao time técnico: coluna Source no relatório \"Claude KAM\"",
   "det": "Aberto o chamado TEC-2695 para incluir no relatório as colunas do relatório de chaves CTe; o KAM sugeriu pedir só a coluna Source. Chamado já foi passado ao time técnico.",
   "tag": "Pedido",
   "fr": "dash",
   "marcio": false,
   "link": "",
   "info": "Com essa coluna, o OTD da PetLove pode excluir entregas clonadas e refeitas, deixando o indicador mais justo (BI-63)."
  },
  {
   "d": "2026-11-10",
   "h": "14:20",
   "src": "email",
   "t": "Jelou: contas do WhatsApp vão migrar para linha de crédito",
   "det": "Resumo da reunião: cada conta precisa refazer a validação por código no chip do número, os templates serão sincronizados de novo e a migração deve ser feita fora do horário de operação, em um dia ou escalonada.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a1c67a3492c22ce",
   "info": "Precisamos combinar com os times donos de cada número um horário calmo para a troca, para não interromper campanhas e atendimentos."
  },
  {
   "d": "2026-11-10",
   "h": "16:17",
   "src": "slack",
   "t": "Dúvida: enviar vídeo junto da campanha do Jelou para entregadores do Meli",
   "det": "O time de comunidade montou um modelo de mensagem em massa pedindo que entregadores do Meli concluam um curso obrigatório e perguntou se dá para anexar um vídeo explicativo. Orientação dada: o modelo aprovado aceita só texto e imagem; o vídeo precisa ser enviado individualmente.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "A campanha sai só com texto e imagem; quem quiser mandar o vídeo terá que enviá-lo motorista por motorista, o que dá mais trabalho manual."
  },
  {
   "d": "2026-11-11",
   "h": "09:13",
   "src": "email",
   "t": "Márcio compartilhou as notas do Roadmap 2027 com o time de Produto",
   "det": "Documento \"Notes - Roadmap 2027\" enviado ao grupo de Produto com permissão de edição.",
   "tag": "Info",
   "fr": "ops",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1ca86f6caf0c47",
   "info": "O planejamento de 2027 começou a ser montado e o time de Produto pode contribuir direto no documento."
  },
  {
   "d": "2026-11-11",
   "h": "09:14",
   "src": "slack",
   "t": "Financeiro vai enviar a lista do que quer ver no BI fiscal",
   "det": "A Yara perguntou se existe um checklist para listar e explicar os pontos que quer acompanhar no BI fiscal.",
   "tag": "Pedido",
   "fr": "dash",
   "marcio": false,
   "link": "",
   "info": "Com essa lista, o painel de faturamento passa a ter os requisitos definidos pelo próprio Financeiro, o que reduz retrabalho."
  },
  {
   "d": "2026-11-11",
   "h": "12:27",
   "src": "slack",
   "t": "Comercial: cliente Webcontinental quer receber o link de rastreio por WhatsApp",
   "det": "O time comercial pediu os custos de envio da mensagem de rastreio e das respostas do cliente final. O Vinicius assumiu o tema e pediu mais detalhes sobre o uso esperado.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Pode virar um novo serviço cobrado do cliente; para dar preço é preciso estimar o volume de mensagens e o custo da Meta por envio."
  },
  {
   "d": "2026-11-11",
   "h": "13:28",
   "src": "slack",
   "t": "Operações pediu 3 chips corporativos para o time de Middle Mile",
   "det": "O time já tem os 3 aparelhos corporativos e precisa só dos chips; o Vinicius pediu os nomes completos dos usuários. Um deles fica em Belo Horizonte, então a entrega precisa ser combinada.",
   "tag": "Pedido",
   "fr": "ops",
   "marcio": false,
   "link": "",
   "info": "Sem os chips, esses colaboradores não conseguem usar números corporativos no atendimento; falta definir como fazer a entrega fora de São Paulo."
  },
  {
   "d": "2026-11-11",
   "h": "15:26",
   "src": "email",
   "t": "Jelou: proposta das chamadas de voz deve chegar até o fim da semana",
   "det": "A Jelou informou que está fechando a proposta comercial e que vários times estão respondendo à lista de dúvidas enviada em 09/11 (números, funcionamento, gravação, cobrança e prazo).",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1b1507bad29342",
   "info": "A decisão sobre ligar para motoristas pelo WhatsApp depende dessa proposta, que trará custos e prazo de desenvolvimento."
  },
  {
   "d": "2026-11-11",
   "h": "16:09",
   "src": "slack",
   "t": "Vinicius vai preparar documentação e cronograma para o projeto com a Giovanna",
   "det": "Combinado que ele monta a documentação e os cronogramas e compartilha; ela retoma o assunto quando voltar, em 30/11.",
   "tag": "Pendência",
   "fr": "ops",
   "marcio": false,
   "link": "",
   "info": "Há prazo até o fim do mês para deixar a documentação pronta, sem bloquear outras entregas desta semana."
  },
  {
   "d": "2026-11-11",
   "h": "16:55",
   "src": "slack",
   "t": "Tech Support: automação dos valores dos entregadores MELI será validada em 13/11",
   "det": "Resumo recebido: o repasse dos valores das entregas MELI para a carteira do entregador dependia de etapas manuais; foi criada uma automação que será validada na sexta (13/11) antes de ir para produção.",
   "tag": "Info",
   "fr": "ops",
   "marcio": false,
   "link": "",
   "info": "Se aprovada, os entregadores da MELI passam a ver os valores na carteira mais rápido, reduzindo chamados no atendimento."
  },
  {
   "d": "2026-11-11",
   "h": "16:59",
   "src": "slack",
   "t": "Jelou: removida configuração de envio que apontava para um canal excluído",
   "det": "A Jelou alertou erros no redirecionamento porque uma opção de envio ainda apontava para o canal \"Widget Brasil - CXTeam\", já excluído. O Vinicius removeu a configuração e a Jelou confirmou que está tudo certo.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Elimina um erro recorrente no Jelou e evita que atendimentos sejam direcionados para um canal que não existe mais."
  },
  {
   "d": "2026-11-12",
   "h": "09:25",
   "src": "slack",
   "t": "Chips corporativos do Middle Mile: Vinicius vai confirmar o envio com o RH",
   "det": "Resposta ao pedido de Operações de 3 chips para o time de Middle Mile: o Vinicius vai checar com o RH a entrega e retornar.",
   "tag": "Pendência",
   "fr": "ops",
   "marcio": false,
   "link": "",
   "info": "Sem os chips, o time de Middle Mile segue sem números próprios para o atendimento."
  },
  {
   "d": "2026-11-12",
   "h": "11:52",
   "src": "slack",
   "t": "SRG: criado o primeiro card do levantamento de ferramentas usadas pelos times",
   "det": "O Vinicius foi incluído no novo projeto do SRG no Jira. O primeiro card trata de um aplicativo de alerta de e-mails urgentes usado pelo time de Cobrança; as 127 contas de WhatsApp terão um card próprio, com os times envolvidos.",
   "tag": "Pedido",
   "fr": "seg",
   "marcio": false,
   "link": "",
   "info": "Para cada ferramenta o Vinicius vai entender por que é usada, se é autorizada e se existe substituta, para decidir o que manter ou desligar."
  },
  {
   "d": "2026-11-12",
   "h": "12:13",
   "src": "slack",
   "t": "Datadog: envio de logs ainda não evoluiu",
   "det": "O time de tecnologia ainda não conseguiu mandar ao Datadog só os logs necessários; mandar todos sairia muito caro. Pediu mais um prazo, pois isso também ajudará no desligamento de plataformas antigas.",
   "tag": "Bloqueio",
   "fr": "ops",
   "marcio": false,
   "link": "",
   "info": "Os dados de monitoramento que o Vinicius precisa analisar continuam sem previsão até esse ajuste ser resolvido."
  },
  {
   "d": "2026-11-12",
   "h": "13:57",
   "src": "email",
   "t": "Márcio questiona fatura de outubro da Jelou: mensagens de marketing subiram para US$ 11 mil",
   "det": "Foram 173.220 mensagens de marketing no mês, muito acima do esperado para 2 a 3 mil entregadores ativos; as novas mensagens de serviço da Meta somaram US$ 1,4 mil e a fatura total chegou a cerca de R$ 82 mil. Márcio pediu reunião na sexta (13/11) às 9h30 e o Vinicius confirmou presença para buscar formas de reduzir o custo.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1637ba8599f321",
   "info": "O custo do Jelou saiu do controle em outubro; a reunião de sexta vai definir o que cortar ou ajustar nos disparos para baixar a fatura."
  },
  {
   "d": "2026-11-12",
   "h": "14:00",
   "src": "slack",
   "t": "Operações pediu levantamento de dados dos disparos do Jelou para a reunião com o Márcio",
   "det": "Pedido: quanto foi enviado por cada número, qual o percentual de mensagens de marketing, quanto foi disparo de campanha e quanto foi resposta de conversa, e se houve aumento em relação aos meses anteriores. O Vinicius vai levantar os números antes da reunião.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Com esses dados dá para descobrir qual time ou campanha puxou o custo para cima e propor um plano de redução com base em fatos."
  },
  {
   "d": "2026-11-12",
   "h": "14:43",
   "src": "slack",
   "t": "Jelou explicou como a Meta classifica e cobra as mensagens",
   "det": "O tipo de cada campanha (utilidade ou marketing) é definido pela Meta a partir do texto do modelo enviado, e a cobrança é feita por modelo disparado. Quando o motorista responde, a conversa seguinte é cobrada como serviço.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Mensagens com tom promocional viram marketing, que é mais caro; revisar o texto dos modelos pode reduzir o custo sem cortar comunicações."
  },
  {
   "d": "2026-11-12",
   "h": "15:51",
   "src": "slack",
   "t": "Planejamento Ops: app corrigiu push duplicado e caso da carteira MELI foi encerrado",
   "det": "O time do app publicou a correção dos disparos múltiplos de push (principalmente iOS) e das Smart Notifications; sem deploy previsto nesta semana. O atraso dos valores na carteira dos entregadores MELI não foi falha de sistema, e sim importação manual feita depois do previsto; a automação da importação está em validação.",
   "tag": "Info",
   "fr": "ops",
   "marcio": false,
   "link": "",
   "info": "Os motoristas param de receber notificações repetidas, e a automação vai evitar que valores da MELI atrasem por depender de alguém importar o arquivo."
  },
  {
   "d": "2026-11-12",
   "h": "16:04",
   "src": "slack",
   "t": "Operações finalizou o plano de redução de custos do Jelou",
   "det": "Plano preparado junto com o Vinicius para levar à reunião com o Márcio na sexta (13/11).",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "A reunião de sexta já parte de uma proposta concreta para baixar a fatura do Jelou, e não só do diagnóstico."
  },
  {
   "d": "2026-11-12",
   "h": "18:30",
   "src": "slack",
   "t": "Datadog: Vinicius recebeu acesso e dois painéis básicos foram montados",
   "det": "Tecnologia liberou o acesso e criou painéis sobre uso do app do motorista (dispositivos e push) e sobre entregas, motoristas e servidor web. Ainda há ajuste de permissões a fazer, previsto para 13/11; o Vinicius vai dar feedback para evoluir os painéis.",
   "tag": "Entrega",
   "fr": "ops",
   "marcio": false,
   "link": "",
   "info": "O Vinicius já consegue começar a analisar dados de monitoramento do app, mesmo com o envio completo de logs ainda pendente."
  },
  {
   "d": "2026-11-12",
   "h": "18:56",
   "src": "email",
   "t": "Jelou: CSAT com atendente e canal não precisa de desenvolvimento, só ajuste no fluxo",
   "det": "A plataforma já grava o atendente ao encerrar o chat; o fluxo de teste lia o campo errado, por isso o operador veio vazio. A Jelou pediu três definições: em quais linhas de atendimento aplicar o CSAT, se 'canal' é o tipo (WhatsApp, Instagram) ou a linha (Comunidade, Food etc.) e para onde enviar os dados.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1abf0bb15bbfa9",
   "info": "O CSAT deixa de depender de desenvolvimento pago da Jelou; basta o Vinicius responder às três perguntas para destravar a pesquisa."
  },
  {
   "d": "2026-11-13",
   "h": "10:00",
   "src": "slack",
   "t": "Plano de ação do Jelou: próximos passos definidos",
   "det": "Após a reunião com o Márcio: confirmar se são mesmo 27 operadores pagos, criar boas práticas para mensagens de serviço, listar os templates mais e menos usados e colocar uma trava para aprovar os templates criados pelos times. Foi criado um grupo no Slack para centralizar o plano.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": true,
   "link": "",
   "info": "A redução de custo do Jelou passa a ter ações concretas e um canal único de acompanhamento com o Márcio e Operações."
  },
  {
   "d": "2026-11-13",
   "h": "10:22",
   "src": "slack",
   "t": "Márcio pediu a divisão dos disparos do Jelou por número/time",
   "det": "Marketing de outubro, marketing de novembro até 12/11 e mensagens de serviço de outubro, separados por número e time, para hoje.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": true,
   "link": "",
   "info": "O Márcio quer saber quais times geram a maior parte do custo de mensagens do Jelou."
  },
  {
   "d": "2026-11-13",
   "h": "10:44",
   "src": "slack",
   "t": "Jelou enviou as faturas mensais de junho a outubro",
   "det": "Pedido feito pelo Vinicius para comparar o que foi cobrado com o consumo real de cada mês.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Com as faturas em mãos dá para conferir mês a mês se a cobrança do Jelou bate com o uso."
  },
  {
   "d": "2026-11-13",
   "h": "11:07",
   "src": "slack",
   "t": "Análise de erros de cada time no Jelou entregue a Operações",
   "det": "Análise detalhada, feita com a IA do próprio Jelou, apontando os problemas de cada time (inclusive erros de português nas mensagens). Operações já começou a montar um cronograma de correções a partir dela.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Os times passam a ter uma lista clara do que corrigir nas suas mensagens e fluxos do Jelou."
  },
  {
   "d": "2026-11-13",
   "h": "11:12",
   "src": "slack",
   "t": "Dúvidas de cobrança enviadas à Jelou",
   "det": "Perguntas sobre como são cobradas as \"sessões Jelou\" e se \"operadores\" são cobrados por usuário ativo. A Jelou também perguntou como ficou a proposta de renovação do contrato.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Entender a regra de cobrança é o que permite cortar itens pagos sem uso na fatura."
  },
  {
   "d": "2026-11-13",
   "h": "12:58",
   "src": "email",
   "t": "Jelou enviou relatórios de campanhas separados por marketing e serviço",
   "det": "O relatório da plataforma não filtra por categoria (a Jelou diz que vai incluir esse filtro no futuro); por isso o Vinicius pediu os dados de outubro e de novembro por linha de atendimento e a Jelou enviou à parte.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1d51dff694cdca",
   "info": "Base que faltava para separar quanto do custo vem de mensagens de marketing e quanto de serviço."
  },
  {
   "d": "2026-11-13",
   "h": "13:20",
   "src": "email",
   "t": "Datadog: alerta de consumo de logs acima do contratado",
   "det": "O resumo diário de 12/11 trouxe um alerta de cobrança: o volume de logs enviados ficou acima do compromisso diário do contrato.",
   "tag": "Custo",
   "fr": "ops",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a1d5b5beaf96038",
   "info": "Se o volume continuar alto, o Datadog pode gerar cobrança extra além do contratado."
  },
  {
   "d": "2026-11-13",
   "h": "13:21",
   "src": "slack",
   "t": "Análise de disparos de marketing e serviço entregue ao Márcio",
   "det": "Divisão dos disparos por número/time, conforme pedido pela manhã.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": "",
   "info": "O Márcio já tem a visão de quais times mais disparam mensagens no Jelou."
  },
  {
   "d": "2026-11-13",
   "h": "13:41",
   "src": "slack",
   "t": "Tecnologia achou custo de SMS de token de acesso",
   "det": "Ao revisar despesas, Tecnologia encontrou cobrança de SMS que envia token de acesso. O Vinicius confirmou com Comunidade que o acesso dos motoristas é por e-mail; Tecnologia vai investigar.",
   "tag": "Custo",
   "fr": "ops",
   "marcio": false,
   "link": "",
   "info": "Pode ser um gasto sem uso real, já que o SMS é o canal mais caro."
  },
  {
   "d": "2026-11-13",
   "h": "13:56",
   "src": "slack",
   "t": "Márcio aprovou acompanhar os custos do Jelou em dashboard",
   "det": "O Vinicius propôs entregar a visão pedida em formato de dashboard para incluir os próximos meses; o Márcio concordou.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": true,
   "link": "",
   "info": "Os custos do Jelou passarão a ser acompanhados mês a mês num painel, em vez de análises avulsas."
  },
  {
   "d": "2026-11-13",
   "h": "14:10",
   "src": "slack",
   "t": "Números do relatório não batem com a fatura do Jelou",
   "det": "O Márcio apontou diferença entre relatório e fatura (marketing: 173 mil na fatura x 212 mil no relatório; serviço: 199 mil cobrados x 242 mil). O relatório inclui as falhas; o Vinicius vai cobrar a explicação da Jelou.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "",
   "info": "É preciso entender a diferença para saber se a Shippify está pagando certo pelas mensagens."
  },
  {
   "d": "2026-11-13",
   "h": "16:03",
   "src": "email",
   "t": "CSAT: Shippify respondeu à Jelou o escopo e o destino dos dados",
   "det": "Mesmo fluxo de CSAT para Comunidade, Food, Ship From Store, Marketplace, Backoffice, RH e Reclame Aqui; por enquanto gravar só a área e o atendente na tabela CSAT existente. A Jelou precisa confirmar e aplicar o ajuste nos fluxos.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1abf0bb15bbfa9",
   "info": "Com essa resposta, a pesquisa de satisfação passa a identificar qual área e qual atendente foram avaliados, base do futuro dashboard de CSAT."
  },
  {
   "d": "2026-11-13",
   "h": "16:11",
   "src": "slack",
   "t": "SRG: mapeados os usuários da conta de e-mail da Cobrança",
   "det": "O Vinicius levantou quem usa a conta compartilhada de e-mail da Cobrança e registrou no card do levantamento de ferramentas.",
   "tag": "Info",
   "fr": "seg",
   "marcio": false,
   "link": "",
   "info": "Saber quem usa cada conta compartilhada ajuda a decidir o que manter, ajustar ou desligar no levantamento de ferramentas."
  },
  {
   "d": "2026-11-13",
   "h": "16:40",
   "src": "slack",
   "t": "Atendimento com IA: fornecedor diz que a API funciona e o erro deve estar do lado da Shippify",
   "det": "O fornecedor da API de atendimento com IA testou e não encontrou erro. A dúvida pode ser tratada direto no canal entre os times de tecnologia, sem chamado; o Vinicius vai verificar com Tecnologia.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "A integração do atendimento com IA ainda não funciona; o próximo passo é achar o que está configurado errado do nosso lado."
  },
  {
   "d": "2026-11-13",
   "h": "16:53",
   "src": "slack",
   "t": "Jelou: número de Comunidade passou do limite diário de envios",
   "det": "Disparos de outro time foram feitos pelo número de Comunidade por falta de opção de retorno no número deles. Combinado que esse envio passa a sair pelo número de Food; o Vinicius vai comunicar no canal na segunda (16/11) e verificar com a Jelou uma trava de limite.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Estourar o limite pode bloquear ou encarecer o número de Comunidade; separar os envios por número e criar uma trava evita que isso se repita."
  },
  {
   "d": "2026-11-13",
   "h": "23:47",
   "src": "email",
   "t": "Jelou vai revisar a fatura de outubro após a divergência apontada",
   "det": "O Vinicius enviou a soma por canal mostrando que o relatório não bate com a fatura; a Jelou respondeu que fará uma revisão interna e retornará.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1d51dff694cdca",
   "info": "Se a diferença se confirmar, a Shippify pode ter sido cobrada a mais pelas mensagens de outubro."
  },
  {
   "d": "2026-11-16",
   "h": "09:00",
   "src": "email",
   "t": "Jelou enviou proposta de ligações via WhatsApp",
   "det": "Respostas técnicas e custos: implantação única de US$ 1.600, US$ 0,028 por minuto e prazo de cerca de 1 mês e meio após o aceite. Permite piloto com um número e um time.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1b1507bad29342",
   "info": "Define quanto custaria o atendimento ligar para o motorista pelo WhatsApp; falta decidir se vale fazer um piloto."
  },
  {
   "d": "2026-11-16",
   "h": "10:17",
   "src": "slack",
   "t": "Resumo semanal de envios do Jelou por time",
   "det": "Análise das últimas duas semanas de disparos separados por time enviada à liderança. O resumo passa a sair toda segunda-feira.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": "",
   "info": "Acompanhamento semanal de quanto cada time dispara no Jelou, para controlar o custo das mensagens."
  },
  {
   "d": "2026-11-16",
   "h": "10:21",
   "src": "slack",
   "t": "Jelou: cada time vai usar um número fixo para disparos",
   "det": "Para não estourar o limite diário do número de Comunidade, ficou definido que cada time usa um número só para envio e avisa antes de passar do limite.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Evita que um único número seja sobrecarregado e gere bloqueio ou custo extra nos disparos."
  },
  {
   "d": "2026-11-16",
   "h": "10:48",
   "src": "slack",
   "t": "Plano de contenção de gastos do Jelou alinhado com Operações",
   "det": "Operações confirmou à liderança que já alinhou com o Vinicius um plano para evitar gastos excessivos de disparos daqui para frente.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": true,
   "link": "",
   "info": "Operações e BI combinaram regras para reduzir o custo dos disparos do Jelou."
  },
  {
   "d": "2026-11-16",
   "h": "11:12",
   "src": "email",
   "t": "CSAT: escopo final enviado à Jelou",
   "det": "Definidas as áreas que terão pesquisa de satisfação, os nomes das áreas, o mesmo questionário e as colunas extras para o dashboard.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1abf0bb15bbfa9",
   "info": "Com o escopo fechado, a Jelou pode criar a pesquisa de satisfação em cada área de atendimento."
  },
  {
   "d": "2026-11-16",
   "h": "11:14",
   "src": "slack",
   "t": "Atendimento com IA do Marketplace: seguir no Jelou ou aguardar a Venddor?",
   "det": "A Venddor vai documentar o que dá para fazer; a decisão sobre continuar o desenvolvimento no Jelou foi levada à liderança de Marketplace, considerando o custo de mensagens.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Evita gastar horas de desenvolvimento e custo de mensagens se o fornecedor já for oferecer a solução."
  },
  {
   "d": "2026-11-16",
   "h": "12:23",
   "src": "email",
   "t": "Filtro de mensagens não lidas no Jelou concluído",
   "det": "O time de Tecnologia finalizou o chamado TEC-2551, que cria o filtro para ver mensagens não lidas no Jelou.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a0d8f43d85bffa9",
   "info": "Os atendentes passam a achar com facilidade as conversas que ainda não foram respondidas."
  },
  {
   "d": "2026-11-16",
   "h": "12:34",
   "src": "slack",
   "t": "Custo do Jelou: trazer prévia da fatura em R$",
   "det": "Pedido para mostrar o gasto de envios em reais (considerando o envio de marketing, o mais caro) e fechar até amanhã o teto mensal de envios de Marketing e Marketplace.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "",
   "info": "Permite enxergar antes do fechamento quanto a fatura do Jelou vai custar e limitar os envios dos times mais caros."
  },
  {
   "d": "2026-11-16",
   "h": "14:32",
   "src": "slack",
   "t": "Segurança: mapear por que os times usam ferramentas próprias",
   "det": "Combinado mapear o motivo do uso pela Cobrança e pelos times que usam WhatsApp, e propor uma ferramenta ou ajuste oficial para cada caso.",
   "tag": "Decisão",
   "fr": "seg",
   "marcio": false,
   "link": "",
   "info": "Em vez de só bloquear, a ideia é entender a necessidade de cada time e oferecer uma alternativa segura."
  },
  {
   "d": "2026-11-16",
   "h": "14:46",
   "src": "email",
   "t": "CSAT: escopo final com a Jelou e novo pedido",
   "det": "Respondido o número do time de Atendimento e pedido que o canal Web também receba a pesquisa; incluído o requisito do atendente escolher se envia ou não a pesquisa. Aguardando data do teste.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1e55cab5a75ea0",
   "info": "Fecha o que a pesquisa de satisfação vai medir em cada time antes da Jelou começar a configurar."
  },
  {
   "d": "2026-11-16",
   "h": "14:51",
   "src": "slack",
   "t": "Painel de Faturamento: pedido de filtros com várias opções",
   "det": "O Financeiro pediu para poder selecionar mais de uma opção nos filtros (ex.: referência de janeiro a junho).",
   "tag": "Pedido",
   "fr": "dash",
   "marcio": false,
   "link": "",
   "info": "Melhoria no painel para o Financeiro comparar vários meses ao mesmo tempo."
  },
  {
   "d": "2026-11-16",
   "h": "14:58",
   "src": "slack",
   "t": "CSAT: líderes devem indicar representante para o teste até 17/11",
   "det": "Pedido aos líderes de Comunidade, Food, Ship From Store, Backoffice, Reclame Aqui e Atendimento para indicar quem fará o teste da pesquisa.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Sem um representante de cada time não dá para validar o envio da pesquisa quando a Jelou marcar o teste."
  },
  {
   "d": "2026-11-16",
   "h": "15:28",
   "src": "email",
   "t": "Jelou criou perfis separados para modelos e campanhas",
   "det": "Novos perfis 'Criador de modelos' e 'Criador de campanhas'. O limite diário de envios é requisito novo e deve ser tratado com a gerente de conta.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1e56340b87055d",
   "info": "Já dá para deixar alguns usuários só disparando campanhas, sem poder criar ou alterar mensagens."
  },
  {
   "d": "2026-11-16",
   "h": "16:54",
   "src": "email",
   "t": "Perfis novos do Jelou não separaram modelos e campanhas",
   "det": "No teste, o perfil de campanhas continuou dando acesso a modelos, e o perfil só de criação de campanhas não mostrou nada. Retorno enviado à Jelou com print, Márcio em cópia.",
   "tag": "Bloqueio",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1e56340b87055d",
   "info": "Ainda não dá para deixar alguém só disparando campanhas sem poder mexer nas mensagens; depende de ajuste da Jelou."
  },
  {
   "d": "2026-11-16",
   "h": "18:32",
   "src": "email",
   "t": "Jelou vai revisar os perfis de acesso de modelos e campanhas",
   "det": "O suporte da Jelou confirmou que vai analisar o comportamento dos perfis e retornar com a correção.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1e56340b87055d",
   "info": "A pendência das permissões está com a Jelou; o próximo passo é testar de novo quando eles responderem."
  },
  {
   "d": "2026-11-17",
   "h": "09:36",
   "src": "email",
   "t": "Ligações via WhatsApp: dúvidas enviadas à Jelou antes da aprovação",
   "det": "Perguntas sobre autorização do motorista, composição do custo, limites diários, ligações recebidas e gravações.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1b1507bad29342",
   "info": "A decisão de contratar as ligações depende dessas respostas, porque elas definem o custo real."
  },
  {
   "d": "2026-11-17",
   "h": "10:31",
   "src": "email",
   "t": "Cobrança à Jelou: relatórios de campanhas de Marketing",
   "det": "Pedido de atualização sobre os relatórios de campanhas por categoria, ainda sem resposta.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1d51dff694cdca",
   "info": "Sem esses relatórios não dá para conferir quanto de cada campanha entra como marketing na fatura."
  },
  {
   "d": "2026-11-17",
   "h": "10:52",
   "src": "slack",
   "t": "Só os responsáveis de cada time vão criar modelos no Jelou",
   "det": "Todos continuam podendo enviar campanhas, mas a criação de modelos ficará com uma pessoa por time; reunião com os responsáveis marcada para 18/11.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Reduz modelos duplicados ou mal escritos e ajuda a controlar o que é disparado no WhatsApp."
  },
  {
   "d": "2026-11-17",
   "h": "11:08",
   "src": "slack",
   "t": "Marketplace: seguir com IA no Jelou ou esperar a Venddor?",
   "det": "Pergunta enviada à liderança do Marketplace; ela vai se reunir com a Venddor hoje e retorna.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Evita gastar horas desenvolvendo no Jelou algo que a Venddor pode entregar dentro da própria plataforma."
  },
  {
   "d": "2026-11-17",
   "h": "11:19",
   "src": "email",
   "t": "CSAT: Jelou orçou o desenvolvimento em US$ 960",
   "det": "A gerente de conta informou 12 horas de desenvolvimento, custo único de US$ 960, e pediu aprovação para seguir.",
   "tag": "Aprovação",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1e55cab5a75ea0",
   "info": "Precisa de aprovação do custo para a pesquisa de satisfação seguir nos 6 times de atendimento."
  },
  {
   "d": "2026-11-17",
   "h": "11:48",
   "src": "email",
   "t": "Ligações via WhatsApp: Jelou pede reunião para alinhar escopo",
   "det": "Depois das dúvidas enviadas de manhã, a gerente de conta entendeu que surgiu um novo caso de uso e propôs uma reunião no dia 19, às 11h, para esclarecer condições e escopo.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1b1507bad29342",
   "info": "A aprovação das ligações fica para depois dessa conversa, que vai definir o que a Jelou entrega e quanto custa."
  },
  {
   "d": "2026-11-17",
   "h": "12:00",
   "src": "email",
   "t": "Jelou promete hoje a atualização dos relatórios de Marketing",
   "det": "O suporte da Jelou respondeu à cobrança e disse que a atualização sobre os relatórios de campanhas por categoria sai ainda hoje.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1d51dff694cdca",
   "info": "Se a resposta chegar, a conferência da fatura de outubro pode avançar."
  },
  {
   "d": "2026-11-17",
   "h": "14:00",
   "src": "slack",
   "t": "Webcontinental Reversa: cliente definiu a resposta automática",
   "det": "Quando alguém responder à mensagem de rastreio, o WhatsApp vai avisar que aquele número não é canal de atendimento e orientar a procurar a empresa.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Evita que clientes finais fiquem sem resposta ou caiam no atendimento da Shippify por engano."
  },
  {
   "d": "2026-11-17",
   "h": "15:31",
   "src": "slack",
   "t": "Pedido de bloqueio de 6 usuários no monitor",
   "det": "Operações enviou a lista de usuários que devem perder o acesso ao monitor.",
   "tag": "Pedido",
   "fr": "seg",
   "marcio": false,
   "link": "",
   "info": "Tirar acessos de quem não precisa mais reduz o risco de uso indevido dos dados da operação."
  },
  {
   "d": "2026-11-17",
   "h": "16:20",
   "src": "email",
   "t": "Jelou confirma que a cobrança de mensagens de outubro está correta",
   "det": "Após revisão, a Jelou disse que não há mensagens duplicadas e que a diferença vista vem de outros itens da fatura, como o valor por usuário da plataforma; o chamado foi encerrado.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1d51dff694cdca",
   "info": "A conferência da fatura de outubro pode ser fechada, desde que os números batam separando mensagens e licenças."
  },
  {
   "d": "2026-11-17",
   "h": "16:44",
   "src": "slack",
   "t": "Proposta de divisão do limite diário de WhatsApp entre times",
   "det": "Não haverá número exclusivo para Pilotos; a proposta é Operações SFS com 1.500 mensagens/dia, Food e Comunidade com 250 cada, aguardando o OK dos líderes.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Segura o custo com disparos: qualquer aumento para um time sai da cota de outro, sem limite extra."
  },
  {
   "d": "2026-11-17",
   "h": "16:48",
   "src": "slack",
   "t": "Ata da reunião sobre os números de telefone enviada",
   "det": "Vinicius compartilhou com os líderes envolvidos a ata da reunião sobre as linhas e números usados pelos times.",
   "tag": "Entrega",
   "fr": "ops",
   "marcio": false,
   "link": "",
   "info": "Deixa registrado o que foi combinado sobre quem usa cada número e os próximos passos."
  },
  {
   "d": "2026-11-17",
   "h": "19:22",
   "src": "email",
   "t": "Jelou escala a falha nos perfis de modelos x campanhas",
   "det": "O suporte passou o caso para a equipe responsável, que está investigando por que os novos perfis não separam as permissões.",
   "tag": "Bloqueio",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1e56340b87055d",
   "info": "Enquanto não houver correção, não dá para limitar quem cria modelos de mensagem; o card segue bloqueado."
  },
  {
   "d": "2026-11-18",
   "h": "09:10",
   "src": "slack",
   "t": "Aviso de \"pedido saiu para entrega\" do novo cliente depende da forma de cobrança",
   "det": "Antes de ativar, Comercial e Financeiro precisam definir como cobrar esses envios; preços por mensagem já definidos com o Márcio (marketing R$ 1,00, utilidade e serviço R$ 0,11). Os envios sairão de um número exclusivo para poder separar o custo.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Sem a regra de cobrança definida, a Shippify pagaria as mensagens sem repassar o custo ao cliente."
  },
  {
   "d": "2026-11-18",
   "h": "09:16",
   "src": "slack",
   "t": "Filas de SFS unificadas e acessos ao monitor removidos",
   "det": "Os 6 usuários pedidos perderam acesso ao monitor e as filas de SFS viraram uma só, \"Alocações SFS\" (BI-69).",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Pedido de Operações atendido em menos de um dia: atendimento mais simples e menos gente vendo dados da operação."
  },
  {
   "d": "2026-11-18",
   "h": "10:04",
   "src": "slack",
   "t": "Inventário dos chips corporativos: números sem dono serão cancelados",
   "det": "A pedido do Financeiro, foi disparada uma mensagem para cada número pedindo que o responsável se identifique; ao longo do dia vários números foram confirmados com os times. Os que não responderem terão o plano cancelado.",
   "tag": "Decisão",
   "fr": "ops",
   "marcio": false,
   "link": "",
   "info": "Corta o custo de linhas sem uso e deixa claro quem é responsável por cada número da empresa."
  },
  {
   "d": "2026-11-18",
   "h": "10:58",
   "src": "slack",
   "t": "Pedido de aparelhos saiu da fila de aprovação",
   "det": "A aprovadora informou que o pedido dos aparelhos não está mais com ela; foi pedido ao Compras que verifique o que aconteceu.",
   "tag": "Pendência",
   "fr": "ops",
   "marcio": false,
   "link": "",
   "info": "Se o pedido travou no sistema, a entrega dos aparelhos aos times atrasa."
  },
  {
   "d": "2026-11-18",
   "h": "14:29",
   "src": "email",
   "t": "Nova cobrança à Jelou sobre os perfis de modelos x campanhas",
   "det": "Pedido de atualização sobre a correção dos perfis de acesso, que seguem sem separar quem cria modelos de quem só envia campanhas.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1e56340b87055d",
   "info": "Enquanto a Jelou não corrigir, não dá para travar a criação de modelos só nos responsáveis."
  },
  {
   "d": "2026-11-18",
   "h": "14:59",
   "src": "slack",
   "t": "Jelou explica como cobra \"Sessões\" e \"Operadores\"",
   "det": "Sessões medem os usuários finais que conversam com o assistente pelo WhatsApp (não logins na plataforma); Operadores são cobrados só pelas licenças que fizeram login no período, não pelo total cadastrado.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Ajuda a conferir a fatura e mostra que desligar acessos sem uso reduz o custo com operadores."
  },
  {
   "d": "2026-11-18",
   "h": "15:18",
   "src": "slack",
   "t": "Criadores de modelos definidos por time no Jelou",
   "det": "SFS, Food e Comunidade têm cada um uma responsável pela criação de modelos; o disparo de campanhas fica com cada time, dentro do seu limite diário. A retirada do acesso dos demais aguarda o time de tecnologia.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Cada time passa a controlar seus próprios modelos e cota de envios, sem consumir o limite dos outros."
  },
  {
   "d": "2026-11-18",
   "h": "16:06",
   "src": "email",
   "t": "Perfis de modelos x campanhas continuam falhando no teste",
   "det": "A Jelou ajustou os perfis e pediu novo teste; no teste com só 'Criação de campanha' habilitado, o erro continuou. Retorno enviado à Jelou com evidências.",
   "tag": "Bloqueio",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1e56340b87055d",
   "info": "A separação entre quem cria modelos e quem só dispara campanhas ainda não funciona, então o controle de envios segue pendente (PROD-294)."
  },
  {
   "d": "2026-11-18",
   "h": "16:57",
   "src": "slack",
   "t": "Inventário de chips: conferência dos números sem dono com os times",
   "det": "Números sem responsável identificado estão sendo conferidos com cada time antes do cancelamento; um time pediu a 2ª via de um chip corporativo que ficou com ex-colaboradora, e o pedido vai para o Financeiro.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Continuação da limpeza dos chips: só são cancelados os números que nenhum time reconhece, e os chips ainda necessários são recuperados."
  },
  {
   "d": "2026-11-18",
   "h": "17:32",
   "src": "slack",
   "t": "Dúvidas da fatura de outubro levadas à gerente de conta da Jelou",
   "det": "Perguntado à gerente de conta da Jelou quem trata as dúvidas da fatura de outubro; ela pediu o detalhe da dúvida para encaminhar.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Escalada da diferença entre relatório e fatura de outubro do Jelou (PROD-291), que o suporte fechou sem explicar."
  },
  {
   "d": "2026-11-18",
   "h": "18:06",
   "src": "email",
   "t": "Jelou aponta que o usuário de teste tinha perfil Super Admin",
   "det": "Segundo a Jelou, os perfis Super Admin e Admin liberam quase todos os módulos e mascaram o teste; a recomendação é testar com um usuário sem esses perfis.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1e56340b87055d",
   "info": "Próximo passo é refazer o teste com um usuário comum para confirmar se os novos perfis funcionam."
  },
  {
   "d": "2026-11-18",
   "h": "18:07",
   "src": "slack",
   "t": "Pedido à Jelou: apagar mensagens do canal web sob demanda",
   "det": "Time de produto pediu apoio para perguntar à Jelou se é possível apagar de vez mensagens guardadas na base deles (individualmente ou em lote) e se elas ficam em backup.",
   "tag": "Pedido",
   "fr": "seg",
   "marcio": false,
   "link": "",
   "info": "Verifica se a Shippify consegue atender pedidos de exclusão de dados de usuários no Jelou, um ponto de privacidade (LGPD)."
  },
  {
   "d": "2026-11-19",
   "link": "https://mail.google.com/mail/u/0/#all/1a1e56340b87055d",
   "h": "08:31",
   "src": "email",
   "t": "Teste dos perfis com usuária comum também falhou",
   "det": "Mesmo sem perfil de administrador, a usuária de teste continuou vendo modelos e campanhas; pedido enviado para a Jelou verificar.",
   "tag": "Bloqueio",
   "fr": "jelou",
   "marcio": true,
   "info": "A separação entre quem cria modelos e quem só envia campanhas ainda não funciona no Jelou."
  },
  {
   "d": "2026-11-19",
   "link": "",
   "h": "08:50",
   "src": "slack",
   "t": "Previsão de campanhas de Marketing para dezembro pedida",
   "det": "A pedido do Márcio, foi solicitada ao Marketing uma estimativa de quantas campanhas serão enviadas em dezembro.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": true,
   "info": "Serve para prever o custo de mensagens do Jelou em dezembro e definir os limites de envio."
  },
  {
   "d": "2026-11-19",
   "link": "",
   "h": "08:55",
   "src": "slack",
   "t": "Modelos mais enviados em outubro entregues ao Márcio",
   "det": "Documento com os modelos de mensagem mais usados em outubro por Comunidade e Operações Ship From Store.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "info": "Mostra quais mensagens mais pesam no custo do Jelou, base para decidir onde cortar ou reformular."
  },
  {
   "d": "2026-11-19",
   "link": "https://mail.google.com/mail/u/0/#all/1a1e55cab5a75ea0",
   "h": "09:12",
   "src": "email",
   "t": "Contraproposta de US$ 400 para o CSAT",
   "det": "A Shippify pediu à Jelou para fazer o desenvolvimento do CSAT por US$ 400 em vez dos US$ 960 orçados.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "info": "Negociação para reduzir em mais da metade o custo da pesquisa de satisfação no Jelou."
  },
  {
   "d": "2026-11-19",
   "link": "",
   "h": "09:33",
   "src": "slack",
   "t": "Menu de O Boticário e Autoglass criado na fila de SFS",
   "det": "Opções incluídas no WhatsApp e equipe \"Pilotos\" criada; falta Operações informar o horário de atendimento.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "info": "O menu já existe, mas só funciona por completo depois que o horário de atendimento for configurado."
  },
  {
   "d": "2026-11-19",
   "link": "",
   "h": "10:20",
   "src": "slack",
   "t": "Inventário de chips: última chamada aos números sem dono",
   "det": "Disparada mensagem avisando que os números sem resposta serão desativados; números restantes enviados ao EDSP para identificar se são deles.",
   "tag": "Pendência",
   "fr": "seg",
   "marcio": false,
   "info": "Último passo antes de cancelar as linhas corporativas que ninguém usa, reduzindo custo e risco."
  },
  {
   "d": "2026-11-19",
   "link": "",
   "h": "10:40",
   "src": "slack",
   "t": "Correção da fila única de SFS no aplicativo",
   "det": "A unificação da fila \"Quero Rotas\" não tinha funcionado para os atendimentos vindos do aplicativo; corrigido às 10h30. Atendimentos anteriores ficaram na fila antiga e precisam ser atribuídos manualmente.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "info": "Ajuste para que nenhum motorista fique sem resposta depois da troca de filas em SFS."
  },
  {
   "d": "2026-11-19",
   "link": "",
   "h": "10:47",
   "src": "slack",
   "t": "Painel único de faturamento enviado à Yara",
   "det": "Primeira versão do BI consolidado (SFS, EDSP e Consolidado) enviada para validação; a Yara já pediu filtro que aceite várias opções ao mesmo tempo.",
   "tag": "Entrega",
   "fr": "dash",
   "marcio": false,
   "info": "O Financeiro passa a ter uma tela única com o faturamento de todas as operações; falta só a validação dos números."
  },
  {
   "d": "2026-11-19",
   "link": "",
   "h": "11:00",
   "src": "slack",
   "t": "Diferença da fatura de outubro foi para o faturamento da Jelou",
   "det": "A gerente de conta da Jelou levou ao time de faturamento a diferença entre o relatório (242.716 mensagens de serviço) e a fatura (199.356).",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "info": "A conferência da conta de outubro segue aberta até o faturamento da Jelou explicar a diferença."
  },
  {
   "d": "2026-11-19",
   "link": "",
   "h": "11:13",
   "src": "slack",
   "t": "A partir de hoje só os responsáveis criam modelos no Jelou",
   "det": "Comunicado aos times: só as pessoas definidas criam modelos; Operações SFS deixa de criar e enviar campanhas (aguardando o suporte tirar o acesso). A trava no sistema ainda não está ativa.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "info": "Organiza quem cria mensagens no WhatsApp para evitar modelos repetidos e envios fora do combinado."
  },
  {
   "d": "2026-11-19",
   "link": "https://mail.google.com/mail/u/0/#all/1a1e55cab5a75ea0",
   "h": "12:53",
   "src": "email",
   "t": "Jelou aceita US$ 400 para o CSAT",
   "det": "A Jelou confirmou a condição especial de US$ 400 (valor único) para o escopo combinado; a resposta foi que o OK final vem depois de confirmar com o Márcio.",
   "tag": "Aprovação",
   "fr": "jelou",
   "marcio": true,
   "info": "Economia de US$ 560 no CSAT; falta o Márcio aprovar para a Jelou começar."
  },
  {
   "d": "2026-11-19",
   "link": "",
   "h": "12:58",
   "src": "slack",
   "t": "Jelou pergunta sobre faturas vencidas",
   "det": "A gerente de conta perguntou se há algum problema com o pagamento de faturas vencidas; o Vinicius vai verificar internamente.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "info": "Pode haver fatura do Jelou em atraso; vale checar com o Financeiro para evitar bloqueio do serviço."
  },
  {
   "d": "2026-11-19",
   "link": "",
   "h": "13:33",
   "src": "slack",
   "t": "Comercial cobra prazo do aviso \"saiu para entrega\"",
   "det": "O Comercial perguntou quanto tempo leva a configuração do aviso para o novo cliente; a ativação depende de o Financeiro definir como cobrar esses envios.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "info": "O aviso ao cliente final está pronto para seguir, mas travado até definir a cobrança das mensagens."
  },
  {
   "d": "2026-11-19",
   "link": "https://mail.google.com/mail/u/0/#all/1a1b1507bad29342",
   "h": "14:06",
   "src": "email",
   "t": "Jelou propõe datas para a reunião sobre ligações via WhatsApp",
   "det": "Opções: segunda 23/11 às 11h30 ou 15h, ou terça 24/11 às 15h.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "info": "Falta escolher a data; a reunião define escopo e custo antes de decidir o piloto de ligações."
  },
  {
   "d": "2026-11-19",
   "link": "https://mail.google.com/mail/u/0/#all/1a1e56340b87055d",
   "h": "14:31",
   "src": "email",
   "t": "Jelou: usuária de teste estava com os dois perfis ao mesmo tempo",
   "det": "Segundo a Jelou, a usuária tinha \"Criador de modelos\" e \"Criador de campanhas\" juntos, por isso via os dois módulos.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "info": "Próximo passo é testar de novo com só um perfil para confirmar se a separação funciona."
  },
  {
   "d": "2026-11-19",
   "link": "",
   "h": "16:27",
   "src": "slack",
   "t": "Inventário de chips concluído e enviado ao Financeiro",
   "det": "Todos os números sem dono foram contatados; a planilha final indica quais linhas podem ser canceladas, quais devem ser mantidas e quais estão em CPF (sem reembolso, mas sem cancelamento). Próximo passo fica com Financeiro: revisar a fatura da operadora e definir um plano para os números do EDSP.",
   "tag": "Entrega",
   "fr": "seg",
   "marcio": false,
   "info": "Com a lista fechada, o Financeiro já pode cancelar as linhas corporativas que ninguém usa e reduzir o custo mensal com a operadora."
  },
  {
   "d": "2026-11-19",
   "link": "",
   "h": "17:28",
   "src": "slack",
   "t": "Novo teste dos perfis de campanha no Jelou fica para segunda",
   "det": "O teste com um usuário sem perfil de administrador exigiria desativar temporariamente o usuário de uma atendente que trabalha na sexta; como o Vinicius não trabalha nesse dia, o teste foi remarcado para segunda.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "info": "A correção das permissões de modelos x campanhas no Jelou segue sem validação até segunda-feira."
  },
  {
   "d": "2026-11-20",
   "h": "11:04",
   "src": "email",
   "t": "Chamado de unificação das filas do Jelou aguarda confirmação de encerramento",
   "det": "Tecnologia marcou como resolvido o chamado que unificou as filas de SFS e ajustou acessos no Jelou; falta o Vinicius confirmar o fechamento.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a1f9457957bbc56",
   "info": "O ajuste já foi entregue; só falta dar o ok formal para o chamado sair da fila de Tecnologia."
  },
  {
   "d": "2026-11-20",
   "h": "11:49",
   "src": "email",
   "t": "Jelou fecha o chamado dos perfis de campanha em 12h sem retorno",
   "det": "A Jelou lembrou que aguarda os novos testes (um perfil por vez, com evidências em vídeo) e avisou que encerra o chamado se não houver resposta.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1e56340b87055d",
   "info": "Se o chamado for fechado, o pedido de separar quem cria modelos de quem dispara campanhas volta à estaca zero; vale responder antes do prazo."
  },
  {
   "d": "2026-11-20",
   "h": "15:55",
   "src": "slack",
   "t": "Atendimento sugere fechar várias conversas de uma vez no Jelou",
   "det": "A equipe de atendimento pediu a opção de selecionar mais de uma conversa e encerrá-las juntas no monitor do Jelou.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Hoje cada conversa é fechada uma a uma; encerrar em lote pouparia tempo dos atendentes nos dias de muito volume."
  },
  {
   "d": "2026-11-23",
   "h": "12:14",
   "src": "email",
   "t": "Caso dos perfis de modelos x campanhas reaberto na Jelou",
   "det": "O chamado antigo foi fechado por falta de resposta; o caso foi reenviado com um usuário de teste e prints mostrando que o perfil só de campanhas ainda cria modelos. A Jelou abriu um novo chamado.",
   "tag": "Bloqueio",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a1e56340b87055d",
   "info": "A separação entre quem cria modelos e quem dispara campanhas continua sem funcionar; o pedido não voltou à estaca zero."
  },
  {
   "d": "2026-11-23",
   "h": "13:54",
   "src": "slack",
   "t": "Análise de campanhas de 16 a 22/11 enviada",
   "det": "Relatório semanal de envios de campanhas do Jelou compartilhado com o Márcio e os líderes, com custo estimado como se todas as mensagens fossem de Marketing.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": null,
   "info": "Mostra quanto cada time disparou na semana e quanto isso pode custar no pior cenário."
  },
  {
   "d": "2026-11-23",
   "h": "14:02",
   "src": "slack",
   "t": "Reunião sobre ligações de WhatsApp marcada com a Jelou",
   "det": "Escolhida a data de quarta, 25/11, às 15h, entre as opções enviadas pela Jelou.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Destrava a análise da proposta de ligações entre atendente e motorista."
  },
  {
   "d": "2026-11-23",
   "h": "14:07",
   "src": "slack",
   "t": "Jelou admite erro no relatório de consumo de outubro",
   "det": "O faturamento da Jelou confirmou que o suporte enviou o relatório errado e indicou onde baixar os consumos na plataforma; foi pedido vídeo ou prints porque o caminho não ficou claro.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "A diferença na fatura de outubro pode vir desse relatório errado; com os dados corretos dá para conferir a cobrança."
  },
  {
   "d": "2026-11-23",
   "h": "14:28",
   "src": "slack",
   "t": "Acumulado de novembro com custo estimado por time enviado ao Márcio",
   "det": "Consolidado do mês de campanhas do Jelou, com o custo estimado de cada time, a pedido do Márcio.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": null,
   "info": "Permite ao Márcio ver quais times mais pesam no custo do Jelou em novembro."
  },
  {
   "d": "2026-11-23",
   "h": "14:34",
   "src": "email",
   "t": "Jelou recusa parcelar fatura vencida e pede pagamento até 30/11",
   "det": "O Financeiro propôs pagar a fatura em aberto em duas parcelas (11 e 24/12); a Jelou não aceitou e pediu o valor total até 30/11, para não somar com a próxima fatura. Vinicius e Márcio vão tratar com a Jelou.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1637ba8599f321",
   "info": "Se a fatura não for paga até o fim do mês, ela se soma à de dezembro e o valor em aberto com a Jelou cresce."
  },
  {
   "d": "2026-11-23",
   "h": "14:38",
   "src": "slack",
   "t": "Atendimento recebe retorno sobre ligações para entregadores",
   "det": "No #tech-support foi respondido que a ideia já está em avaliação, considerando o custo alto que a Meta cobra pelas ligações.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "A operação sabe que o pedido está sendo avaliado e que a decisão depende do custo."
  },
  {
   "d": "2026-11-23",
   "h": "15:09",
   "src": "email",
   "t": "Pedido à Jelou: CSAT com pagamento em janeiro e proposta formal",
   "det": "Antes do OK final, foi pedido que o pagamento dos US$ 400 fique para janeiro de 2027 e que a Jelou envie a proposta formal com escopo, valor e condição de pagamento.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1e55cab5a75ea0",
   "info": "O desenvolvimento do CSAT só começa depois que a proposta formal chegar e for aprovada."
  },
  {
   "d": "2026-11-23",
   "h": "16:19",
   "src": "slack",
   "t": "Jelou envia o passo a passo para baixar os relatórios de consumo",
   "det": "A gerente de conta mandou o material pedido mostrando onde ficam, na plataforma, os relatórios de consumo usados na fatura.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Com os relatórios certos, dá para refazer a conferência da fatura de outubro com os números oficiais."
  },
  {
   "d": "2026-11-23",
   "h": "20:00",
   "src": "email",
   "t": "Jelou corrige o perfil \"Criador de campanhas\" e pede validação em 12h",
   "det": "A Jelou ajustou as permissões para que quem só tem o perfil de campanhas não consiga criar modelos. Pediu para testar (saindo da conta e limpando o cache) e responder em até 12 horas, senão fecha o chamado.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1e56340b87055d",
   "info": "Se o teste der certo, só quem tiver permissão poderá criar modelos, o que ajuda a controlar o que é disparado no WhatsApp."
  },
  {
   "d": "2026-11-24",
   "h": "08:55",
   "src": "slack",
   "t": "Acesso para criar modelos retirado de quem não deve criar",
   "det": "Com a correção da Jelou, foi retirada a permissão de criar modelos de quem só deve enviar campanhas; o primeiro time avisado confirmou que todos estão cientes.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Só as pessoas autorizadas passam a criar modelos de mensagem no WhatsApp, o que ajuda a controlar o que é disparado."
  },
  {
   "d": "2026-11-24",
   "h": "09:24",
   "src": "email",
   "t": "Separação de permissões validada e confirmada à Jelou",
   "det": "Teste aprovado: o perfil \"Criador de campanhas\" envia campanhas e não cria modelos. Retorno enviado à Jelou e PROD-294 encerrado; o limite diário de envios segue à parte.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1e56340b87055d",
   "info": "O controle de quem cria modelos no Jelou agora funciona pela própria plataforma, não só por combinado entre os times."
  },
  {
   "d": "2026-11-24",
   "h": "09:37",
   "src": "slack",
   "t": "Fatura de outubro da Jelou conferida: está correta",
   "det": "Com os relatórios certos baixados da plataforma, os números bateram com a fatura. A diferença vinha do relatório errado enviado pelo suporte. PROD-291 encerrado.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": null,
   "info": "A cobrança de outubro está certa, e agora há um caminho conhecido para conferir as próximas faturas."
  },
  {
   "d": "2026-11-24",
   "h": "09:53",
   "src": "email",
   "t": "Pedido à Jelou: como usar o agrupamento de mensagens de serviço",
   "det": "A Jelou anunciou que agrupa mensagens de serviço, mas o recurso não foi encontrado no monitoramento nem no painel de atendimento. Pedido um vídeo com o passo a passo (chamado 23034, PROD-296).",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a20d9c1a234b011",
   "info": "É uma chance de reduzir o custo de mensagens de serviço sem mudar o atendimento."
  },
  {
   "d": "2026-11-24",
   "h": "10:53",
   "src": "email",
   "t": "Jelou envia a proposta formal do CSAT e aceita pagamento em janeiro",
   "det": "Proposta técnica e comercial do CSAT (US$ 400, valor único) enviada; a implantação pode ser paga nos primeiros 10 dias de janeiro. A Jelou aguarda a confirmação para começar.",
   "tag": "Aprovação",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1e55cab5a75ea0",
   "info": "Falta só o OK da Shippify para a Jelou começar a montar a pesquisa de satisfação nos 6 times."
  },
  {
   "d": "2026-11-24",
   "h": "11:21",
   "src": "email",
   "t": "Pedido à Jelou: perfil que cria campanhas e vê o relatório, sem criar modelos",
   "det": "Quem perdeu a permissão de criar modelos também deixou de ver o relatório de campanhas. Pedido um perfil novo ou uma alternativa (PROD-297).",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a20deadb06bcef0",
   "info": "Garante que os times acompanhem as próprias campanhas sem voltar a criar modelos."
  },
  {
   "d": "2026-11-24",
   "h": "11:52",
   "src": "slack",
   "t": "Rodadas de roadmap 2027 marcadas a pedido do Márcio",
   "det": "Duas rodadas em 25/11 para tirar dúvidas do roadmap; a versão oficial com prazos macro de cada projeto sai em 26/11.",
   "tag": "Info",
   "fr": "ops",
   "marcio": true,
   "link": null,
   "info": "Os prazos das frentes de BI e Jelou vão entrar no roadmap oficial que o Márcio recebe na quinta."
  },
  {
   "d": "2026-11-24",
   "h": "11:55",
   "src": "email",
   "t": "Agrupamento de mensagens de serviço ativado no Jelou",
   "det": "A Jelou explicou o recurso e onde ativá-lo; o teste funcionou e o PROD-296 foi encerrado no mesmo dia.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a20d9c1a234b011",
   "info": "Mensagens seguidas do atendente viram uma só, o que reduz o número de mensagens de serviço cobradas."
  },
  {
   "d": "2026-11-24",
   "h": "13:04",
   "src": "slack",
   "t": "Conversa com o Gustavo adiada para 25/11 às 14h",
   "det": "O Gustavo pediu para adiar a conversa de hoje para amanhã, para apresentar o Midpoint já com acesso liberado.",
   "tag": "Info",
   "fr": "seg",
   "marcio": false,
   "link": null,
   "info": "O alinhamento sobre o Midpoint acontece amanhã, já com o acesso pronto para uso."
  },
  {
   "d": "2026-11-24",
   "h": "13:20",
   "src": "slack",
   "t": "Jelou pergunta o prazo para decidir as ligações entre atendente e motorista",
   "det": "A gerente de conta da Jelou quer saber quando a Shippify prevê implantar ou fechar comercialmente as ligações via WhatsApp.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "A Jelou espera uma data de decisão; o tema será tratado na reunião de 25/11 às 15h."
  },
  {
   "d": "2026-11-24",
   "h": "14:35",
   "src": "email",
   "t": "Novo perfil de campanhas do Jelou testado e aprovado",
   "det": "A Jelou criou um perfil que cria campanhas e vê o relatório, sem criar modelos; o teste deu certo e o PROD-297 foi encerrado.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a20deadb06bcef0",
   "info": "Os times voltam a ver o resultado das próprias campanhas sem ganhar a permissão de criar modelos."
  },
  {
   "d": "2026-11-24",
   "h": "15:33",
   "src": "slack",
   "t": "Resposta à Jelou: ainda não há prazo para decidir as ligações",
   "det": "Foi explicado à gerente de conta da Jelou que a decisão depende de entender como as ligações funcionam e quanto vão custar; combinado avaliar se cabe no orçamento e como controlar o gasto.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "As ligações via WhatsApp só avançam depois de a Shippify ver custo e controle de gasto; o tema segue na reunião de 25/11 às 15h."
  },
  {
   "d": "2026-11-24",
   "h": "15:56",
   "src": "slack",
   "t": "Retirada dos chips corporativos remarcada para 25/11",
   "det": "A operação não conseguiu buscar os chips no dia 24 por causa de uma demanda da Amazon; a retirada ficou para a manhã de 25/11 com o Vinicius. O time também pediu um chip extra para o atendimento.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Os números de WhatsApp corporativos chegam à operação um dia depois do previsto, e pode ser preciso separar mais um chip."
  },
  {
   "d": "2026-11-24",
   "h": "17:35",
   "src": "email",
   "t": "Coluna Source (TEC-2695) em avaliação para a sprint atual",
   "det": "O suporte técnico está confirmando se o ajuste no relatório entra na sprint atual; aguardando retorno do time de tecnologia.",
   "tag": "Bloqueio",
   "fr": "dash",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a1c68d147e32e11",
   "info": "O dashboard que depende dessa coluna (BI-63) continua parado até a tecnologia encaixar o ajuste na sprint."
  },
  {
   "d": "2026-11-24",
   "h": "17:41",
   "src": "email",
   "t": "Jelou cobra resposta sobre a fatura de outubro",
   "det": "A Jelou não aceitou parcelar a fatura de outubro e propôs o pagamento integral até 30/11; o setor de cobrança deles voltou a pedir retorno.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1637ba8599f321",
   "info": "Sem resposta, a fatura de outubro pode se somar à de novembro; é preciso decidir até 30/11 como pagar."
  },
  {
   "d": "2026-11-24",
   "h": "17:52",
   "src": "slack",
   "t": "Decisão sobre o pagamento da fatura de outubro da Jelou pedida ao Márcio",
   "det": "Vinicius pediu ao Márcio para tratarem no dia 25/11 a resposta à Jelou, que recusou o parcelamento.",
   "tag": "Aprovação",
   "fr": "jelou",
   "marcio": true,
   "link": null,
   "info": "A resposta à Jelou depende de uma decisão do Márcio sobre pagar a fatura de uma vez até 30/11."
  },
  {
   "d": "2026-11-24",
   "h": "19:04",
   "src": "slack",
   "t": "Custos extras da Jelou por uso de automações levantados",
   "det": "Acima do limite do plano, cada execução de fluxo automático custa US$ 0,019; as funções internas têm 1 milhão de execuções por mês incluídas e US$ 2,50 por milhão excedente.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Ajuda a prever se o uso de automações no Jelou pode aumentar a fatura além das mensagens."
  },
  {
   "d": "2026-11-24",
   "h": "19:51",
   "src": "email",
   "t": "Jelou não permite apagar o histórico de conversas",
   "det": "A Jelou informou que não há como apagar mensagens de forma definitiva; o histórico fica guardado até 1 ano. É possível avaliar, com a gerente de conta, deixar de gravar as respostas dos usuários.",
   "tag": "Info",
   "fr": "seg",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a20f7a0b84964e0",
   "info": "Para limitar dados guardados no Jelou, o caminho é configurar a plataforma para não gravar as respostas, não apagar depois."
  },
  {
   "d": "2026-11-25",
   "h": "08:46",
   "src": "slack",
   "t": "Coluna Source fica fora da sprint atual",
   "det": "O time técnico confirmou que a inclusão da coluna Source no relatório não entra nesta sprint; foi pedido um alinhamento para detalhar a necessidade.",
   "tag": "Bloqueio",
   "fr": "dash",
   "marcio": false,
   "link": null,
   "info": "Sem essa coluna, o OTD da PetLove continua sem poder excluir entregas clonadas, e o dashboard do KAM fica parado."
  },
  {
   "d": "2026-11-25",
   "h": "09:13",
   "src": "slack",
   "t": "Fatura de outubro da Jelou fica com o Financeiro",
   "det": "O Márcio orientou que o Financeiro combine diretamente com a Jelou o pagamento da fatura de outubro e escale se precisar de apoio.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": true,
   "link": null,
   "info": "O Vinicius deixa de conduzir a cobrança da fatura; entra só se o Financeiro pedir ajuda."
  },
  {
   "d": "2026-11-25",
   "h": "09:15",
   "src": "slack",
   "t": "Márcio pede validar custo da Jelou por API e por fluxo",
   "det": "Para o épico de Middle Mile, o Márcio pediu confirmar se hoje a Shippify paga algo por chamada de API ou por execução de fluxo automático na Jelou.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": true,
   "link": null,
   "info": "A resposta mostra se usar o Jelou em novas automações do Middle Mile aumenta a conta."
  },
  {
   "d": "2026-11-25",
   "h": "09:28",
   "src": "slack",
   "t": "Pedido dos termos assinados dos chips corporativos",
   "det": "Solicitados ao time administrativo os termos de responsabilidade dos chips corporativos assinados nesta semana.",
   "tag": "Pedido",
   "fr": "seg",
   "marcio": false,
   "link": null,
   "info": "Os termos assinados comprovam quem ficou com cada chip da empresa e ajudam no controle de acessos."
  },
  {
   "d": "2026-11-25",
   "h": "10:32",
   "src": "slack",
   "t": "Reunião sobre ligações com a Jelou remarcada para 27/11",
   "det": "A Jelou pediu para antecipar a sessão de hoje; como o dia estava tomado pelo planejamento de 2027, ficou para sexta, 27/11, às 11h.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "A decisão sobre ligações entre atendente e motorista atrasa dois dias."
  },
  {
   "d": "2026-11-25",
   "h": "11:07",
   "src": "slack",
   "t": "Jelou confirma: hoje não há cobrança por API nem por fluxo",
   "det": "A fatura atual cobra só o plano de atendimento (23 licenças), sessões de canais fora do WhatsApp, conversas iniciadas pelo motorista e os custos da Meta. Na nova proposta, 15.000 execuções de fluxo por mês estão incluídas e o excedente é cobrado. Resposta repassada ao time de Middle Mile.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": null,
   "info": "No modelo atual, automações não aumentam a fatura; se a nova proposta for aceita, passam a contar acima de 15 mil execuções por mês."
  },
  {
   "d": "2026-11-25",
   "h": "13:29",
   "src": "slack",
   "t": "Jelou pergunta quando a proposta de contrato será aceita",
   "det": "Hoje a Shippify usa a Jelou sem contrato formal. A previsão informada foi janeiro/2027, ainda a confirmar com o Márcio.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Formalizar o contrato depende de uma decisão do Márcio; sem ela, a relação segue sem contrato assinado."
  },
  {
   "d": "2026-11-25",
   "h": "14:44",
   "src": "slack",
   "t": "Operações pede acesso a documento e números das estações",
   "det": "Acesso liberado ao documento solicitado pelo time de Operações, que também perguntou quais números da empresa estão com colaboradores das estações; tema da reunião de 01/12.",
   "tag": "Pedido",
   "fr": "seg",
   "marcio": false,
   "link": null,
   "info": "Prepara a definição de quais números corporativos serão usados para contatar os galpões."
  },
  {
   "d": "2026-11-25",
   "h": "15:52",
   "src": "slack",
   "t": "Comunidade pede registrar o resultado da captação de entregadores",
   "det": "Pedido de 17 novas marcações no Jelou para registrar por que o entregador abordado não seguiu (modalidade, falta de CNPJ/MEI, desistência). Sugerido usar campos do CRM; o time respondeu que precisa do dado em relatório e propôs usar Etiquetas.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Sem esse registro, o time não consegue mostrar por relatório o resultado das ações de captação."
  },
  {
   "d": "2026-11-25",
   "h": "16:28",
   "src": "slack",
   "t": "Etiquetas do Jelou viáveis para medir a captação; time precisa confirmar",
   "det": "Confirmado que a coluna Etiquetas sai no relatório de conversas. Ponto de atenção: a etiqueta fica no contato do motorista e aparece nos próximos atendimentos dele, de qualquer operação.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "A configuração só começa depois que o time aceitar que a etiqueta acompanha o motorista nos próximos atendimentos."
  },
  {
   "d": "2026-11-25",
   "h": "17:01",
   "src": "email",
   "t": "Material do Roadmap 2027 compartilhado com o time",
   "det": "Enviada a apresentação com as possíveis iniciativas e prioridades de produto para 2027, base para as rodadas de estimativa de 26 e 27/11.",
   "tag": "Info",
   "fr": "ops",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a2144d0210449fd",
   "info": "É o documento de referência para estimar o esforço das iniciativas de 2027 nesta semana."
  },
  {
   "d": "2026-11-25",
   "h": "17:04",
   "src": "email",
   "t": "Novo usuário liberado no Jelou após falha no convite",
   "det": "O convite de acesso de uma nova atendente expirou antes de ser aceito; foi aberto chamado com a Jelou, que liberou o acesso no mesmo dia.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a2143e6ebcf2fa5",
   "info": "A nova pessoa já consegue entrar no Jelou e atender, sem esperar outro convite."
  },
  {
   "d": "2026-11-26",
   "src": "slack",
   "h": "10:19",
   "t": "Acesso ao Metabase encerrado; retorno previsto até segunda",
   "det": "O período de teste do Metabase acabou e o acesso foi cortado. O time SRG está buscando mais tempo de teste para deixá-lo funcionando de novo até 30/11 e decidir a melhor forma de apresentar os dados.",
   "tag": "Bloqueio",
   "fr": "dash",
   "marcio": false,
   "info": "Até lá, as consultas e painéis que dependem do Metabase ficam parados.",
   "link": null
  },
  {
   "d": "2026-11-26",
   "src": "slack",
   "h": "10:42",
   "t": "Sem acesso à Dash: senha expirada e código de recuperação não chega",
   "det": "Aberto pedido no #tech-support (TEC-2753). À tarde foi possível entrar no sistema, mas ainda não trocar a senha.",
   "tag": "Bloqueio",
   "fr": "seg",
   "marcio": false,
   "info": "Enquanto a senha não for trocada, o acesso à Dash pode cair de novo e atrasar relatórios que saem de lá.",
   "link": null
  },
  {
   "d": "2026-11-26",
   "src": "slack",
   "h": "11:08",
   "t": "Liderança de Operações perdeu permissões de administrador no Monday",
   "det": "Sem a permissão, não consegue configurar o próprio quadro nem impedir que o time mude datas de entrega das tarefas. Encaminhado ao responsável pela ferramenta; o Monday informou que foi um erro e corrige hoje.",
   "tag": "Pedido",
   "fr": "seg",
   "marcio": false,
   "info": "Sem essa permissão, atrasos nas tarefas do time podem passar despercebidos porque as datas são alteradas.",
   "link": null
  },
  {
   "d": "2026-11-26",
   "src": "slack",
   "h": "11:18",
   "t": "BI consolidado: confirmar se os ajustes são só nos filtros",
   "det": "Pergunta à área de faturamento se o retorno sobre o painel consolidado se limita à mudança de filtros ou se há outros ajustes.",
   "tag": "Pendência",
   "fr": "dash",
   "marcio": false,
   "info": "Define o tamanho do retrabalho no painel de faturamento antes de começar os ajustes.",
   "link": null
  },
  {
   "d": "2026-11-26",
   "src": "slack",
   "h": "11:22",
   "t": "Captação no Jelou: nomes das etiquetas passam de 25 caracteres",
   "det": "O time de Comunidade aprovou o uso de Etiquetas. Antes de definir prazo, foi pedido que os nomes da planilha sejam encurtados para caber no limite de 25 caracteres.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "info": "A configuração só pode começar quando os nomes couberem no limite do Jelou.",
   "link": null
  },
  {
   "d": "2026-11-26",
   "src": "slack",
   "h": "12:09",
   "t": "Financeiro pede ajustes no Painel de Faturamento",
   "det": "Ao filtrar o ano inteiro, os clientes com faturas vencidas não aparecem. Sugestões: tirar o Prazo Médio de Recebimento, incluir uma parte de extravios, mostrar o valor da nota fiscal e comparar o faturado com o valor recebido, com gráfico no estilo do já usado para a Amazon. Vinicius vai ajustar e avisar.",
   "tag": "Pedido",
   "fr": "dash",
   "marcio": false,
   "info": "Deixa o painel mais útil para o Financeiro acompanhar o que foi cobrado contra o que de fato entrou no caixa.",
   "link": null
  },
  {
   "d": "2026-11-26",
   "src": "slack",
   "h": "12:17",
   "t": "Respostas a campanhas de marketing contam como mensagem de serviço",
   "det": "Confirmado ao Comercial: a primeira mensagem da campanha é cobrada como marketing ou utilidade; a resposta padrão enviada depois que o cliente retorna conta como serviço.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": false,
   "info": "Ajuda a prever o custo das campanhas no WhatsApp, já que cada categoria de mensagem tem preço diferente.",
   "link": null
  },
  {
   "d": "2026-11-26",
   "src": "slack",
   "h": "13:30",
   "t": "Primeiros termos assinados dos chips corporativos recebidos",
   "det": "Operações começou a enviar os termos de responsabilidade assinados e vai mandar os demais conforme coletar.",
   "tag": "Pendência",
   "fr": "seg",
   "marcio": false,
   "info": "Os termos formalizam quem responde por cada chip; falta receber os restantes.",
   "link": null
  },
  {
   "d": "2026-11-26",
   "src": "slack",
   "h": "14:38",
   "t": "CSAT e fatura de outubro da Jelou levados ao Márcio",
   "det": "A Jelou cobrou a aprovação da proposta de desenvolvimento do CSAT e informou que a fatura de outubro não poderá ser parcelada. Márcio respondeu que já alinhou os dois pontos e marcou conversa às 17h para passar novos pedidos.",
   "tag": "Aprovação",
   "fr": "jelou",
   "marcio": true,
   "info": "A aprovação do Márcio destrava o início do CSAT; a fatura de outubro deve ser paga à vista pelo Financeiro.",
   "link": null
  },
  {
   "d": "2026-11-26",
   "src": "slack",
   "h": "14:50",
   "t": "Captação no Jelou: 17 etiquetas com entrega prevista para 27/11",
   "det": "O time de Comunidade ajustou os nomes na planilha e foi proposto concluir o cadastro das etiquetas amanhã.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "info": "A partir de 27/11 o time de Comunidade passa a medir, pelo relatório, por que os entregadores abordados seguem ou desistem.",
   "link": null
  },
  {
   "d": "2026-11-26",
   "src": "slack",
   "h": "17:11",
   "t": "Custos do Jelou: report por e-mail toda segunda e página de fatura prevista",
   "det": "Anotado no alinhamento com o Márcio: enviar toda segunda, por e-mail, os custos de serviço e de marketing do Jelou (com cópia para a liderança); o relatório de custos ganha uma última página no formato da fatura da Jelou com a fatura prevista e a quantidade de mensagens de serviço por time, com acumulado do mês.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": true,
   "info": "A liderança passa a ver toda semana quanto o Jelou deve custar no mês, antes de a fatura chegar.",
   "link": null
  },
  {
   "d": "2026-11-26",
   "src": "email",
   "h": "17:48",
   "t": "Márcio aprova o desenvolvimento do CSAT na Jelou",
   "det": "Em resposta à proposta formal da Jelou, o Márcio aprovou o desenvolvimento do CSAT (US$ 400, valor único) e o pagamento da implantação nos primeiros 10 dias de janeiro.",
   "tag": "Aprovação",
   "fr": "jelou",
   "marcio": true,
   "info": "Com a aprovação, a Jelou pode começar a montar a pesquisa de satisfação nos 6 times; o próximo passo é marcar os testes com os operadores.",
   "link": "https://mail.google.com/mail/u/0/#all/1a1e55cab5a75ea0"
  },
  {
   "d": "2026-11-27",
   "src": "slack",
   "h": "09:22",
   "t": "Etiquetas de captação entregues no número da Comunidade",
   "det": "As 17 etiquetas pedidas pelo time de Comunidade foram cadastradas e já aparecem, conversa a conversa, no relatório \"Casos\" do Jelou. Também foi mostrado ao time onde adicionar a etiqueta na conversa.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "info": "A partir de agora o time de Comunidade consegue tirar do relatório quantos entregadores abordados seguiram ou desistiram e por quê.",
   "link": null
  },
  {
   "d": "2026-11-27",
   "src": "slack",
   "h": "10:23",
   "t": "Fatura do Jelou de novembro já passa do teto de R$ 50 mil",
   "det": "Pelo controle de envios, só as mensagens somam cerca de R$ 47 mil; com plataforma, logins e sessões o mês já chega a cerca de R$ 56 mil. O Financeiro pediu para Marketing e Marketplace cancelarem os envios previstos até o fim do mês.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "info": "Novembro deve fechar acima do limite de R$ 50 mil por mês combinado para o Jelou; o foco agora é segurar os envios nos últimos dias.",
   "link": null
  },
  {
   "d": "2026-11-27",
   "src": "email",
   "h": "10:45",
   "t": "Jelou cobra confirmação de pagamento de fatura",
   "det": "O setor de cobrança da Jelou pediu resposta sobre o pagamento de uma fatura em aberto, com o Financeiro e o Márcio em cópia.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "info": "A resposta e o pagamento ficam com o Financeiro; atraso pode gerar novas cobranças da Jelou.",
   "link": "https://mail.google.com/mail/u/0/#all/1a1637ba8599f321"
  },
  {
   "d": "2026-11-27",
   "src": "slack",
   "h": "11:38",
   "t": "Proposta para dezembro: limite mensal de 75 mil envios no Jelou",
   "det": "Em vez de um limite diário por time, a proposta é um limite mensal de 75 mil envios para a empresa, dividido entre os times, para que usem mais em dias de urgência e menos nos demais. O Financeiro sugeriu manter também uma estimativa diária só como sinal de alerta.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "info": "Se aprovado, dá mais flexibilidade aos times e um teto claro de gasto no mês; ainda aguarda o OK dos envolvidos.",
   "link": null
  },
  {
   "d": "2026-11-27",
   "src": "slack",
   "h": "11:39",
   "t": "Prévia do custo do Jelou enviada ao Márcio",
   "det": "Após alinhamento com a Jelou, foi enviada a prévia do custo do mês, explicando cada cobrança: sessões de motoristas que chamam pelo WhatsApp, Instagram e Facebook; sessões pelo aplicativo; e atendentes que usam o painel de atendimento. O valor oficial vai na segunda. O Márcio aprovou a visão.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "info": "O Márcio passa a entender de onde vem cada parte da fatura do Jelou antes de ela chegar.",
   "link": null
  },
  {
   "d": "2026-11-27",
   "src": "email",
   "h": "12:13",
   "t": "Relatório de chamados de novembro pedido à Jelou",
   "det": "Pedido à Jelou o relatório dos chamados abertos em novembro, considerando só os 3 responsáveis autorizados da Shippify, e que qualquer pedido feito por outra pessoa seja avisado. A Jelou enviou o relatório e confirmou que só esses chamados foram considerados.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "info": "Ajuda a controlar quem abre chamados com a Jelou em nome da Shippify e o que está sendo pedido.",
   "link": "https://mail.google.com/mail/u/0/#all/1a21d8ebcc60a17c"
  },
  {
   "d": "2026-11-27",
   "src": "slack",
   "h": "15:49",
   "t": "Operações apoia o limite mensal de 75 mil envios no Jelou",
   "det": "A liderança de Operações concordou com a troca do limite diário por um teto mensal de 75 mil envios para dezembro, com a ressalva de que os times podem passar a disparar até o limite em vez de seguir econômicos como agora.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": true,
   "link": null,
   "info": "A proposta de teto mensal para conter o custo do Jelou ganhou o apoio de Operações; falta só fechar a divisão do limite entre os times."
  },
  {
   "d": "2026-11-30",
   "src": "email",
   "h": "09:28",
   "t": "Erro para baixar relatórios do Jelou reportado à Jelou",
   "det": "Nenhum relatório baixa pela plataforma, em todos os canais. A Jelou está corrigindo e enviou manualmente o relatório de novembro do Food enquanto isso.",
   "tag": "Bloqueio",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a22c6c183d7c44f",
   "info": "Até a correção, os relatórios de custo e atendimento precisam ser pedidos manualmente à Jelou."
  },
  {
   "d": "2026-11-30",
   "src": "email",
   "h": "09:32",
   "t": "Pedido à Jelou: perfil só para alterar horários das filas",
   "det": "A Jelou confirmou que não há perfil tão específico e que seria um desenvolvimento novo. Escopo enviado: editar horários sim, desativar ou excluir filas não.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a22c5a845a80766",
   "info": "Busca dar autonomia à operação nos horários de atendimento sem risco de desconfigurar o robô de atendimento."
  },
  {
   "d": "2026-11-30",
   "src": "slack",
   "h": "10:56",
   "t": "Marketing aceita teto mensal de 75 mil, mas quer teto semanal próprio",
   "det": "Marketing concorda com o teto mensal da empresa, mas quer também um teto semanal para Marketing e Marketplace, acompanhado pelo próprio time. Perguntou se os 75 mil são de envios ou de valor de fatura e quem define a divisão entre os times.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": null,
   "info": "Falta responder se o limite é em envios ou em reais e fechar quanto cabe a cada time."
  },
  {
   "d": "2026-11-30",
   "src": "email",
   "h": "11:07",
   "t": "Chamado de eventos de tabulação do Jelou segue parado em escalado",
   "det": "Aviso automático de que o chamado sobre os eventos de tabulação (registro do resultado dos atendimentos) continua escalado há muito tempo e precisa de andamento.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a22cc7e049a49a9",
   "info": "Chamado de suporte parado que precisa de retorno para não ficar esquecido."
  },
  {
   "d": "2026-11-30",
   "src": "slack",
   "h": "11:19",
   "t": "Proposta de fechar as cotas de envio por time ainda esta semana",
   "det": "Proposto fechar com os líderes, nesta semana, a divisão do teto mensal de 75 mil envios entre Marketing, Operação e Comunidade, com distribuição flexível e negociação entre os times dentro do mesmo teto.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": null,
   "info": "Sem a divisão fechada, algum time pode ficar sem volume de envios no meio de dezembro."
  },
  {
   "d": "2026-11-30",
   "src": "slack",
   "h": "11:27",
   "t": "Erro na tela de campanhas do Jelou resolvido",
   "det": "A tela de detalhes das campanhas ficava carregando sem mostrar nada. O problema foi identificado, a usuária entrou de novo na conta e confirmou que voltou a funcionar.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "O time voltou a consultar os resultados das campanhas normalmente."
  },
  {
   "d": "2026-11-30",
   "src": "slack",
   "h": "14:36",
   "t": "Financeiro aponta divergência no painel de faturamento",
   "det": "O Financeiro encontrou valores diferentes entre o valor faturado e o valor em aberto no painel de faturamento e pediu revisão.",
   "tag": "Pendência",
   "fr": "dash",
   "marcio": false,
   "link": null,
   "info": "Os números do painel precisam ser conferidos antes de o Financeiro confiar neles para cobrança."
  },
  {
   "d": "2026-11-30",
   "src": "slack",
   "h": "15:25",
   "t": "Envio de campanhas restrito a analistas e gestão em Operações SFS",
   "det": "A pedido de Operações SFS, seis assistentes foram bloqueados no Jelou e dois analistas seguem liberados para disparar campanhas. Aguardando a confirmação da área.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Menos pessoas disparando reduz envios falhos e repetidos, e com isso o custo do Jelou."
  },
  {
   "d": "2026-11-30",
   "src": "email",
   "h": "16:06",
   "t": "Download de relatórios do Jelou voltou a funcionar",
   "det": "A Jelou publicou a correção do erro de download e o teste confirmou que os relatórios voltaram a ser gerados e baixados pela plataforma.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a22c6c183d7c44f",
   "info": "As conferências de custo e de atendimento voltam a usar os relatórios da própria plataforma."
  },
  {
   "d": "2026-11-30",
   "src": "slack",
   "h": "16:23",
   "t": "Prévia da fatura do Jelou de novembro enviada",
   "det": "Resumo da prévia de fatura da última semana com o consolidado do mês enviado ao grupo; o arquivo atualizado segue por e-mail após o fechamento mensal.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": null,
   "info": "Dá uma ideia antecipada de quanto o Jelou vai custar em novembro antes da fatura oficial."
  },
  {
   "d": "2026-12-01",
   "src": "slack",
   "h": "09:11",
   "t": "Pedido à Jelou: onde achar os dados da fatura nos relatórios",
   "det": "Perguntado à Jelou em quais relatórios ficam as informações de operadores e sessões que aparecem na fatura.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Com isso, a conferência da fatura do Jelou passa a ser feita com os relatórios da própria plataforma."
  },
  {
   "d": "2026-12-01",
   "src": "email",
   "h": "09:46",
   "t": "Fechamento de novembro dos custos do Jelou enviado para revisão",
   "det": "Prévia da fatura de novembro: US$ 9.871,56 (cerca de R$ 58,7 mil), 33,8% abaixo de outubro. Marketing e Marketplace concentram 77% do custo de disparos; a conversão dos times operacionais ficou em 17%.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a231a071e99625c",
   "info": "O custo do Jelou caiu um terço em novembro, e o relatório mostra quais times pesam mais na conta antes da fatura oficial."
  },
  {
   "d": "2026-12-01",
   "src": "slack",
   "h": "10:48",
   "t": "Times organizaram os modelos de mensagem no Jelou",
   "det": "Os modelos mais usados de cada time foram cadastrados no Jelou e os usados só uma ou duas vezes foram excluídos, com um padrão de nome para facilitar a busca.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Menos modelos soltos facilitam achar a mensagem certa e reduzem disparos com textos repetidos."
  },
  {
   "d": "2026-12-01",
   "src": "slack",
   "h": "10:54",
   "t": "Marketplace aguarda decisão sobre manter o Jelou ou trocar de plataforma",
   "det": "O site será lançado com o fluxo básico do Jelou e atendimento humano. Antes de negociar com a Venddor, o Marketplace quer saber se a empresa mantém o Jelou ou traz outra plataforma, porque isso muda a proposta.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": true,
   "link": null,
   "info": "A decisão do Márcio sobre o Jelou destrava a negociação do Marketplace com a Venddor."
  },
  {
   "d": "2026-12-01",
   "src": "slack",
   "h": "11:10",
   "t": "Metabase voltou a funcionar",
   "det": "Segurança informou que o Metabase está no ar novamente.",
   "tag": "Info",
   "fr": "dash",
   "marcio": false,
   "link": null,
   "info": "As consultas e painéis que dependem do Metabase voltaram a ser atualizados."
  },
  {
   "d": "2026-12-01",
   "src": "email",
   "h": "14:12",
   "t": "Assistentes de SFS sem conseguir envio individual no Jelou após bloqueio de campanhas",
   "det": "Depois de retirar o envio em massa dos assistentes de Operações SFS, eles também deixaram de conseguir mandar mensagens individuais pela caixa de entrada. A Jelou respondeu que a causa é outra: os 4 modelos de mensagem do canal Operações Ship From Store não estão liberados para uso na caixa de entrada; basta um administrador ativar essa opção em cada modelo.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a23293ac9b6488c",
   "info": "Ativando os 4 modelos na caixa de entrada, o time de SFS volta a falar com os entregadores um a um sem reabrir o envio em massa."
  },
  {
   "d": "2026-12-01",
   "src": "slack",
   "h": "15:07",
   "t": "Limite diário de envios do Jelou estourado; Food fica com 250 amanhã",
   "det": "Um time de operações passou do limite diário de mensagens; o Financeiro pediu para suspender os envios do resto do dia e reduzir o limite de amanhã. Para o Food, o limite definido para 02/12 é de 250 envios, sem aumento por justificativa, já que o mês está só começando.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Segurar o volume diário desde o início do mês evita repetir em dezembro o estouro de custo do Jelou de novembro."
  },
  {
   "d": "2026-12-01",
   "h": "15:38",
   "src": "email",
   "t": "Envio individual de mensagens no Jelou voltou a funcionar para os assistentes de SFS",
   "det": "A Jelou explicou que os modelos do canal Operações SFS não estavam liberados para a caixa de entrada; após o ajuste, o usuário de teste conseguiu enviar e o chamado foi encerrado.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a23293ac9b6488c",
   "info": "Os assistentes voltam a falar com entregadores um a um, sem precisar do envio em massa, que continua bloqueado."
  },
  {
   "d": "2026-12-01",
   "h": "16:16",
   "src": "email",
   "t": "Chamado de etiquetas de atendimento (tabulação) no Jelou finalizado",
   "det": "Ticket TEC-2752 encerrado pelo suporte interno após o ajuste das etiquetas usadas para classificar os atendimentos.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a2140e42fc3f592",
   "info": "O time passa a registrar o motivo de cada atendimento de forma padronizada, o que permite medir os assuntos mais frequentes."
  },
  {
   "d": "2026-12-01",
   "h": "16:17",
   "src": "slack",
   "t": "Pergunta à Jelou: usar IA nos fluxos exige contratar o plano novo?",
   "det": "Consulta enviada ao contato comercial da Jelou; ainda sem resposta.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "A resposta define se a IA no atendimento entra no custo atual ou precisa de um plano mais caro."
  },
  {
   "d": "2026-12-01",
   "h": "17:15",
   "src": "slack",
   "t": "Contato duplicado de motorista no Jelou explicado",
   "det": "O motorista entrou por dois números oficiais (Atendimento e Operações SFS) e caiu na mesma fila, o que é esperado. Chamado registrado no board BI (BI-76).",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Não é erro da plataforma: o mesmo motorista pode abrir conversa por mais de um número da Shippify."
  },
  {
   "d": "2026-12-01",
   "h": "17:22",
   "src": "slack",
   "t": "Migração das contas de WhatsApp: Jelou pede janela de horário",
   "det": "Os modelos de mensagem não precisam ser recriados (a Jelou ressincroniza). Haverá cerca de 10 minutos fora do ar; a sugestão é fazer fora do horário de atendimento. A Jelou já tem acesso à conta da Meta e só precisa da data e do horário.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Falta a Shippify escolher quando o WhatsApp pode ficar 10 minutos parado para a troca da forma de pagamento das contas."
  },
  {
   "d": "2026-12-01",
   "h": "17:36",
   "src": "email",
   "t": "Perfil só para horários das filas: Jelou pede confirmar qual tempo será editável",
   "det": "Após cobrança às 16:54, a Jelou informou que está montando o perfil e pediu para indicar se o ajuste é nos tempos de resposta, nas mensagens automáticas de inatividade ou em outro parâmetro, com um exemplo ou vídeo.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a22c5a845a80766",
   "info": "Com essa resposta a Jelou libera o perfil que permite à operação mudar horários sem risco de apagar filas."
  },
  {
   "d": "2026-12-02",
   "h": "09:24",
   "src": "slack",
   "t": "Migração das contas de WhatsApp: sugerido fazer às 20h",
   "det": "Respondido à Jelou que a data ainda será definida e proposto o horário das 20h, fora do atendimento.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "A troca leva cerca de 10 minutos sem WhatsApp; fazer à noite evita parar o atendimento aos entregadores."
  },
  {
   "d": "2026-12-02",
   "h": "09:38",
   "src": "email",
   "t": "Perfil só para horários das filas: escopo esclarecido à Jelou",
   "det": "Explicado que não é tempo de resposta nem mensagem automática: o usuário precisa editar o horário das filas que supervisiona, sem criar equipes nem mexer em usuários. Vídeo do fluxo reenviado.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a22c5a845a80766",
   "info": "Com a dúvida da Jelou respondida, o perfil pode ser finalizado e a operação ganha autonomia sobre os horários."
  },
  {
   "d": "2026-12-02",
   "h": "09:43",
   "src": "slack",
   "t": "Cobrado à Jelou o prazo de desenvolvimento do CSAT",
   "det": "Perguntado o prazo do desenvolvimento do CSAT já aprovado; a Jelou vai pedir o cronograma ao time técnico.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Sem o cronograma da Jelou não dá para marcar os testes da pesquisa de satisfação com os 6 times."
  },
  {
   "d": "2026-12-02",
   "h": "10:05",
   "src": "slack",
   "t": "Aviso aos times: instabilidade na Meta",
   "det": "Times de atendimento avisados de que a Meta está com instabilidade e que falhas em modelos ou campanhas podem vir daí.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Evita que os times abram chamados por falhas de envio que são da Meta, e não do Jelou."
  },
  {
   "d": "2026-12-02",
   "h": "11:02",
   "src": "slack",
   "t": "Relatórios de faturamento do Jelou: acesso escalado pela Jelou",
   "det": "O perfil do Vinicius já deveria ver os relatórios de faturamento; a Jelou escalou o problema ao time técnico dela.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Com esse acesso, a conferência da fatura do Jelou passa a ser feita direto na plataforma."
  },
  {
   "d": "2026-12-02",
   "h": "11:45",
   "src": "slack",
   "t": "Ligações via Jelou: tendência é não seguir",
   "det": "Informado à Jelou que aguardamos a documentação por e-mail e que provavelmente não seguiremos com o desenvolvimento. A Jelou confirmou que o pedido de autorização da ligação pode sair como mensagem de serviço, mais barata.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Evita o custo de implantação das ligações; o ganho esperado no atendimento não compensaria."
  },
  {
   "d": "2026-12-02",
   "h": "15:17",
   "src": "slack",
   "t": "Apresentação do novo programa de dados proposta para 09/12 às 14h",
   "det": "Convite ao time de Produto para a apresentação, com o Gustavo, de uma nova área de dados que vai apoiar a criação de DCPs e demandas.",
   "tag": "Info",
   "fr": "dash",
   "marcio": false,
   "link": null,
   "info": "O time de Produto passa a ter apoio de dados para justificar e priorizar novas demandas."
  },
  {
   "d": "2026-12-02",
   "h": "16:30",
   "src": "slack",
   "t": "Liderança do atendimento já altera sozinha os horários das filas no Jelou",
   "det": "Perfil de acesso criado com a Jelou e validado; manual enviado no canal de visibilidade de dados da operação. Criar, editar, desativar ou excluir filas continua só com Tecnologia.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": null,
   "info": "O atendimento ganha autonomia para ajustar horários sem depender de Tecnologia e sem risco de desconfigurar o robô."
  },
  {
   "d": "2026-12-02",
   "h": "16:50",
   "src": "slack",
   "t": "Ligações via Jelou: documento da proposta será enviado para justificar a decisão",
   "det": "A Jelou vai mandar o documento mesmo sabendo que não resolve a necessidade; ele será usado para explicar à operação a complexidade das ligações.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Dá base formal para comunicar à operação por que as ligações pelo Jelou não vão seguir."
  },
  {
   "d": "2026-12-02",
   "h": "17:08",
   "src": "slack",
   "t": "Jelou: só clientes com plano de workflows podem desenvolver fluxos; IA será cobrada à parte",
   "det": "A Jelou informou que a Shippify não foi bloqueada pela relação comercial, mas que a regra geral exige o plano de workflows, e que o consumo de IA terá cobrança transparente. Perguntado se o uso de IA no atendimento já estaria liberado; aguardando resposta.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Usar IA nos fluxos do Jelou pode exigir mudança de plano e trazer um custo novo a avaliar."
  },
  {
   "d": "2026-12-02",
   "h": "17:27",
   "src": "email",
   "t": "Atendente bloqueada no Jelou: acesso liberado no mesmo dia",
   "det": "Chamado aberto com a Jelou e urgência pedida à gerente da conta; a usuária foi desbloqueada às 18h19 e a Jelou escalou a causa do erro para análise.",
   "tag": "Bloqueio",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a2386fe20a7c027",
   "info": "Uma atendente ficou sem acesso à plataforma por algumas horas; o acesso voltou e a causa está sendo investigada."
  },
  {
   "d": "2026-12-02",
   "h": "17:48",
   "src": "slack",
   "t": "Cobrada a previsão de chegada dos aparelhos",
   "det": "Pergunta enviada a Compras sobre a data de chegada dos celulares pedidos para os times.",
   "tag": "Pendência",
   "fr": "ops",
   "marcio": false,
   "link": null,
   "info": "Sem os aparelhos, a entrega dos chips corporativos aos times continua parada (PROD-238)."
  },
  {
   "d": "2026-12-02",
   "h": "19:14",
   "src": "slack",
   "t": "Jelou liberou os relatórios com dados de faturamento",
   "det": "A gerente da conta confirmou que os relatórios já estão disponíveis.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Permite conferir na plataforma os dados usados na fatura mensal do Jelou."
  },
  {
   "d": "2026-12-03",
   "h": "10:49",
   "src": "slack",
   "t": "Jelou pergunta quando sai a aprovação do plano de workflows",
   "det": "A Jelou quer saber quando a Shippify aprova o plano de workflows para liberar o uso dos agentes de IA.",
   "tag": "Aprovação",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Decisão de custo pendente: sem aprovar o plano, não dá para criar fluxos novos com IA no Jelou."
  },
  {
   "d": "2026-12-03",
   "h": "11:33",
   "src": "slack",
   "t": "Automação Webcontinental travada por configuração da dash",
   "det": "Comercial e Operações avisados de que algumas configurações da dash estão desligadas e sem permissão para alterar; será marcado um horário para ativá-las.",
   "tag": "Bloqueio",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "O teste do link de rastreio automático pelo WhatsApp só avança depois dessa ativação (PROD-298)."
  },
  {
   "d": "2026-12-03",
   "h": "13:51",
   "src": "slack",
   "t": "Acesso à dash recuperado após problema de senha",
   "det": "O login na dash voltou a falhar na senha; com apoio de Tecnologia o acesso foi restabelecido.",
   "tag": "Bloqueio",
   "fr": "seg",
   "marcio": false,
   "link": null,
   "info": "Sem acesso à dash, os testes e consultas que dependem dela ficam parados."
  },
  {
   "d": "2026-12-03",
   "h": "14:04",
   "src": "slack",
   "t": "Planilha compartilhada excluída numa limpeza de Drive",
   "det": "Uma planilha usada pelos times sumiu após a limpeza do Drive de quem era dono; pedido para restaurar e transferir a propriedade.",
   "tag": "Pendência",
   "fr": "dash",
   "marcio": false,
   "link": null,
   "info": "Arquivos de trabalho ficam presos à conta de quem criou; transferir a propriedade evita perder dados."
  },
  {
   "d": "2026-12-03",
   "h": "14:43",
   "src": "email",
   "t": "Jelou entregou o CSAT no Comunidade e pediu data para testes",
   "det": "Resposta enviada pedindo o roteiro de testes e o acesso para uma rodada interna antes da sessão conjunta.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a23d00ea65df474",
   "info": "A pesquisa de satisfação está pronta no primeiro time; falta validar antes de levar aos outros cinco (PROD-261)."
  },
  {
   "d": "2026-12-03",
   "h": "15:09",
   "src": "email",
   "t": "Chamado na Jelou: chat transferido para atendente indisponível",
   "det": "Aberto o ticket 23239 no suporte da Jelou com prints do caso.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a23d15c7871fdfd",
   "info": "A Jelou precisa explicar por que o status de indisponível não bloqueou a transferência (BI-77)."
  },
  {
   "d": "2026-12-03",
   "h": "15:14",
   "src": "slack",
   "t": "Levantamento de volume da Black Friday entregue",
   "det": "Ainda não existe número oficial de entregas de 27 a 30/11; foram reunidos os dados públicos de pedidos e faturamento do e-commerce e as projeções das transportadoras.",
   "tag": "Entrega",
   "fr": "dash",
   "marcio": false,
   "link": null,
   "info": "Pedido não é igual a entrega; os balanços de entregas do setor devem sair na primeira quinzena de dezembro."
  },
  {
   "d": "2026-12-03",
   "h": "16:37",
   "src": "email",
   "t": "Jelou volta a cobrar a fatura de outubro em aberto",
   "det": "O setor de cobrança da Jelou pediu novamente retorno sobre o pagamento da fatura de outubro, que segue pendente após o prazo de 30/11. Financeiro e Márcio em cópia.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1637ba8599f321",
   "info": "A fatura passou do prazo combinado; se não for paga, ela se soma à cobrança de dezembro e aumenta o valor em aberto com a Jelou."
  },
  {
   "d": "2026-12-03",
   "h": "16:55",
   "src": "slack",
   "t": "Meta reclassifica modelo de mensagem de serviço como marketing",
   "det": "Modelos de mensagem criados como 'serviço' (utility) foram reclassificados pela Meta como marketing, mesmo após várias tentativas e ajustes no texto.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": null,
   "info": "Mensagem classificada como marketing custa mais caro por envio, então o modelo precisa ser reescrito para ser aceito como serviço."
  },
  {
   "d": "2026-12-03",
   "h": "17:18",
   "src": "slack",
   "t": "Atualização programada do Jelou na sexta (04/12) às 21h",
   "det": "Horário combinado com a Jelou depois de validar com a operação. Durante cerca de 15 minutos não será possível acessar a plataforma nem enviar ou receber mensagens; os times de operação foram avisados.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": true,
   "link": null,
   "info": "A parada foi marcada fora do horário de pico para não interromper atendimentos aos entregadores."
  },
  {
   "d": "2026-12-03",
   "h": "20:47",
   "src": "email",
   "t": "Jelou vai investigar chat transferido para atendente indisponível",
   "det": "O suporte da Jelou respondeu ao chamado e informou que o time de plataforma fará uma análise adicional do caso antes de dar uma resposta.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a23d15c7871fdfd",
   "info": "Ainda não há causa nem correção; até lá, atendentes marcados como indisponíveis podem continuar recebendo chats."
  },
  {
   "d": "2026-12-04",
   "h": "09:30",
   "src": "email",
   "t": "Jelou envia proposta revisada das chamadas por WhatsApp",
   "det": "A Jelou mandou a versão atualizada do documento de chamadas de voz via WhatsApp, com o fluxo da demo e os custos revisados. Reforçou que o motorista precisa tocar em \"Permitir chamadas\" antes de o agente poder ligar (regra da Meta).",
   "tag": "Aprovação",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1b1507bad29342",
   "info": "Com a proposta em mãos, falta a Shippify decidir se aprova; a ligação só acontece se o motorista autorizar antes, senão o contato segue por chat."
  },
  {
   "d": "2026-12-04",
   "h": "10:17",
   "src": "email",
   "t": "Financeiro aguarda a diretoria para programar o pagamento da Jelou",
   "det": "O Financeiro respondeu à cobrança da Jelou dizendo que espera a confirmação da diretoria para definir a data de pagamento da fatura em aberto.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a1637ba8599f321",
   "info": "O pagamento ainda não tem data; enquanto isso a fatura segue em aberto e a Jelou continua cobrando."
  },
  {
   "d": "2026-12-04",
   "h": "11:04",
   "src": "email",
   "t": "Chamado do Jelou sobre eventos de tabulação resolvido, aguardando encerramento",
   "det": "Lembrete automático: o chamado interno TEC-2752 (eventos de tabulação do Jelou) está marcado como resolvido há vários dias e precisa ser confirmado e fechado.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a2415e967eef336",
   "info": "O problema foi dado como resolvido pelo time técnico; falta só validar e encerrar o chamado."
  },
  {
   "d": "2026-12-04",
   "h": "11:51",
   "src": "email",
   "t": "Jelou explica como testar o CSAT no Comunidade",
   "det": "Não há roteiro formal: o teste segue o próprio atendimento. Basta combinar com a operação, mandar mensagem para o número do Comunidade, o atendente encerrar com \"Finalizar com avaliação\" e responder a pesquisa; os dados aparecem no Datum. Pode ser feito só com o usuário do Vinicius, e a sessão conjunta fica na data que a Shippify escolher.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a23d00ea65df474",
   "info": "O teste da pesquisa de satisfação já pode ser feito sem depender da Jelou; falta combinar com a operação e marcar a sessão conjunta (PROD-261)."
  },
  {
   "d": "2026-12-04",
   "h": "12:15",
   "src": "slack",
   "t": "Chat transferido a atendente indisponível vira chamado interno",
   "det": "O caso relatado pela operação foi registrado como chamado TEC-2774 e escalado para o time responsável do Jelou; o Vinicius avisou que trará o retorno.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "É o mesmo problema já aberto com a Jelou (BI-77); a operação sabe que está em análise e aguarda a correção."
  },
  {
   "d": "2026-12-04",
   "h": "16:02",
   "src": "email",
   "t": "Teste do CSAT no Comunidade aprovado",
   "det": "O Vinicius testou a pesquisa de satisfação no número do Comunidade: o atendimento foi encerrado com avaliação e a resposta foi gravada corretamente no banco de dados. A Jelou foi avisada e deve seguir para os próximos números.",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a23d00ea65df474",
   "info": "A pesquisa de satisfação já funciona de ponta a ponta no primeiro time; falta a Jelou levar para os outros cinco (PROD-261)."
  },
  {
   "d": "2026-12-04",
   "h": "16:27",
   "src": "email",
   "t": "Jelou envia a fatura de novembro",
   "det": "O faturamento da Jelou mandou a fatura do consumo de novembro para registro e agendamento do pagamento, com o Financeiro em cópia.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a2428799c874076",
   "info": "Mais uma fatura da Jelou entra na fila de pagamento, enquanto a de outubro ainda aguarda a diretoria."
  },
  {
   "d": "2026-12-04",
   "h": "16:43",
   "src": "email",
   "t": "Jelou pede liberar verificação de segurança na rede até 14/12",
   "det": "A Jelou identificou tentativas de login vindas da rede da Shippify que não passam pela verificação de segurança da Cloudflare e pediu que a TI libere esse endereço no firewall antes de 14/12.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a24295396e04e19",
   "info": "Se a TI não liberar o acesso até 14/12, os atendentes podem ficar sem conseguir entrar no Jelou a partir da rede do escritório."
  },
  {
   "d": "2026-12-04",
   "h": "17:04",
   "src": "slack",
   "t": "Ligações no Jelou: operação pede conversa urgente na segunda",
   "det": "Foi pedida uma apresentação à operação para entender o que as ligações pelo Jelou podem melhorar na alocação de rotas do Ship from Store e nas captações da comunidade; a operação respondeu que precisa disso com urgência e sugeriu segunda (07/12), horário a definir.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "A operação reforça a necessidade das ligações, o que pesa na decisão sobre a proposta da Jelou."
  },
  {
   "d": "2026-12-04",
   "h": "17:05",
   "src": "slack",
   "t": "Automação Webcontinental: teste fica para quarta (09/12)",
   "det": "O Comercial cobrou a ativação porque o cliente tem pressa. Do lado do Jelou está pronto; falta a automação na dash, e a responsável está de feriado segunda e terça, então o teste foi marcado para quarta.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "O envio automático do link de rastreio para os clientes da Webcontinental só começa depois do teste de quarta."
  },
  {
   "d": "2026-12-07",
   "h": "10:33",
   "src": "slack",
   "t": "Lista de quem pode enviar campanhas no Ship From Store revisada",
   "det": "Conferidos um a um os usuários com permissão de envio de campanhas no time de Ship From Store; permissões retiradas de quem não estava na lista aprovada.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Só as pessoas autorizadas pela liderança conseguem disparar campanhas, o que controla custo e evita envios indevidos."
  },
  {
   "d": "2026-12-07",
   "h": "10:54",
   "src": "slack",
   "t": "Limite diário do Ship From Store reduzido para 750 hoje",
   "det": "Como o time passou do limite na sexta (04/12), o excesso foi descontado do limite de hoje, comunicado no grupo dos times.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Quem estoura o limite de envios num dia tem menos envios no dia seguinte, para manter o custo do mês sob controle."
  },
  {
   "d": "2026-12-07",
   "h": "11:26",
   "src": "email",
   "t": "Jelou explica envios de campanha por operadoras sem permissão",
   "det": "Chamado aberto na Jelou (23280). Resposta: os envios saíram pelo envio em massa da caixa de entrada, não pela central de campanhas; para bloquear, é preciso desligar a opção de usar o modelo pela caixa de entrada em cada modelo.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a250b7253ff951b",
   "info": "Tirar a permissão de campanha não basta: cada modelo de mensagem também precisa ser travado para não ser usado em envio em massa."
  },
  {
   "d": "2026-12-07",
   "h": "11:43",
   "src": "slack",
   "t": "Novo CSAT substitui os controles manuais de satisfação",
   "det": "Comunicado à área de atendimento que a pesquisa de satisfação passa a ser medida pelo novo CSAT do Jelou e pelo dashboard; os controles manuais feitos até aqui foram descontinuados.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "A nota de satisfação passa a vir automática do Jelou, sem baixar planilhas e montar à mão."
  },
  {
   "d": "2026-12-07",
   "h": "12:25",
   "src": "email",
   "t": "Jelou corrige chat transferido a atendente indisponível",
   "det": "A Jelou identificou o comportamento, fez ajustes internos e pediu para validarmos se os chats ainda caem com atendentes indisponíveis.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a23d15c7871fdfd",
   "info": "O problema deve estar resolvido, mas falta confirmar com o atendimento antes de fechar o card BI-77."
  },
  {
   "d": "2026-12-07",
   "h": "12:50",
   "src": "slack",
   "t": "Operação define regras de acesso a campanhas no Jelou",
   "det": "Food ficou sem acesso a monitoramento, modelos e campanhas e houve reunião com a operação. Monitoramento foi reabilitado; para SFS vale o pedido da liderança; no Food uma pessoa cria os modelos e revisa campanhas grandes; acessos de três pessoas serão revistos.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Cada time passa a ter responsáveis definidos para criar modelos e disparar campanhas, o que reduz envios fora do controle."
  },
  {
   "d": "2026-12-07",
   "h": "14:08",
   "src": "email",
   "t": "Chamado TEC-2774 (chat do Jelou) segue escalado",
   "det": "Lembrete automático: o chamado TEC-2774 está há muito tempo como escalado, aguardando retorno da Jelou.",
   "tag": "Pendência",
   "fr": "jelou",
   "marcio": false,
   "link": "https://mail.google.com/mail/u/0/#all/1a250d5fac2ce996",
   "info": "Há um chamado do Tech parado esperando a Jelou e que precisa ser cobrado."
  },
  {
   "d": "2026-12-07",
   "h": "14:23",
   "src": "slack",
   "t": "Jelou atualizou a conta da Shippify com a Meta",
   "det": "Pedido aos times que confirmem se os modelos de mensagem seguem aprovados; os primeiros retornos dizem que está tudo certo.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "Uma mudança na conta do WhatsApp poderia derrubar modelos de mensagem; a checagem garante que os envios continuam funcionando."
  },
  {
   "d": "2026-12-07",
   "h": "14:54",
   "src": "email",
   "t": "Custos do Jelou de 01 a 06/12 e prévia da fatura de dezembro",
   "det": "Mensagens: US$ 542,89 (R$ 3.229,71), média diária 38,7% menor que a semana anterior. Projeção de dezembro perto de US$ 2.805 em mensagens (novembro: US$ 8.245). Prévia da fatura: US$ 1.773,93. Ship From Store (04/12) e Food (01/12) passaram do limite diário.",
   "tag": "Custo",
   "fr": "jelou",
   "marcio": true,
   "link": "https://mail.google.com/mail/u/0/#all/1a251a1c227ef13f",
   "info": "O custo de dezembro está bem abaixo de novembro, mas dois times ainda estouraram o limite de envios."
  },
  {
   "d": "2026-12-07",
   "h": "15:23",
   "src": "slack",
   "t": "Reunião com o RH sobre o Jelou fica para quinta (10/12)",
   "det": "A parte de T&D não conseguiu participar da reunião da tarde; o assunto segue no alinhamento de quinta.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "link": "",
   "info": "O fluxo do RH no Jelou anda na quinta, sem impacto no prazo combinado."
  },
  {
   "d": "2026-12-07",
   "h": "15:26",
   "src": "slack",
   "t": "Dashboard de CSAT publicado",
   "det": "Link do novo dashboard de satisfação do atendimento compartilhado com a área de produto.",
   "tag": "Entrega",
   "fr": "dash",
   "marcio": false,
   "link": "",
   "info": "Já existe um painel para acompanhar a nota de satisfação dos atendimentos do Jelou."
  },
  {
   "link": "",
   "d": "2026-12-07",
   "h": "15:46",
   "src": "slack",
   "t": "Vídeo das ligações pelo Jelou enviado ao Márcio",
   "det": "Demonstração de como o atendente liga para o motorista pelo WhatsApp de dentro da conversa no Jelou.",
   "tag": "Info",
   "fr": "jelou",
   "marcio": true,
   "info": "Material para apoiar a decisão sobre contratar ou não as ligações da Jelou."
  },
  {
   "link": "",
   "d": "2026-12-07",
   "h": "16:45",
   "src": "slack",
   "t": "Dashboard de CSAT enviado às lideranças da operação",
   "det": "Link do painel de satisfação compartilhado com as lideranças de Operações e Atendimento, com acesso restrito à liderança.",
   "tag": "Entrega",
   "fr": "dash",
   "marcio": false,
   "info": "As lideranças já conseguem acompanhar a nota que os motoristas dão ao atendimento de cada time."
  },
  {
   "link": "",
   "d": "2026-12-07",
   "h": "17:05",
   "src": "slack",
   "t": "Atendimento avisado da correção do chat transferido a atendente ausente",
   "det": "Retorno no #tech-support: a Jelou ajustou o sistema e o operador ausente não recebe mais chats (BI-77 concluído).",
   "tag": "Entrega",
   "fr": "jelou",
   "marcio": false,
   "info": "Fecha o problema de chats caindo com quem não estava atendendo."
  },
  {
   "link": "",
   "d": "2026-12-07",
   "h": "17:25",
   "src": "slack",
   "t": "Retorno ao atendimento sobre ligações pelo Jelou",
   "det": "Informado no #tech-support que a proposta e o fluxo chegaram e os custos estão em avaliação; se aprovado, haverá apresentação ao time (BI-72 concluído).",
   "tag": "Info",
   "fr": "jelou",
   "marcio": false,
   "info": "O pedido da operação foi respondido; a decisão depende do custo."
  },
  {
   "link": "",
   "d": "2026-12-07",
   "h": "17:48",
   "src": "slack",
   "t": "Campanhas do Jelou precisam ter nome com o motivo do envio",
   "det": "Pedido aos times de Food que sempre preencham o nome da campanha ao disparar, para registrar o motivo do envio.",
   "tag": "Pedido",
   "fr": "jelou",
   "marcio": false,
   "info": "Com o nome preenchido dá para mostrar à diretoria por que cada campanha foi enviada e quanto custou."
  },
  {
   "link": "",
   "d": "2026-12-07",
   "h": "19:20",
   "src": "slack",
   "t": "Operação consulta os líderes sobre as ligações pelo Jelou",
   "det": "A liderança de Operações criou o grupo \"Ligações Jelou\" com os líderes para avaliar onde as ligações ajudariam (alocação e captação), riscos e quantas mensagens são enviadas até fechar uma rota.",
   "tag": "Decisão",
   "fr": "jelou",
   "marcio": false,
   "info": "A decisão de contratar as ligações vai considerar a opinião de quem usaria no dia a dia."
  }
 ],
 "riscos": [
  {
   "sev": "alta",
   "t": "Falha de 21% nas campanhas do Jelou",
   "d": "Taxa de falha de outubro em 21,13% e o relatório não mostra o código de erro da Meta. Pedido à Jelou em 30/10 (BI-67).",
   "fr": "jelou"
  },
  {
   "sev": "baixa",
   "t": "BI-68 sem responsável no Jira",
   "d": "Card aberto pelo Lucas Colhado em 03/11 sobre aviso de contatos já em fila. Precisa de dono e prioridade.",
   "fr": "jelou"
  },
  {
   "sev": "baixa",
   "t": "Divergência da Cobasi explicada",
   "d": "O KAM confirmou em 03/11 que os pedidos 'Não coletado - Pagável' explicam a diferença. Nova regra validada (OTD 95,2%); falta aplicá-la ao dashboard principal.",
   "fr": "dash"
  },
  {
   "sev": "media",
   "t": "Custo do Jelou em alta",
   "d": "Mudança de preço da Meta e nova cobrança em 29/10. Plano definido em 29/10 (treinamento, IA e chat do app). Revisão da proposta comercial com o Márcio em 05/11.",
   "fr": "jelou"
  },
  {
   "sev": "media",
   "t": "Faturamento consolidado depende do Financeiro",
   "d": "BI-64 só avança com as 6 respostas da Yara. Reunião sobre o EDSP (BI-61) em 03/11 às 16h.",
   "fr": "dash"
  },
  {
   "sev": "baixa",
   "t": "Compra de aparelhos aguardando aprovação",
   "d": "Pedido ampliado com +5 aparelhos; agora depende da Naiara e do Hector (PROD-238).",
   "fr": "ops"
  }
 ]
};
