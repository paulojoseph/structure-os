# 03. Contexto e Escopo

**ID**: ARC42-03
**Status**: 🟢 Aprovado
**Última Atualização**: 2025-12-19

---

## Visão Geral

Este capítulo descreve o contexto do Structure-OS - como ele se encaixa no ecossistema AEC e quais são seus limites. Este é o **C4 Nível 1** (Contexto do Sistema).

---

## Contexto de Negócio

### C4 Nível 1: Diagrama de Contexto do Sistema

```
                    ┌─────────────────┐
                    │  Engenheiro AEC │
                    │    (Browser)    │
                    └────────┬────────┘
                             │ HTTPS
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        │                    ↓                    │
        │    ┌───────────────────────────────┐    │
        │    │                               │    │
        │    │         Structure-OS          │    │
        │    │                               │    │
        │    │   Plataforma web de próxima   │    │
        │    │   geração para visualização   │    │
        │    │   3D, LiDAR e análise com IA  │    │
        │    │                               │    │
        │    └───┬───────┬───────┬───────┬───┘    │
        │        │       │       │       │        │
        └────────│───────│───────│───────│────────┘
                 │       │       │       │
        ┌────────┘       │       │       └────────┐
        │                │       │                │
        ↓                ↓       ↓                ↓
┌───────────────┐ ┌───────────┐ ┌───────────┐ ┌───────────────┐
│ WebGL/WebGPU  │ │   LiDAR   │ │  AI/ML    │ │   Storage     │
│  (Browser)    │ │  Scanner  │ │  Service  │ │  (S3/R2)      │
└───────────────┘ └───────────┘ └───────────┘ └───────────────┘
```

---

## Atores (Usuários)

### Atores Primários

#### ATR-001: Engenheiro AEC

**Tipo**: Humano (Navegador Web)

**Descrição**: Profissional de Arquitetura, Engenharia ou Construção que utiliza a plataforma para visualizar e analisar modelos 3D e nuvens de pontos de projetos.

**Objetivos**:
- Visualizar modelos BIM/CAD com alta fidelidade
- Navegar por nuvens de pontos LiDAR de levantamentos
- Colaborar com equipe em tempo real
- Gerar análises e relatórios de projetos

**Interações**:
- Carregar e visualizar modelos 3D (leitura)
- Navegar no viewport 3D (leitura)
- Criar anotações e medições (escrita)
- Compartilhar visualizações (escrita)
- Exportar relatórios (leitura)

**Autenticação**: OAuth 2.0 (obrigatório)

**Autorização**:
- Leitura: Projetos onde tem acesso
- Escrita: Projetos onde é Editor ou Owner

**Referência**: [ACT-001_engenheiro-aec.md](actors/ACT-001_engenheiro-aec.md)

---

#### ATR-002: Analista de Dados Espaciais

**Tipo**: Humano (Navegador Web)

**Descrição**: Especialista em processamento de dados LiDAR, GIS e análise espacial que utiliza ferramentas avançadas da plataforma.

**Objetivos**:
- Processar e classificar nuvens de pontos
- Executar análises espaciais com IA
- Validar qualidade dos dados
- Gerar insights a partir de grandes datasets

**Interações**:
- Upload de arquivos LAS/LAZ (escrita)
- Configurar parâmetros de processamento (escrita)
- Executar análises de IA (escrita)
- Visualizar resultados de classificação (leitura)
- Exportar dados processados (leitura)

**Autenticação**: OAuth 2.0 (obrigatório)

**Autorização**:
- Papel: Analyst
- Permissões: Acesso a ferramentas de análise avançada

**Referência**: [ACT-002_analista-espacial.md](actors/ACT-002_analista-espacial.md)

---

#### ATR-003: Administrador de Projeto

**Tipo**: Humano (Navegador Web)

**Descrição**: Coordenador ou gerente responsável pela organização de projetos, controle de acesso e gestão de equipes.

