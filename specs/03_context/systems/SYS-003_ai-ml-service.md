# SYS-003: Serviço de AI/ML

**ID**: SYS-003
**Slug**: ai-ml-service
**Status**: 🟢 Aprovado
**Última Atualização**: 2025-12-19

---

## Identificação

| Campo | Valor |
|-------|-------|
| **Nome** | Serviço de AI/ML |
| **Tipo** | API de Processamento |
| **Provedor** | Interno ou terceiro (AWS SageMaker, GCP Vertex AI) |
| **Categoria** | Processamento / Análise |
| **Nível de Dependência** | 🟡 Médio |

---

## Descrição

Serviço de processamento de inteligência artificial e machine learning responsável por análises espaciais avançadas, classificação automática de nuvens de pontos e detecção de elementos estruturais. O serviço pode ser implantado internamente ou utilizar provedores de ML como AWS SageMaker ou GCP Vertex AI.

Principais capacidades:
- **Classificação de Pontos**: Ground, vegetation, building, noise
- **Detecção de Elementos**: Paredes, pisos, tetos, portas, janelas
- **Análise Dimensional**: Medições automáticas, volumes, áreas
- **Detecção de Anomalias**: Desvios, defeitos, inconsistências

---

## Integração

### Protocolo

- **Tipo**: HTTPS/REST ou gRPC
- **Formato**: JSON (metadados) + Binary (dados de pontos)
- **Autenticação**: API Key ou JWT (service-to-service)

### Endpoints

```
POST /api/ml/classify          # Classificar point cloud
POST /api/ml/detect-elements   # Detectar elementos estruturais
POST /api/ml/analyze           # Análise dimensional
GET  /api/ml/jobs/{id}/status  # Status do processamento
GET  /api/ml/jobs/{id}/result  # Resultado da análise
DELETE /api/ml/jobs/{id}       # Cancelar job
```

### Exemplo de Requisição

```typescript
// Solicitar classificação de point cloud
const response = await fetch('/api/ml/classify', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${serviceToken}`
  },
  body: JSON.stringify({
    pointCloudId: 'pc_abc123',
    model: 'ground-classification-v2',
    parameters: {
      minPoints: 100,
      groundAngleThreshold: 15,
      maxBuildingHeight: 100
    },
    callbackUrl: 'https://api.structure-os.com/webhooks/ml'
  })
});

// Resposta
{
  "jobId": "job_xyz789",
  "status": "queued",
  "estimatedTime": 300,  // segundos
  "createdAt": "2025-12-19T10:30:00Z"
}
```

---

## Dados Trocados

### Input (Structure-OS → AI/ML Service)

| Dado | Formato | Volume | Frequência |
|------|---------|--------|------------|
| Subconjunto de pontos | Binary (Float32 XYZ + attributes) | 10MB - 1GB | Por job |
| Parâmetros do modelo | JSON | < 10KB | Por job |
| Metadados (bounds, CRS) | JSON | < 10KB | Por job |

### Output (AI/ML Service → Structure-OS)

| Dado | Formato | Volume | Frequência |
|------|---------|--------|------------|
| Classificações | Binary (UInt8 per point) | 1-100MB | Por job |
| Detecções (bounding boxes) | JSON | < 1MB | Por job |
| Métricas/estatísticas | JSON | < 100KB | Por job |
| Confidence scores | Float32 array | 1-100MB | Por job |

---

## Modelos Disponíveis

### Classificação de Terreno

| Modelo | Descrição | Acurácia | Tempo |
|--------|-----------|----------|-------|
| `ground-v1` | Classificação básica ground/non-ground | 92% | 30s/10M pontos |
| `ground-v2` | Classificação avançada com steep terrain | 96% | 60s/10M pontos |

### Classificação Multi-classe

| Modelo | Classes | Acurácia | Tempo |
|--------|---------|----------|-------|
| `multiclass-v1` | Ground, Vegetation, Building, Noise | 88% | 90s/10M pontos |
| `multiclass-v2` | + Water, Bridge, Powerline | 85% | 120s/10M pontos |

### Detecção de Elementos (BIM)

| Modelo | Elementos | Acurácia | Tempo |
|--------|-----------|----------|-------|
| `building-elements-v1` | Walls, Floors, Ceilings | 82% | 180s/10M pontos |
| `mep-detection-v1` | Pipes, Ducts, Conduits | 75% | 240s/10M pontos |

---

## Arquitetura

### Opção 1: Serviço Próprio

```
Structure-OS API → Queue (SQS/Redis) → ML Workers (GPU) → Storage
                                              ↓
                                      Model Registry (S3)
