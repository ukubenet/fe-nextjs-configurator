# UKube Frontend Workspace

A monorepo containing the UKube Configurator and Executor applications.

## 🏗️ Architecture

This workspace uses **npm workspaces** to manage multiple applications:

- **`apps/configurator`** - Admin interface for creating and managing configurations
- **`apps/executor`** - Runtime application for executing configurations  
- **`packages/shared`** - Common types, components, and utilities

```
ukube-frontend-workspace/
├── apps/
│   ├── configurator/     # Admin UI (port 3000)
│   └── executor/         # Runtime app (port 3002)
├── packages/
│   └── shared/           # Shared code (@ukube/shared)
└── package.json          # Workspace configuration
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm 9+

### Installation
```bash
npm install
```

### Development

**Run both applications:**
```bash
npm run dev:all
```

**Run configurator only:**
```bash
npm run dev:configurator
# Opens on http://localhost:3000
```

**Run executor only:**
```bash
npm run dev:executor  
# Opens on http://localhost:3002
```

### Building

**Build all applications:**
```bash
npm run build:all
```

**Build specific application:**
```bash
npm run build:configurator
npm run build:executor
```

## 📦 Applications

### Configurator (`apps/configurator`)
The admin interface for:
- Creating and editing configurations
- Managing application metadata
- Deploying configurations to executor instances

**Key Features:**
- MUI-based UI components
- Monaco Editor for code editing
- React Query for data management
- Integration with Go metadata-repository backend

### Executor (`apps/executor`) 
The runtime application that:
- Loads configurations dynamically
- Renders components based on configuration
- Provides end-user interface for configured applications

**Key Features:**
- Dynamic configuration loading
- Component-based rendering system
- Lightweight runtime footprint
- Independent deployment capability

### Shared Package (`packages/shared`)
Common code shared between applications:
- TypeScript types and interfaces
- API client configurations  
- Reusable React components
- MUI theme configuration

## 🔧 Development Workflow

### Adding New Features

1. **Shared code** → Add to `packages/shared/src/`
2. **Configurator features** → Add to `apps/configurator/src/`
3. **Executor features** → Add to `apps/executor/src/`

### Using Shared Code

Import from the shared package:
```typescript
import { Configuration, ConfigurationClient } from '@ukube/shared';
```

### Workspace Commands

| Command | Description |
|---------|-------------|
| `npm run dev:configurator` | Start configurator in dev mode |
| `npm run dev:executor` | Start executor in dev mode |  
| `npm run dev:all` | Start both applications |
| `npm run build:all` | Build both applications |
| `npm run lint` | Run ESLint across all packages |
| `npm run clean` | Clean build artifacts |

## 🚢 Deployment

### Independent Deployment

Each application can be deployed separately:

```bash
# Deploy configurator
cd apps/configurator
npm run build
npm run start

# Deploy executor  
cd apps/executor
npm run build
npm run start
```

## 🔗 Integration

### Go Backend Integration

Both applications integrate with the Go metadata-repository backend:

```typescript
// Configuration in packages/shared/src/config/api.ts
const API_BASE_URL = process.env.API_URL || "http://localhost:4000";
```

Set the `API_URL` environment variable to point to your Go backend.

## 📝 Migration Guide

This project was migrated from a single Next.js application to a monorepo structure:

### What Changed:
- ✅ Single app → Two separate applications
- ✅ Shared code extracted to `@ukube/shared`
- ✅ Independent development and deployment
- ✅ Workspace-based dependency management

### Backward Compatibility:
- All existing functionality preserved
- API endpoints remain the same
- Component structure maintained
- Development workflow enhanced