**Objetivos**:
- Criar e organizar projetos
- Gerenciar permissões de acesso
- Monitorar atividades da equipe
- Controlar versionamento de arquivos

**Interações**:
- CRUD de projetos (escrita)
- Gerenciar membros e permissões (escrita)
- Visualizar histórico de atividades (leitura)
- Configurar integrações (escrita)

**Autenticação**: OAuth 2.0 (obrigatório)

**Autorização**:
- Papel: Admin ou Owner
- Permissões: Gestão completa de projetos

**Referência**: [ACT-003_administrador-projeto.md](actors/ACT-003_administrador-projeto.md)

---

### Atores Secundários

#### ATR-004: Sistema de Autenticação

**Tipo**: Sistema (OAuth Provider)

**Descrição**: Serviço externo de autenticação (Auth0, Clerk, ou similar) responsável pela autenticação de usuários.

**Interações**:
- Structure-OS redireciona para login
- Provider retorna tokens JWT
- Structure-OS valida tokens

**Protocolo**: OAuth 2.0 / OpenID Connect

**Autenticação**: API Key + Client Secret

---

## Sistemas Externos

### SIS-001: WebGL/WebGPU (Browser APIs)

**Tipo**: API Nativa do Navegador

**Provedor**: W3C / Khronos Group / Browser Vendors

**Propósito**: Renderização gráfica 3D de alta performance no navegador

**Protocolo**: API JavaScript nativa

**SLA**: 100% (nativo do browser)

**Fluxo de Dados**:
- **Para WebGL/WebGPU**: Comandos de desenho, shaders, buffers de geometria
- **Do WebGL/WebGPU**: Frames renderizados no canvas

**Nível de Dependência**: Crítico

**Estratégia de Fallback**:
- Detecção de WebGPU, fallback para WebGL 2.0
- Fallback para WebGL 1.0 se necessário
- Mensagem de incompatibilidade se nenhum disponível

**Referência**: [SYS-001_webgl-webgpu.md](systems/SYS-001_webgl-webgpu.md)

---

### SIS-002: LiDAR Scanner / Fonte de Dados

**Tipo**: Dispositivo/Sistema Externo

**Provedor**: Diversos (Leica, FARO, Trimble, etc.)

**Propósito**: Captura de nuvens de pontos 3D de ambientes reais

**Protocolo**: Arquivos LAS/LAZ (upload HTTP)

**SLA**: N/A (offline)

**Fluxo de Dados**:
- **Para Structure-OS**: Arquivos LAS/LAZ via upload
- **Do Structure-OS**: N/A (unidirecional)

**Nível de Dependência**: Baixo (dados offline)

**Estratégia de Fallback**: N/A (usuário faz upload quando disponível)

**Referência**: [SYS-002_lidar-scanner.md](systems/SYS-002_lidar-scanner.md)

---

### SIS-003: Serviço de AI/ML

**Tipo**: API de Processamento

**Provedor**: Interno ou terceiro (AWS SageMaker, GCP Vertex AI, ou custom)

**Propósito**: Análise espacial, classificação de pontos, detecção de elementos

**Protocolo**: HTTPS/REST ou gRPC

**SLA**: 99% uptime

**Fluxo de Dados**:
- **Para AI/ML**: Subconjuntos de point cloud, parâmetros de análise
- **Do AI/ML**: Classificações, detecções, métricas

**Nível de Dependência**: Médio

**Estratégia de Fallback**:
- Fila de processamento assíncrono
- Retry com backoff exponencial
- Visualização funciona sem análise de IA

**Referência**: [SYS-003_ai-ml-service.md](systems/SYS-003_ai-ml-service.md)

---

### SIS-004: Object Storage (S3/R2)

**Tipo**: Object Storage

**Provedor**: AWS S3, Cloudflare R2, ou similar

**Propósito**: Armazenar modelos 3D, nuvens de pontos, assets

