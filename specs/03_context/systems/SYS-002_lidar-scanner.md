# SYS-002: LiDAR Scanner / Fonte de Dados

**ID**: SYS-002
**Slug**: lidar-scanner
**Status**: 🟢 Aprovado
**Última Atualização**: 2025-12-19

---

## Identificação

| Campo | Valor |
|-------|-------|
| **Nome** | LiDAR Scanner / Fonte de Dados |
| **Tipo** | Dispositivo Externo / Sistema Offline |
| **Provedor** | Diversos (Leica, FARO, Trimble, Riegl, etc.) |
| **Categoria** | Captura de Dados |
| **Nível de Dependência** | 🟢 Baixo (dados offline) |

---

## Descrição

Equipamentos de escaneamento LiDAR (Light Detection and Ranging) que capturam nuvens de pontos 3D de ambientes reais. Esses dispositivos são externos ao Structure-OS e geram arquivos que são posteriormente importados para a plataforma. A integração é unidirecional via upload de arquivos.

Os scanners LiDAR mais comuns no setor AEC incluem:
- **Terrestrial (TLS)**: Leica RTC360, FARO Focus, Trimble X7
- **Mobile (MLS)**: Leica BLK2GO, GeoSLAM ZEB Horizon
- **Aerial (ALS)**: Drones com sensores LiDAR

---

## Integração

### Protocolo

- **Tipo**: Upload de arquivos via HTTP/HTTPS
- **Método**: Multipart form-data (chunked upload)
- **Formato**: Arquivos binários LAS/LAZ

### Fluxo de Dados

```
Scanner LiDAR → Software do Scanner → Arquivo LAS/LAZ → Structure-OS Upload
     │                   │                    │                  │
     │   (Captura)       │   (Pós-proc)       │   (Manual)       │
     ↓                   ↓                    ↓                  ↓
  Hardware          Proprietário        Arquivo Local      HTTP Multipart
```

### Integração (Unidirecional)

```typescript
// Upload de arquivo LAS/LAZ
const formData = new FormData();
formData.append('file', lasFile);
formData.append('projectId', projectId);

const response = await fetch('/api/pointclouds/upload', {
  method: 'POST',
  body: formData,
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

---

## Dados Trocados

### Input (Scanner → Structure-OS via Upload)

| Formato | Extensão | Compressão | Tamanho Típico |
|---------|----------|------------|----------------|
| LAS 1.4 | .las | Nenhuma | 100MB - 10GB |
| LAZ | .laz | LASzip | 10MB - 1GB |
| E57 | .e57 | Interno | 100MB - 5GB |

### Estrutura do Arquivo LAS

| Campo | Tipo | Descrição |
|-------|------|-----------|
| X, Y, Z | Float64 | Coordenadas 3D |
| Intensity | UInt16 | Intensidade do retorno |
| Return Number | UInt8 | Número do retorno (1-5) |
| Classification | UInt8 | Classe do ponto (ground, vegetation, etc.) |
| RGB | UInt16 x 3 | Cor (opcional) |
| GPS Time | Float64 | Timestamp (opcional) |

### Output (Structure-OS → Scanner)

Não aplicável - integração unidirecional.

---

## Formatos Suportados

### Prioritários (MVP)

| Formato | Versão | Status | Notas |
|---------|--------|--------|-------|
| LAS | 1.2, 1.4 | ✅ Suportado | Formato padrão ASPRS |
| LAZ | 1.2, 1.4 | ✅ Suportado | Compressão LASzip |

### Futuros

| Formato | Versão | Status | Notas |
|---------|--------|--------|-------|
| E57 | 1.0 | 🟡 Planejado | Standard ASTM |
| PLY | - | 🟡 Planejado | Meshes e point clouds |
| PTS/PTX | - | 🟡 Planejado | Leica legacy |

---

## Limites e Restrições

### Tamanho de Arquivo

| Limite | Valor | Motivo |
|--------|-------|--------|
| Upload máximo | 10GB | Timeout HTTP / UX |
| Pontos por arquivo | 1 bilhão | Performance de processamento |
| Upload concorrente | 3 arquivos | Largura de banda |

### Sistemas de Coordenadas

| Sistema | Suporte |
|---------|---------|
| WGS84 | ✅ |
| UTM zones | ✅ |
| Local coordinates | ✅ |
| State Plane (US) | ✅ |

---

## Processamento Server-Side

Após upload, o Structure-OS processa o arquivo:

```typescript
// Pipeline de processamento
async function processPointCloud(fileId: string): Promise<void> {
  // 1. Validar formato e integridade
  await validateLASFile(fileId);

  // 2. Extrair metadados (bounds, CRS, density)
  const metadata = await extractMetadata(fileId);

  // 3. Converter para formato otimizado (Potree/3D Tiles)
  await convertToTiles(fileId, metadata);

  // 4. Gerar LOD hierarchy
  await generateLOD(fileId);

  // 5. Indexar para busca espacial
  await spatialIndex(fileId, metadata.bounds);
}
```

---

## Compatibilidade com Scanners

### Testados

| Fabricante | Modelos | Formato | Status |
|------------|---------|---------|--------|
| Leica | RTC360, BLK360 | LAS/LAZ | ✅ Testado |
| FARO | Focus S/M | LAS/LAZ | ✅ Testado |
| Trimble | X7, TX8 | LAS/LAZ | ✅ Testado |
| GeoSLAM | ZEB Horizon | LAS/LAZ | ✅ Testado |

### Não Testados (Deve Funcionar)

| Fabricante | Modelos | Formato |
|------------|---------|---------|
| Riegl | VZ-400i | LAS |
| Topcon | GLS-2000 | LAS |
| Z+F | IMAGER 5016 | LAS/E57 |

---

## Estratégia de Fallback

| Cenário | Ação |
|---------|------|
| Formato não suportado | Mensagem clara + sugestão de conversão |
| Arquivo corrompido | Validação + mensagem de erro específica |
| Arquivo muito grande | Sugestão de split ou compressão LAZ |
| CRS desconhecido | Solicitar especificação manual |

---

## Métricas

| Métrica | Meta | Medição |
|---------|------|---------|
| Upload Speed | > 50MB/s | Taxa sustentada |
| Processing Time | < 1min/100MB | Tempo de conversão |
| Format Support | 100% LAS/LAZ | Arquivos válidos aceitos |
| Data Integrity | 100% | Zero perda de pontos |

---

## Referências

- [ASPRS LAS Specification](https://www.asprs.org/divisions-committees/lidar-division/laser-las-file-format-exchange-activities)
- [LASzip Compression](https://laszip.org/)
- [E57 Standard](http://www.libe57.org/)
- [Potree Format](https://github.com/potree/potree)

---

## Histórico de Mudanças

| Versão | Data | Autor | Mudanças |
|--------|------|-------|----------|
| 1.0.0 | 2025-12-19 | Founding Engineer | Versão inicial |

---

**Voltar**: [003_context-and-scope.md](../003_context-and-scope.md)
