# AGENTS.md

Navigation guide for Codex and other coding agents working in this repository.

## Project Snapshot

- Project: `badminton-booking-api`
- Runtime: Node.js / TypeScript
- Framework: NestJS 11
- Database: PostgreSQL, intended for Supabase
- ORM: Drizzle ORM with `postgres` driver
- Validation: `class-validator`, `class-transformer`, and Zod env validation
- API docs: `@nestjs/swagger`
- Domain: badminton booking polls, poll options, OAuth-linked users, and poll votes

## Package Manager

- Both `package-lock.json` and `pnpm-lock.yaml` exist.
- Installed `node_modules` currently appears pnpm-based (`node_modules/.pnpm` paths).
- `package.json` has no `packageManager` field.
- Prefer the package manager already being used by the user in the current task. Do not rewrite or delete lockfiles unless explicitly asked.

## Important Commands

Use the equivalent command for the active package manager when needed.

- Install dependencies: `npm install` or `pnpm install`
- Start dev server: `npm run start:dev`
- Start once: `npm run start`
- Production start after build: `npm run start:prod`
- Build: `npm run build`
- Lint and auto-fix: `npm run lint`
- Format: `npm run format`
- Generate Drizzle migrations: `npm run drizzle:generate`
- Apply Drizzle migrations: `npm run drizzle:migrate`
- Open Drizzle Studio: `npm run drizzle:studio`

No test script is currently defined in `package.json`.

## Architecture

- `src/main.ts`
  - Nest bootstrap.
  - Global prefix from `API_PREFIX`.
  - URI versioning with `DEFAULT_VERSION`.
  - Global validation pipe.
  - Global response formatting interceptor.
  - Swagger initialized through `setupSwagger`.
- `src/app.module.ts`
  - Root module importing config, database, auth, and polls modules.
- `src/modules/`
  - Feature modules live here.
  - Current modules:
    - `auth`: OAuth account linking and provider verification placeholders.
    - `polls`: poll CRUD-adjacent operations, calendar view, and voting.
- `src/database/`
  - Drizzle schema, provider, and global database module.
  - `DRIZZLE` injection token provides a typed Drizzle database client.
- `src/common/`
  - Shared constants, enums, decorators, guards, interceptors, entities, types, and utilities.
- `src/core/config/`
  - Environment validation with Zod.

## Database Model

Defined in `src/database/schema.ts`.

- `users`
  - Nullable email, full name, avatar URL, role, login timestamps.
  - Roles come from centralized `UserRole`.
- `oauth_accounts`
  - Supports multiple OAuth accounts per user.
  - Providers come from centralized `OAuthProvider`.
  - Unique pair: `(provider, providerAccountId)`.
- `polls`
  - Poll metadata, play date, location, status, creator.
  - Status values come from centralized `PollStatus`.
- `poll_options`
  - Time/court options per poll.
- `poll_votes`
  - User vote per option with unique `(userId, optionId)`.

## API Versioning and Swagger

- API prefix: `api`
- Default version: `1`
- Config source: `src/common/constants/api.constants.ts`
- Versioning mode: URI via `VersioningType.URI`
- Swagger utility: `src/common/utils/swagger.util.ts`
- Docs endpoints:
  - `/api/v1/docs`
  - `/api/v2/docs`
- Swagger docs are filtered by versioned path prefix.

## Environment

Example values are in `.env.example`.

Required:

- `DATABASE_URL`
- `DATABASE_SSL`

Optional:

- `NODE_ENV`
- `PORT`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

Environment parsing and validation live in `src/core/config/env.validation.ts`.

## Coding Conventions

- TypeScript strict mode is enabled.
- Path aliases exist:
  - `@common/*`
  - `@core/*`
  - `@database/*`
  - `@modules/*`
- Existing code mostly uses relative imports; follow local style in the touched file.
- Centralize runtime constants/enums in `src/common/constants` and `src/common/enums`.
- Prefer frozen objects plus derived union types for shared runtime enums.
- Keep DTO validation with `class-validator` decorators.
- Use Zod for environment validation.
- Use Drizzle schema primitives and relation helpers for database modeling.
- Keep controllers thin; put business/database logic in services.
- Use `RolesGuard` and `@Roles(...)` for RBAC examples.
- Use `ResponseFormatInterceptor` for standard API response shape.

## Editing Rules

- Make minimal, focused changes for the requested task.
- Do not refactor unrelated modules while fixing a local issue.
- Do not rename tables, columns, DTOs, or public routes unless required.
- Do not edit `.env`; use `.env.example` for documented env changes.
- Do not commit generated `dist/`, `node_modules/`, or local build artifacts.
- Preserve both lockfiles unless the user explicitly chooses a package manager cleanup.
- After touching TypeScript, run `npm run build` and preferably `npm run lint`.
- After touching Drizzle schema, consider whether migration generation is needed; do not generate migrations unless requested.
- Avoid introducing new dependencies when an existing NestJS, Drizzle, or standard TypeScript solution is enough.

## Integrations and Libraries

- NestJS: application framework, modules, guards, interceptors, validation pipes.
- Drizzle ORM: schema and typed PostgreSQL access.
- Supabase PostgreSQL: target database service.
- `postgres`: PostgreSQL client used by Drizzle.
- `@nestjs/config`: global config module.
- Zod: env validation.
- Swagger/OpenAPI: versioned API docs.
- OAuth placeholders: Google and Zalo token/profile verification boundaries exist but are not fully implemented.

## CI and Tests

- No `.github` workflow files were found.
- No test script is currently defined.
- `@nestjs/testing` is installed, but no tests were detected in the scanned file list.

## Missing but Useful Sections to Add Later

- Authentication flow details once Google/Zalo verification is implemented.
- Migration policy for Drizzle and Supabase environments.
- Test strategy and required test commands.
- Deployment/runbook notes for Supabase connection modes.
- Package manager decision (`packageManager` field plus one lockfile).
- CI workflow expectations once CI is added.