**Protocolo**: HTTPS/REST (S3 API)

**SLA**: 99,9% uptime

**Fluxo de Dados**:
- **Para Storage**: Upload de arquivos (multipart)
- **Do Storage**: Download de arquivos, URLs pré-assinadas

**Nível de Dependência**: Alto

**Estratégia de Fallback**:
- Cache CDN agressivo
- IndexedDB para cache local
- Retry de uploads em background

---

### SIS-005: CDN (Vercel Edge / CloudFront)

**Tipo**: Content Delivery Network

**Provedor**: Vercel, CloudFront, Cloudflare

**Propósito**: Distribuição de assets estáticos e caching de modelos

**Protocolo**: HTTPS

**SLA**: 99,99% uptime

**Fluxo de Dados**:
- **Para CDN**: Assets estáticos, modelos processados
- **Do CDN**: Entrega otimizada ao usuário

**Nível de Dependência**: Alto

**Estratégia de Fallback**:
- Multi-region
- Origin fallback
- Service Worker para cache offline

---

## Interfaces

### Interfaces Técnicas

#### INT-001: API REST Principal

**Protocolo**: HTTPS/REST

**Formato**: JSON

**Autenticação**:
- Endpoints públicos: Nenhuma
- Endpoints protegidos: Token JWT Bearer

**URL Base**: `https://api.structure-os.com/v1`

**Endpoints Principais**:
```
# Projetos
GET    /projects              # Listar projetos
POST   /projects              # Criar projeto
GET    /projects/{id}         # Obter projeto
PATCH  /projects/{id}         # Atualizar projeto
DELETE /projects/{id}         # Arquivar projeto

# Modelos
POST   /projects/{id}/models  # Upload de modelo
GET    /projects/{id}/models  # Listar modelos
GET    /models/{id}           # Obter metadados do modelo
GET    /models/{id}/stream    # Stream de dados do modelo

# Point Clouds
POST   /projects/{id}/pointclouds  # Upload de point cloud
GET    /pointclouds/{id}/tiles     # Obter tiles LOD

# Análises
POST   /analysis/classify     # Classificar point cloud
GET    /analysis/{id}/status  # Status do processamento
GET    /analysis/{id}/result  # Resultado da análise
```

**Limites de Taxa**:
- Autenticado: 1000 req/minuto
- Upload: 100MB por arquivo (multipart)

**Formato de Erro** (RFC 7807):
```json
{
  "type": "https://api.structure-os.com/errors/not-found",
  "title": "Projeto não encontrado",
  "status": 404,
  "detail": "O projeto com ID 'abc123' não existe ou você não tem acesso",
  "instance": "/projects/abc123"
}
```

---

#### INT-002: WebSocket (Colaboração)

**Protocolo**: WSS (WebSocket Secure)

**Formato**: JSON

**Autenticação**: Token JWT no handshake

**URL**: `wss://ws.structure-os.com`

**Eventos**:
```
# Cliente → Servidor
camera:update     # Posição da câmera do usuário
annotation:create # Nova anotação
cursor:move       # Posição do cursor 3D

# Servidor → Cliente
presence:join     # Usuário entrou na sessão
presence:leave    # Usuário saiu
camera:sync       # Câmera de outro usuário
annotation:new    # Nova anotação de outro usuário
```

---

### Interfaces de Dados

#### Upload de Point Cloud

- **Direção**: Cliente → Structure-OS
- **Formato**: LAS/LAZ (binário)
- **Frequência**: Sob demanda
- **Volume**: 100MB-10GB por arquivo
- **Processamento**: Server-side (conversão para formato otimizado)

#### Streaming de Modelo 3D

- **Direção**: Structure-OS → Cliente
- **Formato**: glTF/GLB (binário) ou formato proprietário otimizado
- **Frequência**: Sob demanda, progressivo
- **Volume**: 1MB-500MB por modelo (LOD)

---

