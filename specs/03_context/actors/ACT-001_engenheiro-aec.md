# ACT-001: Engenheiro AEC

**ID**: ACT-001
**Slug**: engenheiro-aec
**Status**: 🟢 Aprovado
**Última Atualização**: 2025-12-19

---

## Identificação

| Campo | Valor |
|-------|-------|
| **Nome** | Engenheiro AEC |
| **Tipo** | Humano |
| **Canal** | Navegador Web (Desktop/Tablet) |
| **Frequência de Uso** | Diário |
| **Volume Estimado** | 70% dos usuários ativos |

---

## Descrição

Profissional do setor de Arquitetura, Engenharia ou Construção (AEC) que utiliza o Structure-OS como ferramenta principal de visualização e análise de projetos. Este ator representa arquitetos, engenheiros civis, engenheiros estruturais, coordenadores BIM e técnicos de construção que precisam visualizar modelos 3D e nuvens de pontos no dia a dia.

---

## Objetivos

### Objetivos Primários

1. **Visualizar modelos com alta fidelidade**: Ver modelos BIM/CAD com precisão de cores, materiais e geometria
2. **Navegar fluidamente**: Explorar modelos grandes sem travamentos ou delays
3. **Analisar dados espaciais**: Realizar medições, cortes e comparações
4. **Colaborar com equipe**: Compartilhar visualizações e anotações em tempo real

### Objetivos Secundários

5. **Apresentar para clientes**: Usar a plataforma em reuniões para demonstrar projetos
6. **Documentar decisões**: Registrar anotações e comentários sobre o modelo
7. **Exportar informações**: Gerar relatórios e capturas de tela

---

## Características

### Perfil Técnico

| Característica | Descrição |
|----------------|-----------|
| **Expertise em 3D** | Intermediário a avançado (familiarizado com CAD/BIM) |
| **Expertise em TI** | Básico a intermediário |
| **Ferramentas Atuais** | AutoCAD, Revit, Navisworks, SketchUp |
| **Hardware Típico** | Workstation ou laptop com GPU dedicada |
| **Navegador** | Chrome ou Edge (últimas versões) |

### Necessidades

- Interface intuitiva similar a softwares desktop conhecidos
- Performance fluida (60fps) mesmo em modelos complexos
- Acesso rápido sem instalação de software
- Compatibilidade com formatos comuns (IFC, RVT, DWG)

### Frustrações

- Softwares desktop lentos e pesados
- Dificuldade em compartilhar modelos com clientes
- Necessidade de hardware caro para rodar softwares
- Incompatibilidade entre versões de arquivos

---

## Interações com o Sistema

### Casos de Uso Principais

| ID | Caso de Uso | Tipo | Frequência |
|----|-------------|------|------------|
| UC-001 | Carregar modelo 3D | Escrita | Diário |
| UC-002 | Navegar no viewport 3D | Leitura | Constante |
| UC-003 | Criar medição/anotação | Escrita | Frequente |
| UC-004 | Compartilhar visualização | Escrita | Semanal |
| UC-005 | Exportar relatório | Leitura | Semanal |
| UC-006 | Colaborar em tempo real | Leitura/Escrita | Frequente |

### Fluxo Típico de Uso

```
1. Login via OAuth
2. Selecionar projeto
3. Carregar modelo/point cloud
4. Navegar e explorar
5. Criar anotações se necessário
6. Compartilhar link ou exportar
7. Logout
```

---

## Métricas de Sucesso

| Métrica | Meta | Medição |
|---------|------|---------|
| **Time to First View** | < 10s | Tempo do upload ao primeiro render |
| **Frame Rate** | > 60fps | FPS médio durante navegação |
| **Task Completion Rate** | > 95% | % de tarefas completadas sem erro |
| **User Satisfaction (NPS)** | > 40 | Pesquisa trimestral |

---

## Segurança e Acesso

### Autenticação

- **Método**: OAuth 2.0 / OpenID Connect
- **Providers**: Google, Microsoft, Email/Password
- **MFA**: Opcional (recomendado para projetos sensíveis)

### Autorização

| Papel | Permissões |
|-------|------------|
| **Viewer** | Visualizar modelos, navegar, exportar screenshots |
| **Editor** | Viewer + criar anotações, medições, compartilhar |
| **Owner** | Editor + gerenciar membros, deletar projeto |

### Dados Acessíveis

- Modelos 3D dos projetos onde tem acesso
- Anotações próprias e da equipe
- Histórico de versões
- Relatórios gerados

---

## Relacionamentos

### Containers Relacionados

- **Web Application**: Interface principal de uso
- **API Gateway**: Comunicação com backend
- **3D Renderer**: Renderização WebGL/WebGPU

### Cenários BDD Relacionados

- SCN-001: Carregar modelo BIM
- SCN-002: Navegar em point cloud
- SCN-003: Colaborar em tempo real

### Glossário

- [AEC](../../12_glossary/012_glossary.md#aec)
- [BIM](../../12_glossary/012_glossary.md#bim)
- [Point Cloud](../../12_glossary/012_glossary.md#point-cloud)

---

## Histórico de Mudanças

| Versão | Data | Autor | Mudanças |
|--------|------|-------|----------|
| 1.0.0 | 2025-12-19 | Founding Engineer | Versão inicial |

---

**Voltar**: [003_context-and-scope.md](../003_context-and-scope.md)
