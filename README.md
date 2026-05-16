# Badminton Booking API

NestJS backend API scaffold for badminton booking polls and voting.

## Project Structure

```text
src
├── app.module.ts
├── main.ts
├── common
│   ├── decorators
│   │   └── roles.decorator.ts
│   ├── entities
│   │   └── base.entity.ts
│   ├── guards
│   │   ├── admin.guard.ts
│   │   └── roles.guard.ts
│   ├── interceptors
│   │   └── response-format.interceptor.ts
│   └── types
│       └── request-user.type.ts
├── core
│   └── config
│       └── env.validation.ts
├── database
│   ├── database.module.ts
│   ├── database.provider.ts
│   └── schema.ts
└── modules
    └── polls
        ├── dto
        │   ├── create-poll.dto.ts
        │   └── poll-calendar-query.dto.ts
        ├── entities
        │   └── poll.entity.ts
        ├── polls.controller.ts
        ├── polls.module.ts
        └── polls.service.ts
```

## Local Setup

```bash
npm install
cp .env.example .env
npm run start:dev
```

Swagger UI is available at `/docs`.
