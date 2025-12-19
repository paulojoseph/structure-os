# Tech Stack & Constraints

> Definições de tecnologia e restrições para o projeto Structure-OS.

---

## Core Framework

| Tecnologia | Versão | Notas |
|------------|--------|-------|
| **Next.js** | 16.1.0 | ✅ CVE-2025-66478 patched (≥16.0.7) |
| **React** | 19.x (ou stable compatível) | Concurrent features habilitadas |
| **TypeScript** | 5.x | `"strict": true` obrigatório |
| **Tailwind CSS** | 4.x | Utility-first styling |

> [!NOTE]
> Next.js 16.1.0 instalado — CVE-2025-66478 mitigado (patch em todas as versões ≥16.0.7).

---

## 3D Engine Stack

| Biblioteca | Versão | Propósito |
|------------|--------|-----------|
| **Three.js** | Latest stable | Core WebGL rendering engine |
| **React-Three-Fiber** | ^9.x | React reconciler para Three.js |
| **Drei** | ^10.x | Helpers e abstrações para R3F |

---

## State Management

| Biblioteca | Uso | Justificativa |
|------------|-----|---------------|
| **Zustand** | Feature-scoped stores | Performance crítica para 3D (minimal re-renders) |

---

## Performance Constraints

| Requisito | Target |
|-----------|--------|
| Frame Rate | 60fps minimum durante interação |
| Point Cloud Size | Até 10M pontos renderizáveis |
| Initial Load | < 3s para demo mode |
| UI Thread | Isolada do 3D render loop |

---

## Security Requirements

1. **CVE-2025-66478**: Mitigado via Next.js 15.5.7+
2. **Dependency Audit**: `npm audit` em cada PR
3. **CSP Headers**: Configurados para WebGL compatibility
