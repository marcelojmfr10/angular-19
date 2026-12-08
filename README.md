# 10-my-dashboard

Dashboard de características modernas de Angular: change detection, control flow, `@defer`, view transitions y usuarios.

## Stack

- Angular 19.0.0
- TypeScript 5.6.2
- Tailwind CSS 4.1.13
- RxJS 7.8.0

## Arquitectura

- `DashboardComponent` es layout con rutas hijas lazy; el menú se genera desde las rutas.
- Datos de usuarios desde reqres.in.

### Estructura

| Ruta | Contenido |
|---|---|
| `src/app/dashboard/pages/` | Una página por concepto |
| `src/app/services/` | `users.service.ts` (reqres.in) |
| `src/app/shared/` | side-menu, title, loaders |

## Puesta en marcha

```bash
pnpm install
pnpm start
```

## Scripts

| Comando | Ejecuta |
|---|---|
| `pnpm start` | `ng serve` |
| `pnpm run build` | `ng build` |
| `pnpm run watch` | `ng build --watch --configuration development` |
| `pnpm test` | `ng test` |
