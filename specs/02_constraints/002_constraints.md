# 02. Restrições de Arquitetura

**ID**: ARC42-02
**Status**: 🟢 Aprovado
**Última Atualização**: 2025-12-19

---

## Visão Geral

Este capítulo documenta as restrições que limitam a liberdade nas decisões arquiteturais do Structure-OS. Restrições são requisitos imutáveis que devem ser satisfeitos, com ênfase especial em **segurança** e **performance**.

---

## Restrições de Segurança (Críticas)

### RS-001: Mitigação de CVE-2025-66478 (React Server Components RCE)

**Categoria**: Segurança Crítica

**Severidade**: 🔴 CVSS 10.0 (Crítica)

**Restrição**: O projeto DEVE utilizar versões do Next.js que contenham o patch para CVE-2025-66478.

**Versões Aceitas**:
| Branch | Versão Mínima | Status |
|--------|---------------|--------|
| 15.0.x | ≥15.0.5 | ✅ Patched |
| 15.1.x | ≥15.1.9 | ✅ Patched |
| 15.5.x | ≥15.5.7 | ✅ Patched (Recomendada) |
| 16.0.x | ≥16.0.7 | ✅ Patched |

**Versão Escolhida**: `Next.js 15.5.7`

**Razão**:
- Vulnerabilidade RCE (Remote Code Execution) em React Server Components
- Atacantes podem executar código arbitrário no servidor via payloads maliciosos em RSC
- Impacto: Comprometimento total do servidor

**Verificação Obrigatória**:
```bash
# Verificar versão do Next.js
npm list next

# Deve retornar: next@15.5.7 ou superior
```

**Impacto**:
- ✅ Proteção contra execução remota de código
- ✅ Conformidade com políticas de segurança
- ❌ Requer verificação de compatibilidade com bibliotecas 3D

**Mitigação Adicional**:
- Implementar CSP (Content Security Policy) rigorosa
- Sanitizar todas as props passadas a Server Components
- Monitorar logs de segurança para tentativas de exploração

---

### RS-002: Rotação de Secrets em Ambientes Reutilizados

**Categoria**: Segurança

**Restrição**: Secrets DEVEM ser rotacionados ao reutilizar ambientes ou ao compartilhar configurações entre projetos.

**Razão**:
- Prevenir vazamento de credenciais entre ambientes
- Minimizar blast radius em caso de comprometimento
- Conformidade com princípio de least privilege

**Secrets que DEVEM ser únicos por ambiente**:
| Secret | Rotação | Armazenamento |
|--------|---------|---------------|
| `NEXTAUTH_SECRET` | Por deploy | Vercel Env / AWS Secrets Manager |
| `DATABASE_URL` | Por ambiente | Encrypted env vars |
| `API_KEYS` (externos) | Por ambiente | Secrets Manager |
| `JWT_SECRET` | Por ambiente | Secrets Manager |

**Verificação**:
```bash
# Nunca commitar secrets
git secrets --scan

# Verificar se .env está no .gitignore
grep ".env" .gitignore
```

---

### RS-003: Content Security Policy (CSP)

**Categoria**: Segurança

**Restrição**: Headers CSP DEVEM ser configurados para prevenir XSS e injection attacks.

**Configuração Mínima**:
```typescript
// next.config.ts
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: `
      default-src 'self';
      script-src 'self' 'unsafe-eval';
      style-src 'self' 'unsafe-inline';
      img-src 'self' data: blob:;
      font-src 'self';
      connect-src 'self' https://*.vercel.app;
      worker-src 'self' blob:;
    `.replace(/\n/g, '')
  }
];
```

**Nota**: `'unsafe-eval'` é necessário para Three.js/WebGL shader compilation.

---

## Restrições Técnicas

### RT-001: Next.js 15.5.7+ com App Router

**Categoria**: Framework

**Restrição**: Frontend DEVE usar Next.js 15.5.7 ou superior com App Router.

**Razão**:
- Patch de segurança CVE-2025-66478
- React Server Components para performance
- Streaming SSR para carregamento progressivo
- Compatibilidade com React 19

**Impacto**:
- ✅ SSR/SSG para SEO e performance
- ✅ Server Components reduzem bundle size
- ✅ Turbopack para dev experience
- ❌ Curva de aprendizado App Router

**Versões Relacionadas**:
```json
{
  "next": "15.5.7",
  "react": "^19.0.0",
  "react-dom": "^19.0.0"
}
```

---

### RT-002: TypeScript Strict Mode Obrigatório

**Categoria**: Linguagem

**Restrição**: Todo código DEVE usar TypeScript com strict mode habilitado.

**Razão**:
- Type safety é requisito de qualidade não-negociável
- Prevenir erros de runtime por tipagem incorreta
- Melhor DX com IntelliSense e autocomplete

