import { analyzeDecision, decisionInputSchema } from "@/lib/decision";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = decisionInputSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { error: "Please review the highlighted answers and try again.", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    return Response.json({ data: analyzeDecision(parsed.data) }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "We could not analyse this decision right now. Please try again." }, { status: 500 });
  }
}
