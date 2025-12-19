# ACT-003: Administrador de Projeto

**ID**: ACT-003
**Slug**: administrador-projeto
**Status**: 🟢 Aprovado
**Última Atualização**: 2025-12-19

---

## Identificação

| Campo | Valor |
|-------|-------|
| **Nome** | Administrador de Projeto |
| **Tipo** | Humano |
| **Canal** | Navegador Web (Desktop/Mobile) |
| **Frequência de Uso** | Diário a semanal |
| **Volume Estimado** | 15% dos usuários ativos |

---

## Descrição

Coordenador, gerente de projetos ou líder de equipe responsável pela organização de projetos, controle de acesso e gestão de membros no Structure-OS. Este ator garante que as equipes certas tenham acesso aos dados corretos e monitora o progresso das atividades.

---

## Objetivos

### Objetivos Primários

1. **Organizar projetos**: Criar estrutura lógica de pastas e projetos
2. **Gerenciar acesso**: Controlar quem pode ver/editar cada projeto
3. **Monitorar atividades**: Acompanhar o que a equipe está fazendo
4. **Garantir governança**: Assegurar políticas de dados e compliance

### Objetivos Secundários

5. **Onboarding de membros**: Adicionar novos colaboradores rapidamente
6. **Gerar relatórios gerenciais**: Métricas de uso e progresso
7. **Configurar integrações**: Conectar com outras ferramentas da empresa

---

## Características

### Perfil Técnico

| Característica | Descrição |
|----------------|-----------|
| **Expertise em 3D** | Básico a intermediário |
| **Expertise em TI** | Intermediário |
| **Ferramentas Atuais** | MS Project, Jira, Notion, SharePoint |
| **Hardware Típico** | Laptop corporativo |
| **Navegador** | Chrome, Edge |

### Necessidades

- Interface administrativa clara e eficiente
- Controle granular de permissões
- Visibilidade do histórico de atividades
- Integração com SSO corporativo

### Frustrações

- Sistemas com gestão de acesso complicada
- Falta de visibilidade sobre uso da plataforma
- Dificuldade em auditar quem acessou o quê
- Processos manuais de onboarding

---

## Interações com o Sistema

### Casos de Uso Principais

| ID | Caso de Uso | Tipo | Frequência |
|----|-------------|------|------------|
| UC-020 | Criar projeto | Escrita | Semanal |
| UC-021 | Convidar membros | Escrita | Semanal |
| UC-022 | Configurar permissões | Escrita | Semanal |
| UC-023 | Visualizar atividades | Leitura | Diário |
| UC-024 | Gerar relatório de uso | Leitura | Mensal |
| UC-025 | Arquivar projeto | Escrita | Mensal |

### Fluxo Típico de Uso

```
1. Login via OAuth/SSO
2. Acessar dashboard administrativo
3. Criar novo projeto ou selecionar existente
4. Configurar membros e permissões
5. Revisar atividades recentes
6. Gerar relatórios se necessário
7. Logout
```

---

## Métricas de Sucesso

| Métrica | Meta | Medição |
|---------|------|---------|
| **Time to Create Project** | < 2min | Tempo médio de criação |
| **Time to Add Member** | < 30s | Tempo para adicionar usuário |
| **Permission Accuracy** | 100% | Sem erros de permissão |
| **Audit Trail Coverage** | 100% | Todas ações registradas |

---

## Segurança e Acesso

### Autenticação

- **Método**: OAuth 2.0 / OpenID Connect / SAML (SSO)
- **Providers**: Google, Microsoft, Okta, Auth0
- **MFA**: Obrigatório para administradores

### Autorização

| Papel | Permissões |
|-------|------------|
| **Admin** | Gerenciar membros, permissões, configurações do projeto |
| **Owner** | Admin + deletar projeto, transferir ownership |
| **Org Admin** | Owner em todos os projetos da organização |

### Dados Acessíveis

- Lista de todos os projetos da organização
- Membros e permissões de cada projeto
- Logs de atividades
- Métricas de uso
- Configurações de organização

---

## Relacionamentos

### Containers Relacionados

- **Web Application**: Interface administrativa
- **API Gateway**: Gestão de usuários e permissões
- **Auth Service**: SSO e controle de acesso

### Cenários BDD Relacionados

- SCN-020: Criar projeto e adicionar membros
- SCN-021: Configurar permissões por papel
- SCN-022: Auditar atividades de projeto

### Glossário

- [RBAC](../../12_glossary/012_glossary.md#rbac)
- [SSO](../../12_glossary/012_glossary.md#sso)
- [Projeto](../../12_glossary/012_glossary.md#projeto)

---

## Histórico de Mudanças

| Versão | Data | Autor | Mudanças |
|--------|------|-------|----------|
| 1.0.0 | 2025-12-19 | Founding Engineer | Versão inicial |

---

**Voltar**: [003_context-and-scope.md](../003_context-and-scope.md)
