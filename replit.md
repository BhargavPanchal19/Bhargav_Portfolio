# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Portfolio (`artifacts/portfolio`) — preview path: `/`
- **Type**: React + Vite (frontend-only, no backend)
- **Purpose**: Bhargav Panchal's personal developer portfolio
- **Theme**: Strict black & white monochrome (#0a0a0a background)
- **Key features**:
  - React Three Fiber 3D wireframe icosahedron in Hero section
  - Framer Motion animations (fade-in, scroll-triggered, staggered)
  - Custom cursor (white dot/ring)
  - Scroll progress indicator
  - Loading screen animation
  - Sections: Hero, About, Skills, Projects, Experience/Education, Contact
  - Sticky nav bar with smooth scroll

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
