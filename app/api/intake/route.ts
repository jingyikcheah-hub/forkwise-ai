import {
  createDecisionInputFromIntake,
  createManualDecisionInput,
  intakeRequestSchema,
  type IntakeResponse,
} from "@/lib/decision-intake";
import { extractDecisionIntake, GeminiConfigurationError } from "@/lib/gemini";

export const runtime = "nodejs";
export const maxDuration = 20;

export async function POST(request: Request) {
  let situation = "";

  try {
    const body: unknown = await request.json();
    const parsed = intakeRequestSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { error: "Please describe the decision in a little more detail.", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    situation = parsed.data.situation;
    const { intake, model } = await extractDecisionIntake(situation);
    const payload: IntakeResponse = {
      data: createDecisionInputFromIntake(situation, intake, model),
      mode: "gemini",
    };
    return Response.json(payload, { headers: { "Cache-Control": "no-store" } });
  } catch (cause) {
    if (!situation) {
      return Response.json({ error: "We could not read that description. Please try again." }, { status: 400 });
    }

    const unavailable = cause instanceof GeminiConfigurationError;
    const payload: IntakeResponse = {
      data: createManualDecisionInput(situation),
      mode: "manual",
      notice: unavailable
        ? "AI-assisted setup is not configured yet, so we opened the manual builder. Your comparison still works normally."
        : "Gemini could not structure this description right now, so we opened the manual builder. Nothing you entered was lost.",
    };
    return Response.json(payload, { headers: { "Cache-Control": "no-store" } });
  }
}
