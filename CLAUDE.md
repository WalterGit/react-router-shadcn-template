# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Essential commands for development:
- `pnpm dev` - Start development server at http://localhost:5173
- `pnpm build` - Build production bundle
- `pnpm start` - Run production server
- `pnpm typecheck` - Generate React Router types and run TypeScript type checking
- `pnpm lint` - Check code with Biome linter
- `pnpm lint:fix` - Auto-fix linting issues
- `pnpm format` - Format code with Biome formatter

## Architecture Overview

### React Router v7 with SSR
This is a React Router v7 application configured for server-side rendering using the new React Router framework. Key architectural decisions:

- **Routing**: Uses `remix-flat-routes` for file-based routing with nested layouts support. Routes are defined in `app/routes/` using the flat routes convention with `+` for nested layouts.
- **SSR Configuration**: Full SSR enabled by default (`ssr: true` in react-router.config.ts).
- **Type Safety**: Automatic type generation for routes via `.react-router/types/`.

### Component Library
- **UI Components**: shadcn/ui components integrated in `app/components/ui/` with New York style.
- **Styling**: Tailwind CSS v4 with CSS variables for theming.
- **Theme System**: Custom `SimpleThemeProvider` and `SimpleModeToggle` components handle dark/light/system theme switching via localStorage.

### Code Quality Tools
- **Linter/Formatter**: Biome v2.2.2 handles both linting and formatting with strict recommended rules.
- **TypeScript**: Strict mode enabled with module resolution set to bundler.
- **Path Aliases**: `~/*` maps to `app/*` for clean imports.

### Key Conventions
- Components use double quotes and semicolons (enforced by Biome).
- 2-space indentation with 100-character line width.
- Route components get type safety through generated `+types/` imports.
- Theme persistence through localStorage, not cookies.