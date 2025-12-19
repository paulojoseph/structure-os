# 12. Glossário

**ID**: ARC42-12
**Status**: 🟢 Aprovado
**Última Atualização**: 2025-12-19

---

## Termos de Negócio

### AEC
**Architecture, Engineering, Construction** - Setor econômico que engloba arquitetura, engenharia civil e construção. O Structure-OS é uma plataforma voltada para profissionais deste setor.

### BIM
**Building Information Modeling** - Processo de criação e gerenciamento de informações digitais sobre um projeto de construção. Inclui modelos 3D com dados associados (materiais, custos, cronograma).

### CAD
**Computer-Aided Design** - Software para criação de desenhos técnicos e modelos 2D/3D. Exemplos: AutoCAD, SolidWorks.

### Classificação
Processo de atribuir uma categoria (classe) a cada ponto de uma nuvem de pontos. Classes comuns: terreno, vegetação, edificação, ruído.

### LiDAR
**Light Detection and Ranging** - Tecnologia de sensoriamento remoto que usa pulsos de laser para medir distâncias e gerar modelos 3D precisos de ambientes.

### LOD
**Level of Detail** - Técnica de renderização que ajusta a complexidade de um modelo 3D baseado na distância do observador. Pontos/polígonos distantes são simplificados.

### Nuvem de Pontos
**Point Cloud** - Conjunto de pontos no espaço 3D, cada um com coordenadas X, Y, Z e atributos opcionais (cor, intensidade). Gerado por scanners LiDAR ou fotogrametria.

### Projeto
Unidade organizacional no Structure-OS que agrupa modelos, nuvens de pontos, anotações e colaboradores relacionados a um empreendimento.

### Scan
Levantamento realizado com scanner LiDAR, resultando em uma nuvem de pontos que representa o ambiente físico capturado.

### Viewport
Janela de visualização 3D onde o usuário interage com modelos e nuvens de pontos. Suporta navegação orbital, pan e zoom.

---

## Termos Técnicos

### Canvas
Elemento HTML `<canvas>` usado como superfície de desenho para WebGL/WebGPU renderizar gráficos 3D.

### Draw Call
Comando enviado à GPU para renderizar um conjunto de geometria. Minimizar draw calls é crítico para performance.

### Frame Rate
**FPS (Frames Per Second)** - Número de frames renderizados por segundo. Meta do Structure-OS: 60fps.

### glTF / GLB
**GL Transmission Format** - Formato padrão para transmissão de modelos 3D na web. GLB é a versão binária compactada.

### GPU
**Graphics Processing Unit** - Processador especializado em cálculos gráficos paralelos. Essencial para renderização 3D.

### Idempotência
Propriedade de uma operação que pode ser executada múltiplas vezes com o mesmo resultado. Importante para APIs resilientes.

### JWT
**JSON Web Token** - Token de autenticação stateless que contém claims codificados. Usado para autenticação de API.

### OAuth 2.0
Protocolo de autorização que permite acesso delegado a recursos sem compartilhar credenciais.

### PBR
**Physically Based Rendering** - Técnica de renderização que simula a interação da luz com materiais de forma fisicamente realista.

### R3F
**React Three Fiber** - Biblioteca React para Three.js que permite criar cenas 3D usando JSX e hooks.

### REST
**Representational State Transfer** - Estilo arquitetural para APIs web baseado em recursos e métodos HTTP.

### Shader
Programa executado na GPU para calcular cores e efeitos visuais. Tipos: Vertex Shader, Fragment Shader, Compute Shader.

### Three.js
Biblioteca JavaScript para renderização 3D usando WebGL. Abstrai a complexidade de baixo nível da API WebGL.

### VRAM
**Video RAM** - Memória dedicada da GPU. Texturas e buffers de geometria são armazenados aqui.

### WebGL
**Web Graphics Library** - API JavaScript para renderização 3D no browser, baseada em OpenGL ES.

### WebGPU
API de próxima geração para gráficos e computação no browser. Baseada em Vulkan/Metal/D3D12, oferece melhor performance que WebGL.

