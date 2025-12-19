# SYS-001: WebGL/WebGPU Browser APIs

**ID**: SYS-001
**Slug**: webgl-webgpu
**Status**: 🟢 Aprovado
**Última Atualização**: 2025-12-19

---

## Identificação

| Campo | Valor |
|-------|-------|
| **Nome** | WebGL/WebGPU Browser APIs |
| **Tipo** | API Nativa do Navegador |
| **Provedor** | W3C / Khronos Group / Browser Vendors |
| **Categoria** | Renderização Gráfica |
| **Nível de Dependência** | 🔴 Crítico |

---

## Descrição

APIs nativas do navegador para renderização gráfica 3D de alta performance. O Structure-OS utiliza Three.js e React Three Fiber como abstração sobre essas APIs para renderizar modelos 3D e nuvens de pontos com performance de desktop nativa.

**WebGL 2.0** é a API principal, baseada em OpenGL ES 3.0, com suporte universal em navegadores modernos. **WebGPU** é a API de próxima geração, baseada em Vulkan/Metal/D3D12, oferecendo performance superior e compute shaders.

---

## Integração

### Protocolo

- **Tipo**: API JavaScript nativa
- **Formato**: Chamadas de função síncronas e assíncronas
- **Autenticação**: N/A (API do browser)

### Inicialização

```typescript
// WebGL 2.0
const canvas = document.createElement('canvas');
const gl = canvas.getContext('webgl2');

// WebGPU (quando disponível)
const adapter = await navigator.gpu.requestAdapter();
const device = await adapter.requestDevice();
```

### Abstração Utilizada

```typescript
// Three.js / React Three Fiber
import { Canvas } from '@react-three/fiber';
import { WebGPURenderer } from 'three/webgpu';

// Detecção automática de renderer
const renderer = navigator.gpu
  ? new WebGPURenderer()
  : new WebGLRenderer();
```

---

## Dados Trocados

### Input (Structure-OS → API)

| Dado | Formato | Volume | Frequência |
|------|---------|--------|------------|
| Geometria (vértices) | Float32Array | 10MB-500MB | Por modelo |
| Texturas | ImageBitmap/ArrayBuffer | 1MB-50MB | Por material |
| Shaders | GLSL/WGSL strings | < 100KB | Inicialização |
| Uniforms (câmera, luz) | Float32Array | < 1KB | Por frame |
| Draw calls | Comandos GPU | 100-10000 | Por frame |

### Output (API → Structure-OS)

| Dado | Formato | Frequência |
|------|---------|------------|
| Frame renderizado | Canvas pixels | 60fps |
| GPU timing | Performance metrics | Por frame |
| Erros/warnings | Console messages | Sob demanda |

---

## Compatibilidade

### WebGL 2.0

| Navegador | Suporte | Notas |
|-----------|---------|-------|
| Chrome 56+ | ✅ 100% | Referência |
| Firefox 51+ | ✅ 100% | - |
| Safari 15+ | ✅ 100% | - |
| Edge 79+ | ✅ 100% | Chromium-based |

### WebGPU

| Navegador | Suporte | Notas |
|-----------|---------|-------|
| Chrome 113+ | ✅ Estável | Flag desabilitada por padrão em alguns |
| Firefox | 🟡 Nightly | Em desenvolvimento |
| Safari 17+ | ✅ Estável | macOS/iOS |
| Edge 113+ | ✅ Estável | Chromium-based |

---

## Limites e Restrições

### WebGL 2.0

| Recurso | Limite Típico |
|---------|---------------|
| Max Texture Size | 16384 x 16384 |
| Max Vertex Uniforms | 1024 |
| Max Fragment Uniforms | 1024 |
| Max Draw Buffers | 8 |
| Max VRAM | Varia por GPU (2-16GB) |

### WebGPU

| Recurso | Limite Típico |
|---------|---------------|
| Max Texture Size | 16384 x 16384 |
| Max Buffer Size | 2GB+ |
| Max Compute Workgroup Size | 256 |
| Compute Shaders | ✅ Suportado |

---

## Estratégia de Fallback

```typescript
function initRenderer(): Renderer {
  // 1. Tentar WebGPU (melhor performance)
  if (navigator.gpu) {
    try {
      return new WebGPURenderer();
    } catch (e) {
      console.warn('WebGPU falhou, tentando WebGL 2.0');
    }
  }

  // 2. Fallback para WebGL 2.0
  const gl = canvas.getContext('webgl2');
  if (gl) {
    return new WebGLRenderer({ context: gl });
  }

  // 3. Fallback para WebGL 1.0 (legacy)
  const gl1 = canvas.getContext('webgl');
  if (gl1) {
    console.warn('Usando WebGL 1.0 - performance reduzida');
    return new WebGLRenderer({ context: gl1 });
  }

  // 4. Erro - navegador incompatível
  throw new BrowserNotSupportedError(
    'Seu navegador não suporta WebGL. Atualize para Chrome, Firefox ou Safari.'
  );
}
```

---

## Métricas de Performance

| Métrica | Meta | Medição |
|---------|------|---------|
| Frame Rate | 60fps | requestAnimationFrame timing |
| Frame Time | < 16.67ms | GPU timing queries |
| Draw Calls | < 1000/frame | Renderer stats |
| Triangles | < 10M visíveis | LOD system |
| VRAM Usage | < 4GB | Estimativa por buffers |

---

## Monitoramento

### Detecção de Problemas

```typescript
// Detectar context lost
canvas.addEventListener('webglcontextlost', (event) => {
  event.preventDefault();
  analytics.track('webgl_context_lost');
  showRecoveryMessage();
});

canvas.addEventListener('webglcontextrestored', () => {
  reinitializeRenderer();
});
```

### Telemetria

- GPU vendor/model (via WEBGL_debug_renderer_info)
- WebGL version
- Available extensions
- Frame rate médio
- Context lost events

---

## Dependências

| Sistema | Relação |
|---------|---------|
| Three.js | Abstração de alto nível |
| React Three Fiber | Integração React |
| @react-three/drei | Helpers e componentes |
| postprocessing | Efeitos pós-processamento |

---

## Referências

- [WebGL 2.0 Specification](https://www.khronos.org/registry/webgl/specs/latest/2.0/)
- [WebGPU Specification](https://www.w3.org/TR/webgpu/)
- [Three.js Documentation](https://threejs.org/docs/)
- [Can I Use - WebGL 2](https://caniuse.com/webgl2)
- [Can I Use - WebGPU](https://caniuse.com/webgpu)

---

## Histórico de Mudanças

| Versão | Data | Autor | Mudanças |
|--------|------|-------|----------|
| 1.0.0 | 2025-12-19 | Founding Engineer | Versão inicial |

---

**Voltar**: [003_context-and-scope.md](../003_context-and-scope.md)
