export function GET() {
  return Response.json({
    status: "ok",
    service: "forkwise-ai",
    version: "2.1.0",
    capabilities: { decisionEngine: true, geminiIntake: Boolean(process.env.GEMINI_API_KEY) },
  });
}
