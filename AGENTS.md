# AGENTS.md — 10-my-dashboard

Dashboard de características modernas de Angular: change detection, control flow, `@defer`, view transitions y usuarios.

## Stack

- Angular 19.0.0
- TypeScript 5.6.2
- Tailwind CSS 4.1.13
- RxJS 7.8.0

## Comandos

Gestor de paquetes: `pnpm`.

| Comando | Ejecuta |
|---|---|
| `pnpm start` | `ng serve` |
| `pnpm run build` | `ng build` |
| `pnpm run watch` | `ng build --watch --configuration development` |
| `pnpm test` | `ng test` |

## Estructura

| Ruta | Contenido |
|---|---|
| `src/app/dashboard/pages/` | Una página por concepto |
| `src/app/services/` | `users.service.ts` (reqres.in) |
| `src/app/shared/` | side-menu, title, loaders |

## Arquitectura

- `DashboardComponent` es layout con rutas hijas lazy; el menú se genera desde las rutas.
- Datos de usuarios desde reqres.in.

## Convenciones

- Componentes standalone (sin NgModules), bootstrap con `bootstrapApplication` y providers en `app.config.ts`.
- Rutas en `app.routes.ts`; una pantalla nueva = página en `pages/` + entrada en rutas.
- Archivos `*.component.ts` con plantilla `.html` separada.
- Tailwind 4.

Más detalle en [README.md](./README.md).
