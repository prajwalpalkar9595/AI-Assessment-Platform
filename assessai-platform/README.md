# AssessAI Platform

A premium AI-powered assessment SaaS foundation for students, institutes, and exam-prep teams.

## Run the web demo

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Included runnable flows

- SaaS landing page and pricing
- Learner dashboard with performance charts
- Searchable-style test library
- Timed assessment engine with answer states, palette, review flags, autosave indicator, and submission
- Instant result summary with negative marking
- AI analytics, readiness forecast, recommendations, and topic heatmap
- Weekly leaderboard
- Institute operations dashboard

## Production foundation

- PostgreSQL Prisma schema: `packages/database/schema.prisma`
- Express API scaffold: `apps/api`
- FastAPI intelligence scaffold: `apps/ai-service`
- System design and deployment guidance: `docs/ARCHITECTURE.md`
- REST surface: `docs/API.md`

The interface uses seeded demo data so the product can be reviewed without external services. Production integrations are explicitly separated behind the documented service boundaries.