### WebSocket
Protocolo de comunicação bidirecional sobre TCP. Usado para colaboração em tempo real no Structure-OS.

---

## Formatos de Arquivo

### E57
Formato padrão ASTM para armazenamento de nuvens de pontos e imagens 3D. Suporta múltiplos scans.

### IFC
**Industry Foundation Classes** - Formato aberto para troca de dados BIM entre softwares diferentes.

### LAS
**LASer file format** - Formato binário padrão ASPRS para armazenamento de nuvens de pontos LiDAR.

### LAZ
Versão comprimida do formato LAS usando algoritmo LASzip. Reduz tamanho em 70-90%.

### PLY
**Polygon File Format** - Formato para armazenamento de dados 3D incluindo meshes e nuvens de pontos.

---

## Abreviações

| Abreviação | Significado |
|------------|-------------|
| **AEC** | Architecture, Engineering, Construction |
| **API** | Application Programming Interface |
| **BIM** | Building Information Modeling |
| **CAD** | Computer-Aided Design |
| **CDN** | Content Delivery Network |
| **CRS** | Coordinate Reference System |
| **DDD** | Domain-Driven Design |
| **FPS** | Frames Per Second |
| **GIS** | Geographic Information System |
| **GLSL** | OpenGL Shading Language |
| **GPU** | Graphics Processing Unit |
| **HTTP** | Hypertext Transfer Protocol |
| **JWT** | JSON Web Token |
| **LiDAR** | Light Detection and Ranging |
| **LOD** | Level of Detail |
| **MFA** | Multi-Factor Authentication |
| **ML** | Machine Learning |
| **MVP** | Minimum Viable Product |
| **NPS** | Net Promoter Score |
| **PBR** | Physically Based Rendering |
| **R3F** | React Three Fiber |
| **RBAC** | Role-Based Access Control |
| **REST** | Representational State Transfer |
| **RTO** | Recovery Time Objective |
| **RPO** | Recovery Point Objective |
| **SLA** | Service Level Agreement |
| **SRP** | Single Responsibility Principle |
| **SSO** | Single Sign-On |
| **TLS** | Transport Layer Security |
| **UI** | User Interface |
| **UX** | User Experience |
| **VRAM** | Video Random Access Memory |
| **WGSL** | WebGPU Shading Language |
| **WSS** | WebSocket Secure |

---

## Papéis

| Papel | Descrição |
|-------|-----------|
| **Founding Engineer** | Engenheiro fundador responsável pela arquitetura técnica |
| **Engenheiro AEC** | Profissional de arquitetura/engenharia/construção que usa a plataforma |
| **Analista Espacial** | Especialista em processamento de dados LiDAR e GIS |
| **Administrador** | Responsável pela gestão de projetos e permissões |
| **Viewer** | Usuário com permissão apenas de visualização |
| **Editor** | Usuário com permissão de visualização e anotação |
| **Owner** | Proprietário do projeto com acesso total |

---

## Classificações LiDAR (ASPRS)

| Código | Classe | Descrição |
|--------|--------|-----------|
| 0 | Never Classified | Nunca classificado |
| 1 | Unassigned | Não atribuído |
| 2 | Ground | Terreno |
| 3 | Low Vegetation | Vegetação baixa |
| 4 | Medium Vegetation | Vegetação média |
| 5 | High Vegetation | Vegetação alta |
| 6 | Building | Edificação |
| 7 | Low Point (Noise) | Ruído |
| 9 | Water | Água |
| 10 | Rail | Ferrovia |
| 11 | Road Surface | Superfície de estrada |
| 17 | Bridge Deck | Tabuleiro de ponte |
| 18 | High Noise | Ruído alto |

---

## Histórico de Mudanças

| Versão | Data | Autor | Mudanças |
|--------|------|-------|----------|
| 1.0.0 | 2025-12-19 | Founding Engineer | Versão inicial |

---

**Anterior**: [11. Riscos e Débitos Técnicos](../11_risks/011_risks.md)
