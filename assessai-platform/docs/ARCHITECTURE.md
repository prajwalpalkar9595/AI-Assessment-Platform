# AssessAI Production Architecture

## Product shape

AssessAI is a multi-tenant assessment SaaS for learners, educators, institutes, and platform operators. The interface in `apps/web` is the first runnable product slice: landing page, learner dashboard, test discovery, timed exam flow, results, analytics, leaderboard, and institute console.

The production system is split into independently scalable services:

```mermaid
flowchart LR
  Browser["Next.js web app"] --> Gateway["API gateway / Express API"]
  Gateway --> Auth["Identity and RBAC"]
  Gateway --> Core["Assessment domain"]
  Gateway --> Billing["Subscriptions / Razorpay"]
  Gateway --> Notify["Notification workers"]
  Gateway --> Redis["Redis cache and event bus"]
  Core --> Postgres["PostgreSQL"]
  Core --> Storage["Object storage"]
  Redis --> Live["Socket.IO live test gateway"]
  Core --> Queue["BullMQ workers"]
  Queue --> AI["FastAPI AI service"]
  AI --> LLM["OpenAI or Gemini"]
  AI --> Postgres
```

## Repository layout

```text
assessai-platform/
  app/                       # Runnable Next.js product demo
  components/                # Product workflows and UI primitives
  data/                      # Demo fixtures
  apps/
    api/src/                 # Express API scaffold
    ai-service/              # FastAPI analytics scaffold
  packages/
    database/schema.prisma   # PostgreSQL domain schema
  docs/
    ARCHITECTURE.md
    API.md
```

For a full monorepo rollout, move the root Next.js app into `apps/web` and add shared packages for validation, design tokens, event contracts, and generated API clients.

## Core domains

| Domain | Responsibilities |
| --- | --- |
| Identity | JWT access tokens, rotating refresh tokens, email OTP, Google OAuth, password recovery, RBAC |
| Tenancy | Institute isolation, batches, memberships, teacher assignments, feature flags |
| Question bank | MCQs, tags, subject hierarchy, formulas, media, explanations, versioning, bulk imports |
| Assessments | Drafts, sections, scheduling, randomization policies, negative marking, live rooms |
| Attempts | Autosaved answers, per-question timing, anti-cheating events, final submissions |
| Evaluation | Scores, percentiles, ranks, topic rollups, subject rollups, answer reviews |
| Intelligence | Weak-topic detection, readiness prediction, recommendations, adaptive test assembly |
| Commerce | Plans, trials, Razorpay orders, webhooks, invoices, entitlement checks |
| Engagement | In-app notifications, email jobs, push tokens, streaks, achievements |

## Scaling strategy

- Keep API processes stateless. Store refresh sessions, rate-limit counters, and live-room presence in Redis.
- Partition high-volume `AttemptAnswer`, `ProctorEvent`, and `Notification` data by time when traffic requires it.
- Write attempt events through idempotent endpoints and publish immutable submission events to the worker queue.
- Use a dedicated Socket.IO gateway with Redis pub/sub for rankings and live-room updates.
- Cache test manifests and leaderboard windows in Redis; invalidate by event rather than time alone.
- Upload images and source PDFs directly to object storage with signed URLs.
- Run AI generation and analytics asynchronously. User-facing requests receive job IDs and poll or subscribe for completion.

## Security baseline

- Hash passwords with Argon2id and store refresh tokens as hashes.
- Rotate refresh tokens and revoke session families after reuse detection.
- Scope every database read by tenant membership. Super-admin routes remain isolated and audited.
- Validate all bodies, params, and query strings with Zod at the HTTP edge.
- Use Prisma parameterized queries, Helmet, strict CORS allowlists, CSRF protection where cookies are used, and Content Security Policy headers.
- Apply endpoint-specific rate limits for auth, uploads, submissions, and AI jobs.
- Encrypt secrets in the deployment platform. Never expose LLM, payment, or storage credentials to the browser.
- Treat anti-cheating signals as evidence for review, not automatic guilt. Capture consent for webcam workflows.

## AI analytics flow

1. Final submission emits an `attempt.submitted` event.
2. Evaluation worker scores deterministic rules and computes topic aggregates.
3. Analytics worker builds a feature vector: accuracy, latency, changes, skipped rate, difficulty performance, recency, and consistency.
4. Prediction model estimates readiness and score range.
5. Recommendation engine ranks interventions using gap severity, target-exam weight, and effort-to-impact score.
6. LLM optionally converts structured findings into short learner-facing coaching language.
7. Recommendations are stored with model version, evidence, expiry, and feedback state.

Keep scoring deterministic. Use LLMs for question drafts, explanations, and language generation, never for authoritative MCQ scoring.

## Test-engine workflow

1. Browser requests a signed attempt manifest with randomized question and option ordering.
2. Client writes each answer and timing delta through an idempotent autosave endpoint.
3. Live mode emits room presence and integrity signals through WebSockets.
4. Server owns the authoritative deadline; client countdown is advisory.
5. Timeout or manual submit closes the attempt atomically.
6. Evaluation worker scores the immutable answer snapshot, updates leaderboard windows, and schedules analytics.

## Deployment

| Layer | Recommended first deployment | Scale-up path |
| --- | --- | --- |
| Web | Vercel | Vercel enterprise or CDN-backed Next.js nodes |
| API | Railway or Render | AWS ECS/Fargate behind an ALB |
| AI | Railway worker | AWS ECS GPU/CPU pools or managed inference |
| Database | Supabase Postgres | Managed RDS Postgres with read replicas |
| Cache / queue | Upstash Redis | ElastiCache Redis cluster |
| Storage | Supabase Storage | S3 + CloudFront |
| Observability | Sentry + platform logs | OpenTelemetry, Grafana, Tempo, Loki |

## Roadmap

1. Harden identity, institute tenancy, and the question-bank workflow.
2. Ship autosaved attempts, server-owned deadlines, evaluation workers, and live leaderboards.
3. Add Razorpay, notifications, and educator reports.
4. Train readiness models from anonymized attempt features and validate calibration by exam type.
5. Add coding assessments, multilingual content, offline attempt sync, consented video proctoring, and handwritten evaluation.
