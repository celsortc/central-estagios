# Instruções do projeto

## Forma de trabalhar

- Comunicar em português do Brasil, com explicações simples e objetivas.
- No CSS, colocar a chave de abertura na linha seguinte ao seletor, cada propriedade em sua própria linha com indentação de dois espaços e a chave de fechamento em uma linha separada.
- O usuário conhece JavaScript e deseja aprender durante o desenvolvimento.
- Implementar uma pequena funcionalidade por vez, com resultado fácil de revisar.
- Acompanhar as etapas em `docs/PLANO-MVP.md`. Marcar uma etapa como concluída somente após aprovação explícita do usuário; entregas prontas aguardando revisão permanecem desmarcadas.
- A partir da segunda entrega, limitar cada entrega e futuro commit a no máximo 150 linhas alteradas (adições e remoções). Contar e informar o tamanho antes da revisão; não compactar código para caber no limite. Dividir mudanças maiores em entregas independentes. A primeira entrega de 194 linhas foi aprovada pelo usuário.
- Antes de implementar, comunicar o escopo da entrega e como ela poderá ser verificada.
- Concluir a implementação e as verificações proporcionais à mudança antes de apresentar a entrega ao usuário.
- Ao apresentar uma entrega, explicar o que mudou, como testar e quais limitações permanecem.
- Em cada entrega, apresentar um roteiro para revisão do código: principais mudanças por arquivo, finalidade das funções e regras relevantes, links com linhas e exemplos de comportamento esperado. Explicar em linguagem adequada a quem conhece JavaScript e está aprendendo a desenvolver o sistema.
- Entregar e explicar uma funcionalidade por vez. Na revisão, apresentar pequenos trechos e explicar a sintaxe, os termos e os métodos utilizados antes de avançar, com exemplos de entrada e saída. Distinguir nomes escolhidos para variáveis, opções de APIs (como 'NFD') e sintaxes da linguagem (como expressões regulares). Aguardar a revisão e aprovação da funcionalidade atual antes de seguir para outra.
- Aguardar a aprovação explícita do usuário sobre a entrega antes de fazer commit ou push.
- Solicitações de ajustes não são aprovação. Fazer os ajustes e reapresentar o resultado.
- A aprovação vale somente para a entrega revisada; não autoriza commits de alterações futuras ou alheias.
- Depois da aprovação da entrega, fazer commit e push das alterações aprovadas, se houver repositório e remoto configurados. Não pedir a mesma aprovação novamente.
- Se faltar configuração do Git ou do remoto, informar o impedimento e solicitar apenas os dados necessários, sem escolher um destino por conta própria.
- Concluir o ciclo de revisão e aprovação da funcionalidade atual antes de iniciar outra, salvo orientação expressa do usuário.
- Durante conversas de planejamento, registrar as decisões solicitadas sem iniciar a implementação do sistema por conta própria.
- Priorizar baixo custo e simplicidade. Explicar custos e obter autorização antes de contratar serviços ou ativar recursos pagos.
- Não incluir credenciais, documentos pessoais ou dados reais de candidatos no repositório. Usar dados fictícios em exemplos e verificações.

## Contexto confirmado

- Sistema inicial: cadastro e consulta de candidatos a estágio.
- Nome aprovado: Central de Estágios. Nome sugerido para o repositório: central-estagios.
- Hoje os cadastros ficam em planilhas separadas de masculino e feminino.
- Perfis previstos: administrador (usuário) e editora (recepcionista).
- Campos atuais: data, nome, bairro, disponibilidade de horário, locais de interesse, escolaridade, telefone e data de nascimento.
- "Data" significa a data em que o estudante entregou a ficha. Esse campo deve ser identificado como "Data de entrega da ficha" e permanecer separado da data de criação do registro no sistema.
- Locais de interesse iniciais: Torninos, Fazenda Velha e Centro. A estrutura deve permitir acrescentar locais futuramente.
- Disponibilidade: manhã, tarde ou ambos.
- Escolaridade deve distinguir ensino médio e superior.
- Ensino médio: série/ano escolar. Ensino superior: nome do curso e semestre.
- Cada candidato poderá ter documentos em PDF associados ao cadastro.
- Consultas devem permitir combinar filtros, especialmente disponibilidade e locais de interesse.
- Decisão inicial: guardar os PDFs no Google Drive e os cadastros no Supabase, reduzindo custos.
- Documentos no Drive devem ter acesso restrito às pessoas autorizadas.
- A interface deve ter um menu lateral com a seção "Candidatos" e dois submenus: uma página de resumo (nome a definir) e "Lista de candidatos".
- Primeira entrega autorizada: menu lateral e lista com dados fictícios, para revisão antes de qualquer commit.
- "Lista de candidatos" deve reunir a consulta dos cadastros, filtros e o acesso à ação de cadastrar um novo candidato.

## Propostas ainda não confirmadas

- Next.js com JavaScript para a aplicação web; TypeScript é opcional e não foi adotado.
- Login pelo Supabase Auth e permissões de administrador/editora implementadas no sistema.
- Começar associando links de PDFs já enviados ao Drive e implementar o upload direto pelo sistema em outra entrega.
- Hospedagem, conta/pasta do Drive, autenticação da integração e permissões de exclusão ainda precisam ser definidas.
- Nome sugerido para o submenu de resumo: "Visão geral". Conteúdo inicial sugerido: total de candidatos, fichas entregues no mês e distribuição por disponibilidade e local de interesse. Esses indicadores ainda precisam ser aprovados.
- Primeira entrega de interface sugerida: menu lateral e lista com dados fictícios para validar a organização antes de conectar serviços externos.
