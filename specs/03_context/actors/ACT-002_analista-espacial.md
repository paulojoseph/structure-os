# ACT-002: Analista de Dados Espaciais

**ID**: ACT-002
**Slug**: analista-espacial
**Status**: 🟢 Aprovado
**Última Atualização**: 2025-12-19

---

## Identificação

| Campo | Valor |
|-------|-------|
| **Nome** | Analista de Dados Espaciais |
| **Tipo** | Humano |
| **Canal** | Navegador Web (Desktop) |
| **Frequência de Uso** | Diário |
| **Volume Estimado** | 15% dos usuários ativos |

---

## Descrição

Especialista em processamento de dados geoespaciais, nuvens de pontos LiDAR e análise espacial avançada. Este ator representa profissionais de geomática, topografia, sensoriamento remoto e cientistas de dados espaciais que utilizam as ferramentas avançadas de processamento e análise com IA do Structure-OS.

---

## Objetivos

### Objetivos Primários

1. **Processar grandes volumes de dados**: Carregar e processar point clouds de centenas de milhões de pontos
2. **Classificar automaticamente**: Usar IA para classificar pontos (terreno, vegetação, edificações)
3. **Extrair métricas**: Obter medições precisas, volumes, áreas
4. **Validar qualidade**: Verificar precisão e completude dos dados

### Objetivos Secundários

5. **Comparar datasets**: Análise de mudanças entre levantamentos
6. **Integrar com GIS**: Exportar dados georreferenciados
7. **Gerar deliverables**: Produzir relatórios técnicos e visualizações

---

## Características

### Perfil Técnico

| Característica | Descrição |
|----------------|-----------|
| **Expertise em LiDAR** | Avançado |
| **Expertise em TI** | Intermediário a avançado |
| **Ferramentas Atuais** | CloudCompare, PDAL, QGIS, ArcGIS |
| **Hardware Típico** | Workstation com GPU profissional |
| **Navegador** | Chrome (performance otimizada) |

### Necessidades

- Suporte a arquivos LAS/LAZ de grande porte (> 1GB)
- Ferramentas de classificação automática com IA
- Controle preciso sobre parâmetros de processamento
- Exportação em múltiplos formatos (LAS, XYZ, shapefile)

### Frustrações

- Softwares desktop que travam com grandes datasets
- Falta de ferramentas de IA acessíveis
- Processamento lento em máquinas locais
- Dificuldade em compartilhar resultados

---

## Interações com o Sistema

### Casos de Uso Principais

| ID | Caso de Uso | Tipo | Frequência |
|----|-------------|------|------------|
| UC-010 | Upload de point cloud grande | Escrita | Diário |
| UC-011 | Configurar processamento | Escrita | Diário |
| UC-012 | Executar classificação IA | Escrita | Diário |
| UC-013 | Visualizar resultado de análise | Leitura | Constante |
| UC-014 | Exportar dados processados | Leitura | Semanal |
| UC-015 | Comparar versões | Leitura | Semanal |

### Fluxo Típico de Uso

```
1. Login via OAuth
2. Criar ou selecionar projeto
3. Upload de arquivo LAS/LAZ
4. Aguardar processamento inicial
5. Configurar parâmetros de análise
6. Executar classificação/análise IA
7. Visualizar e validar resultados
8. Exportar dados ou relatório
```

---

## Métricas de Sucesso

| Métrica | Meta | Medição |
|---------|------|---------|
| **Upload Speed** | > 50MB/s | Taxa de upload sustentada |
| **Processing Time** | < 5min/100M pontos | Tempo de processamento |
| **Classification Accuracy** | > 90% | Validação manual de amostra |
| **Export Compatibility** | 100% | Arquivos abrem em softwares padrão |

---

## Segurança e Acesso

### Autenticação

- **Método**: OAuth 2.0 / OpenID Connect
- **Providers**: Google, Microsoft, Email/Password
- **MFA**: Recomendado (dados sensíveis)

### Autorização

| Papel | Permissões |
|-------|------------|
| **Analyst** | Editor + acesso a ferramentas de análise avançada |
| **Senior Analyst** | Analyst + configurar modelos de IA |

### Dados Acessíveis

- Point clouds originais e processados
- Resultados de classificação
- Métricas e relatórios
- Configurações de processamento

---

## Relacionamentos

### Containers Relacionados

- **Web Application**: Interface de análise
- **AI/ML Service**: Processamento de classificação
- **Storage Service**: Armazenamento de point clouds

### Cenários BDD Relacionados

- SCN-010: Upload de point cloud grande
- SCN-011: Classificação automática com IA
- SCN-012: Exportação de dados processados

### Glossário

- [LiDAR](../../12_glossary/012_glossary.md#lidar)
- [Point Cloud](../../12_glossary/012_glossary.md#point-cloud)
- [LAS/LAZ](../../12_glossary/012_glossary.md#las-laz)
- [Classificação](../../12_glossary/012_glossary.md#classificacao)

---

## Histórico de Mudanças

| Versão | Data | Autor | Mudanças |
|--------|------|-------|----------|
| 1.0.0 | 2025-12-19 | Founding Engineer | Versão inicial |

---

**Voltar**: [003_context-and-scope.md](../003_context-and-scope.md)
