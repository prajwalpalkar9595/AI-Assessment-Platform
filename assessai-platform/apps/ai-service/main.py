from typing import Literal

from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(title="AssessAI Intelligence Service", version="0.1.0")


class TopicSignal(BaseModel):
    topic: str
    accuracy: float = Field(ge=0, le=1)
    average_seconds: float = Field(ge=0)
    attempt_count: int = Field(ge=0)


class RecommendationRequest(BaseModel):
    learner_id: str
    exam_type: str
    signals: list[TopicSignal]


class Recommendation(BaseModel):
    topic: str
    priority: Literal["high", "medium", "low"]
    action: str
    minutes: int


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "assessai-ai"}


@app.post("/recommendations", response_model=list[Recommendation])
def recommendations(request: RecommendationRequest) -> list[Recommendation]:
    weakest = sorted(request.signals, key=lambda item: (item.accuracy, -item.attempt_count))[:3]
    return [
        Recommendation(
            topic=signal.topic,
            priority="high" if signal.accuracy < 0.6 else "medium",
            action=f"Take a timed revision drill for {signal.topic}.",
            minutes=20 if signal.accuracy < 0.6 else 15,
        )
        for signal in weakest
    ]