**Configuração Obrigatória**:
```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitOverride": true,
    "exactOptionalPropertyTypes": true
  }
}
```

**Impacto**:
- ✅ Zero erros de tipo em runtime
- ✅ Refatoração segura
- ❌ Verbosidade adicional em tipos complexos

---

### RT-003: Zero Hydration Mismatch Errors

**Categoria**: Performance/Estabilidade

**Restrição**: A aplicação NÃO DEVE apresentar erros de hydration mismatch em produção.

**Razão**:
- Hydration mismatches causam re-renders desnecessários
- Impactam performance e UX
- Indicam problemas de arquitetura SSR/Client

**Estratégias Obrigatórias**:
```typescript
// 1. Usar 'use client' explicitamente para componentes client-only
'use client';

// 2. Usar useEffect para lógica client-only
const [mounted, setMounted] = useState(false);
useEffect(() => setMounted(true), []);

// 3. Usar Suspense para lazy loading
<Suspense fallback={<Loading />}>
  <ClientComponent />
</Suspense>

// 4. Usar dynamic imports para componentes 3D
const Scene = dynamic(() => import('./Scene'), { ssr: false });
```

**Verificação**:
- Console do navegador livre de warnings de hydration
- Testes automatizados validam ausência de mismatches

---

### RT-004: Three.js/R3F com Performance 60fps

**Categoria**: 3D Engine

**Restrição**: Engine 3D DEVE manter 60fps em condições normais de uso.

**Stack 3D**:
```json
{
  "@react-three/fiber": "^8.15.0",
  "@react-three/drei": "^9.88.0",
  "three": "^0.160.0"
}
```

**Razão**:
- React Three Fiber é a abstração padrão para Three.js em React
- Drei fornece helpers essenciais (OrbitControls, Loaders)
- Three.js é a biblioteca 3D mais madura para web

**Restrições de Performance**:
| Métrica | Meta | Crítico |
|---------|------|---------|
| Frame Rate | ≥60fps | ≥30fps |
| Frame Time | ≤16.67ms | ≤33ms |
| Draw Calls | ≤1000/frame | ≤2000/frame |
| Triangles Visíveis | ≤5M | ≤10M |

**Impacto**:
- ✅ Renderização declarativa com React
- ✅ Integração natural com estado React
- ❌ Overhead vs Three.js vanilla (mínimo)

---

### RT-005: Zustand para State Management

**Categoria**: State Management

**Restrição**: Estado global DEVE usar Zustand, especialmente para estado 3D transiente.

**Razão**:
- Updates de estado 3D (câmera, seleção) não devem causar re-renders
- Zustand permite updates fora do ciclo React
- Menor boilerplate que Redux

**Padrão Obrigatório**:
```typescript
// stores/scene.store.ts
import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

interface SceneState {
  cameraPosition: [number, number, number];
  selectedObjectId: string | null;
  setCameraPosition: (pos: [number, number, number]) => void;
}

export const useSceneStore = create<SceneState>()(
  subscribeWithSelector((set) => ({
    cameraPosition: [0, 5, 10],
    selectedObjectId: null,
    setCameraPosition: (pos) => set({ cameraPosition: pos }),
  }))
);

// Uso em componente 3D (sem re-render React)
const cameraPosition = useSceneStore.getState().cameraPosition;
```

---

### RT-006: Tailwind CSS com Design Tokens

**Categoria**: Styling

**Restrição**: Estilização DEVE usar Tailwind CSS com Design Tokens customizados para AEC.

**Razão**:
- Utility-first para produtividade
- Design Tokens garantem consistência visual
- Zero runtime CSS-in-JS (melhor performance)

**Configuração**:
```typescript
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        // Design Tokens AEC
        'aec-primary': '#1E40AF',
        'aec-secondary': '#64748B',
        'aec-accent': '#F59E0B',
        'aec-surface': '#F8FAFC',
        'aec-background': '#0F172A',
        // 3D Viewport
        'viewport-bg': '#1A1A2E',
        'grid-line': '#2D2D44',
      },
      spacing: {
        'toolbar': '48px',
        'sidebar': '280px',
        'panel': '320px',
      },
    },
  },
};
```

---

## Restrições Organizacionais

### RO-001: Feature-Based Folder Structure

**Categoria**: Arquitetura

**Restrição**: Código DEVE seguir estrutura de pastas baseada em features com co-location.

**Razão**:
- Código relacionado fica junto (componente + hook + types + tests)
- Facilita navegação e manutenção
- Alinhado com DDD (bounded contexts)

