# AssessAI REST API Surface

All endpoints use `/api/v1`. Authenticated requests send a short-lived access token. Refresh tokens use `HttpOnly`, `Secure`, `SameSite=Lax` cookies and rotate on use.

## Identity

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/auth/register` | Create learner or teacher account |
| POST | `/auth/login` | Issue access token and refresh session |
| POST | `/auth/refresh` | Rotate refresh token |
| POST | `/auth/logout` | Revoke current session |
| POST | `/auth/email/send-otp` | Send verification OTP |
| POST | `/auth/email/verify-otp` | Verify email |
| POST | `/auth/password/forgot` | Begin password recovery |
| POST | `/auth/password/reset` | Complete password recovery |
| GET | `/auth/google` | Begin Google OAuth |

## Assessments and questions

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/tests` | Filtered, paginated test library |
| POST | `/tests` | Create assessment draft |
| PATCH | `/tests/:testId` | Update metadata, sections, schedule |
| POST | `/tests/:testId/publish` | Validate and publish assessment |
| POST | `/tests/:testId/attempts` | Create signed attempt manifest |
| PUT | `/attempts/:attemptId/answers/:questionId` | Idempotent autosave |
| POST | `/attempts/:attemptId/events` | Persist timing and integrity events |
| POST | `/attempts/:attemptId/submit` | Atomically finalize attempt |
| POST | `/questions/imports` | Create CSV, XLSX, or PDF import job |
| POST | `/questions/generate` | Queue AI question-generation job |

## Results and intelligence

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/attempts/:attemptId/result` | Score, rank, answer review |
| GET | `/analytics/me` | Learner performance summary |
| GET | `/recommendations/me` | Ranked practice and revision actions |
| GET | `/leaderboards` | Global, institute, batch, or subject leaderboard |
| GET | `/admin/overview` | Tenant operations dashboard |

## Commerce and notifications

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/plans` | Public plan catalog |
| POST | `/billing/checkout` | Create Razorpay order |
| POST | `/webhooks/razorpay` | Verify and process Razorpay webhook |
| GET | `/billing/history` | Invoices and transactions |
| GET | `/notifications` | Paginated in-app notifications |
| POST | `/notifications/:id/read` | Mark notification as read |

Every list endpoint accepts a cursor or page boundary, enforces tenant scopes, and returns structured errors with a trace ID.
