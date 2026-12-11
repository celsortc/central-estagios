# Plano do MVP — Central de Estágios

Marcar `[x]` somente após aprovação do usuário. Implementação pronta não significa aprovação.
Cada entrega deve ter até 150 linhas alteradas e ser revisada antes de commit e push.
Etapas maiores serão divididas em entregas menores. O roteiro futuro é uma proposta ajustável.

## Interface e consulta

- [x] Menu lateral e lista com dados fictícios — aprovado e publicado no commit `310dde9`.
- [x] Filtros combinados de horário e local — aprovados pelo usuário.
- [x] Busca por nome e ordenação da lista — aprovadas pelo usuário.

## Cadastro

- [x] Formulário com dados pessoais e data de entrega da ficha — aprovado pelo usuário; sem gravação.
- [ ] Escolaridade: série do ensino médio ou curso e semestre do superior.
- [ ] Disponibilidade, múltiplos locais e validação dos campos.
- [ ] Consulta da ficha e edição do cadastro.

## Acesso e dados reais

- [ ] Definir a estrutura da aplicação e configurar Supabase com dados fictícios.
- [ ] Login e permissões de administrador/editora, com regras de acesso no banco.
- [ ] Gravação, leitura e edição no banco, com tratamento de erros.
- [ ] Associar links de PDFs privados do Drive às fichas e verificar os acessos.
- [ ] Revisar os fluxos com os dois perfis e definir backup, hospedagem e custos.
- [ ] Publicar a primeira versão e validar o uso com a recepção.

Upload direto para o Drive e indicadores da Visão geral ficam para depois do MVP, sujeitos a aprovação.

## Retomada do aprendizado

- [ ] Explicar `reportValidity()` em pequenos trechos antes da próxima funcionalidade.
