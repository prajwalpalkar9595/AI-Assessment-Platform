import cors from "cors";
import "dotenv/config";
import express from "express";
import helmet from "helmet";
import { z } from "zod";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(helmet());
app.use(cors({ origin: process.env.WEB_ORIGIN ?? "http://localhost:3000", credentials: true }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/v1/health", (_request, response) => {
  response.json({ status: "ok", service: "assessai-api" });
});

app.post("/api/v1/attempts/:attemptId/events", (request, response) => {
  const event = z.object({
    type: z.enum(["TAB_HIDDEN", "FULLSCREEN_EXIT", "COPY_ATTEMPT", "PASTE_ATTEMPT"]),
    occurredAt: z.string().datetime(),
    payload: z.record(z.unknown()).optional(),
  }).parse(request.body);

  // Persist through the attempt service in production.
  response.status(202).json({ accepted: true, attemptId: request.params.attemptId, event });
});

app.use((error: unknown, _request: express.Request, response: express.Response, _next: express.NextFunction) => {
  if (error instanceof z.ZodError) {
    return response.status(422).json({ error: "VALIDATION_ERROR", details: error.flatten() });
  }

  console.error(error);
  return response.status(500).json({ error: "INTERNAL_ERROR" });
});

app.listen(port, () => {
  console.log(`AssessAI API listening on ${port}`);
});
