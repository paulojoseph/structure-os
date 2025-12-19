# 🏗️ Structure-OS (Prototype)

> **Methodology: Documentation-First**

This repository was built using a deterministic, spec-driven approach (Arc42) to eliminate technical debt from Day 1.

---

## 🎯 Key Features

- **Interactive LiDAR Viewer** - 60fps point cloud rendering with React-Three-Fiber
- **Smart Inspector** - AI-powered point analysis (mock data in prototype)
- **Demo Mode** - Auto-rotating sample point cloud for instant preview

---

## 📐 Architecture

| Aspect | Approach |
|--------|----------|
| **Methodology** | Documentation-First (Arc42) |
| **Code Structure** | Feature-based DDD co-location |
| **State** | Zustand (minimal re-renders for 3D) |
| **3D Engine** | React-Three-Fiber + Drei |

```
src/
├── app/                    # Next.js App Router
├── features/
│   ├── viewer/             # 3D Viewer feature
│   │   ├── components/     # Scene, PointCloud, Controls
│   │   ├── hooks/          # useLidarLoader
│   │   └── store/          # Zustand state
│   └── ui/                 # Shared components
specs/                      # Arc42 Documentation
├── 04_solution-strategy/   # Tech stack decisions
└── 06_runtime/scenarios/   # BDD specifications
```

---

## 🔒 Security

> [!CAUTION]
> This project addresses **CVE-2025-66478** via Next.js 15.5.7+ patch.

---

## 📚 Documentation

- **Specs:** See [`/specs`](./specs) for Architecture and BDD Scenarios
- **Stack:** [`specs/04_solution-strategy/stack.md`](./specs/04_solution-strategy/stack.md)
- **BDD:** [`specs/06_runtime/scenarios/lidar_viewer.md`](./specs/06_runtime/scenarios/lidar_viewer.md)

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16.1.0 |
| UI | React 19, Tailwind CSS |
| 3D | Three.js, React-Three-Fiber, Drei |
| State | Zustand |
| Language | TypeScript (Strict) |

---

## 📄 License

MIT © Structure-OS Contributors