**Estrutura Obrigatória**:
```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Route group: autenticação
│   ├── (dashboard)/       # Route group: dashboard
│   └── api/               # API routes
├── features/              # Feature modules
│   ├── viewer/           # 3D Viewer
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── stores/
│   │   ├── types/
│   │   └── index.ts
│   ├── projects/         # Gestão de projetos
│   └── pointcloud/       # Visualização LiDAR
├── shared/               # Código compartilhado
│   ├── components/       # UI components
│   ├── hooks/            # Hooks genéricos
│   ├── lib/              # Utilitários
│   └── types/            # Types globais
└── infrastructure/       # Integrations externas
    ├── api/              # API client
    └── storage/          # File storage
```

---

### RO-002: Founding Engineer Solo (MVP Phase)

**Categoria**: Time

**Restrição**: MVP será desenvolvido por 1 Founding Engineer.

**Razão**: Fase inicial de startup, recursos limitados.

**Impacto**:
- ❌ Capacidade limitada
- ❌ Sem code review por pares
- ✅ Decisões rápidas
- ✅ Arquitetura coerente

**Mitigação**:
- Automatizar tudo (CI/CD, testes, linting)
- Priorizar impiedosamente (MVP-first)
- Documentação como código (Arc42)
- AI-assisted development (Claude Code)

---

### RO-003: Deployment Vercel (MVP) → AWS (Scale)

**Categoria**: Infraestrutura

**Restrição**: MVP em Vercel, migração para AWS quando necessário.

**Razão**:
- Vercel: Zero-config, integração Next.js, edge functions
- AWS: Mais controle, custos menores em escala

**Plano de Migração**:
| Fase | Plataforma | Trigger |
|------|------------|---------|
| MVP | Vercel | - |
| Growth | Vercel + AWS S3 | Storage > 100GB |
| Scale | AWS (ECS/EKS) | Usuários > 10K MAU |

---

## Convenções de Código

### CV-001: ESLint + Prettier

**Categoria**: Qualidade de Código

**Restrição**: Todo código DEVE passar verificações ESLint + Prettier.

**Configuração**:
```json
// .eslintrc.json
{
  "extends": [
    "next/core-web-vitals",
    "next/typescript",
    "plugin:@typescript-eslint/strict-type-checked"
  ],
  "rules": {
    "max-lines": ["error", 50],
    "max-depth": ["error", 1],
    "max-params": ["error", 3],
    "no-else-return": "error",
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/strict-boolean-expressions": "error"
  }
}
```

---

### CV-002: Conventional Commits

**Categoria**: Controle de Versão

**Restrição**: Commits DEVEM seguir Conventional Commits.

**Formato**:
```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types**:
| Type | Descrição |
|------|-----------|
| `feat` | Nova feature |
| `fix` | Bug fix |
| `docs` | Documentação |
| `style` | Formatação |
| `refactor` | Refatoração |
| `perf` | Performance |
| `test` | Testes |
| `chore` | Manutenção |

---

### CV-003: Strict DTOs com TypeScript Interfaces

**Categoria**: Data Structures

**Restrição**: Todos os Data Transfer Objects DEVEM ser definidos como TypeScript interfaces imutáveis.

**Padrão**:
```typescript
// types/project.dto.ts
export interface ProjectDTO {
  readonly id: string;
  readonly name: string;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly ownerId: string;
}

// Usar com Zod para runtime validation
import { z } from 'zod';

export const ProjectSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(100),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  ownerId: z.string().uuid(),
}) satisfies z.ZodType<ProjectDTO>;
```

---

## Tabela Resumo

| ID | Categoria | Restrição | Impacto | Prioridade |
|----|-----------|-----------|---------|------------|
| RS-001 | Segurança | Next.js ≥15.5.7 (CVE patch) | Crítico | 🔴 P0 |
| RS-002 | Segurança | Rotação de secrets | Alto | 🔴 P0 |
| RS-003 | Segurança | CSP Headers | Alto | 🟠 P1 |
| RT-001 | Técnica | Next.js 15.5.7 App Router | Alto | 🔴 P0 |
| RT-002 | Técnica | TypeScript strict | Alto | 🔴 P0 |
| RT-003 | Técnica | Zero hydration errors | Alto | 🟠 P1 |
| RT-004 | Técnica | Three.js 60fps | Crítico | 🔴 P0 |
| RT-005 | Técnica | Zustand state | Médio | 🟠 P1 |
| RT-006 | Técnica | Tailwind CSS | Médio | 🟡 P2 |
| RO-001 | Org | Feature-based folders | Médio | 🟠 P1 |
| RO-002 | Org | Solo engineer MVP | Alto | 🟠 P1 |
| RO-003 | Org | Vercel → AWS | Baixo | 🟡 P2 |

---

## Histórico de Mudanças

| Versão | Data | Autor | Mudanças |
|--------|------|-------|----------|
| 1.0.0 | 2025-12-19 | Founding Engineer | Versão inicial com foco em segurança |

---

**Anterior**: [01. Introdução](../01_introduction/001_introduction-and-goals.md) | **Próximo**: [03. Contexto e Escopo](../03_context/003_context-and-scope.md)