## Padrões de Comunicação

### Padrão 1: Requisição/Resposta (REST)

**Usado para**: CRUD de projetos, metadados, configurações

**Características**:
- Síncrono
- Stateless
- Cache-friendly (ETags, Last-Modified)
- Timeout: 30s

---

### Padrão 2: Streaming (HTTP Range / Progressive)

**Usado para**: Carregamento de modelos 3D e point clouds

**Características**:
- Carregamento progressivo
- Range requests para LOD
- Cancelável
- Resumable uploads

---

### Padrão 3: Real-time (WebSocket)

**Usado para**: Colaboração, presença, sincronização

**Características**:
- Bidirecional
- Baixa latência (< 100ms)
- Heartbeat para manter conexão
- Reconexão automática

---

### Padrão 4: Assíncrono (Jobs/Filas)

**Usado para**: Processamento de IA, conversão de arquivos

**Características**:
- Fire-and-forget com polling de status
- Webhook opcional para notificação
- Retry com backoff
- Timeout longo (minutos/horas)

---

## Visão Geral do Fluxo de Dados

### Fluxo: Carregar e Visualizar Point Cloud

```
Engenheiro       Structure-OS      Storage       AI Service
    │                 │              │              │
    │  Upload LAS     │              │              │
    ├────────────────>│              │              │
    │                 │  Store raw   │              │
    │                 ├─────────────>│              │
    │                 │<─────────────┤              │
    │  (upload OK)    │              │              │
    │<────────────────┤              │              │
    │                 │              │              │
    │                 │  Process & Index            │
    │                 ├─────────────────────────────>
    │                 │<─────────────────────────────┤
    │                 │  (tiles ready)              │
    │                 │              │              │
    │  Request view   │              │              │
    ├────────────────>│              │              │
    │                 │  Get tiles   │              │
    │                 ├─────────────>│              │
    │                 │<─────────────┤              │
    │  (LOD tiles)    │              │              │
    │<────────────────┤              │              │
    │                 │              │              │
    │  [Render 60fps] │              │              │
```

---

## Decisões de Limite

### O Que Está Dentro do Sistema

✅ **Responsabilidades do Structure-OS**:
- Renderização 3D de alta performance (Three.js/R3F)
- Visualização de point clouds com LOD
- Gerenciamento de projetos e arquivos
- Controle de acesso e permissões
- Interface de colaboração em tempo real
- Orquestração de análises de IA
- Cache e otimização de assets

### O Que Está Fora do Sistema

❌ **Não é nossa responsabilidade**:
- Autenticação de usuários (OAuth Provider)
- Armazenamento de arquivos raw (Object Storage)
- Processamento pesado de ML (AI/ML Service)
- Distribuição de assets (CDN)
- Captura de dados LiDAR (Hardware externo)

**Fundamentação**: Focar em experiência de visualização e UX, delegar infraestrutura para serviços especializados.

---

## Riscos e Mitigação

| Dependência Externa | Risco | Probabilidade | Impacto | Mitigação |
|---------------------|-------|---------------|---------|-----------|
| WebGL/WebGPU indisponível | Browser incompatível | Baixa | Crítico | Detecção + fallback + mensagem clara |
| Storage indisponível | Não pode carregar modelos | Baixa | Alto | CDN cache, IndexedDB local |
| AI Service lento/indisponível | Análises não funcionam | Média | Médio | Filas, timeout longo, visualização sem IA |
| WebSocket desconectado | Colaboração interrompida | Média | Baixo | Reconexão automática, estado local |

---

## Histórico de Mudanças

| Versão | Data | Autor | Mudanças |
|--------|------|-------|----------|
| 1.0.0 | 2025-12-19 | Founding Engineer | Versão inicial |

---

**Anterior**: [02. Restrições](../02_constraints/002_constraints.md) | **Próximo**: [04. Estratégia de Solução](../04_solution/004_solution-strategy.md)