```

### Opção 2: AWS SageMaker

```
Structure-OS API → SageMaker Endpoint → Inference Container
                                              ↓
                                      Model Artifacts (S3)
```

### Opção 3: Híbrido

- Modelos leves: Inference no browser (TensorFlow.js)
- Modelos pesados: Server-side (SageMaker/Vertex)

---

## SLA e Performance

| Métrica | SLA | Típico |
|---------|-----|--------|
| Uptime | 99% | 99.5% |
| Latência (enqueue) | < 1s | 200ms |
| Tempo de processamento | Varia por modelo | Ver tabela de modelos |
| Retry automático | 3 tentativas | Backoff exponencial |
| Timeout máximo | 1 hora | - |

---

## Estratégia de Fallback

```typescript
async function classifyPointCloud(pointCloudId: string): Promise<ClassificationResult> {
  try {
    // 1. Tentar serviço de ML primário
    return await mlService.classify(pointCloudId);
  } catch (error) {
    if (error instanceof ServiceUnavailableError) {
      // 2. Enfileirar para processamento posterior
      await jobQueue.enqueue({
        type: 'classify',
        pointCloudId,
        retryAt: Date.now() + 5 * 60 * 1000  // 5 minutos
      });

      // 3. Retornar status pendente
      return {
        status: 'queued',
        message: 'Processamento agendado. Você será notificado quando concluir.'
      };
    }
    throw error;
  }
}
```

### Degradação Graciosa

| Cenário | Comportamento |
|---------|---------------|
| ML Service offline | Visualização funciona, análise indisponível |
| Timeout de processamento | Job reenfileirado automaticamente |
| Modelo não disponível | Fallback para modelo anterior (v1) |
| Erro de classificação | Exibir pontos sem classificação |

---

## Custos

### Estimativa (AWS SageMaker)

| Recurso | Custo | Volume Típico |
|---------|-------|---------------|
| Inference (ml.g4dn.xlarge) | $0.526/hora | 100 horas/mês |
| Storage (S3) | $0.023/GB/mês | 100GB |
| Data Transfer | $0.09/GB | 500GB |
| **Total Estimado** | ~$100-200/mês | Startup phase |

---

## Monitoramento

### Métricas

- Job completion rate
- Average processing time por modelo
- Error rate por tipo de erro
- Queue depth
- GPU utilization

### Alertas

| Alerta | Condição | Ação |
|--------|----------|------|
| Alta latência | > 2x tempo esperado | Investigar, escalar |
| Alta taxa de erro | > 5% em 1h | Rollback modelo, investigar |
| Fila crescendo | > 100 jobs pendentes | Escalar workers |

---

## Referências

- [AWS SageMaker Documentation](https://docs.aws.amazon.com/sagemaker/)
- [GCP Vertex AI](https://cloud.google.com/vertex-ai)
- [PointNet++ Paper](https://arxiv.org/abs/1706.02413)
- [LAS Classification Codes](https://www.asprs.org/wp-content/uploads/2019/07/LAS_1_4_r15.pdf)

---

## Histórico de Mudanças

| Versão | Data | Autor | Mudanças |
|--------|------|-------|----------|
| 1.0.0 | 2025-12-19 | Founding Engineer | Versão inicial |

---

**Voltar**: [003_context-and-scope.md](../003_context-and-scope.md)
