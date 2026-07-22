import { afterEach, describe, expect, it } from "vitest";
import { POST } from "../app/api/intake/route";
import {
  createDecisionInputFromIntake,
  geminiIntakeSchema,
} from "../lib/decision-intake";

const originalKey = process.env.GEMINI_API_KEY;

afterEach(() => {
  if (originalKey === undefined) delete process.env.GEMINI_API_KEY;
  else process.env.GEMINI_API_KEY = originalKey;
});

describe("decision intake", () => {
  it("maps Gemini structure to neutral editable ratings", () => {
    const result = createDecisionInputFromIntake(
      "I need to choose between taking an internship and focusing on my final-year project.",
      {
        summary: "The user is choosing between an internship and a final-year project.",
        options: [
          { title: "Take the internship", note: "Gain industry experience." },
          { title: "Focus on the project", note: "Protect research time." },
        ],
        suggestedPriorities: ["Career growth", "Learning"],
        constraints: ["Available time is limited."],
        unknowns: ["How flexible are the internship hours?"],
      },
      "gemini-test",
    );

    expect(result.options).toHaveLength(2);
    expect(result.options[0]).toMatchObject({ title: "Take the internship", fit: 3, upside: 3, effort: 3 });
    expect(result.context).toMatchObject({ source: "gemini", model: "gemini-test" });
    expect(result.priorities).toEqual(["Career growth", "Learning"]);
  });

  it("adds blank choices instead of asking Gemini to invent missing options", () => {
    const result = createDecisionInputFromIntake(
      "I am considering whether I should accept the role, but I have not defined another option yet.",
      {
        summary: "The user is considering whether to accept a role.",
        options: [{ title: "Accept the role", note: "" }],
        suggestedPriorities: [],
        constraints: [],
        unknowns: ["What is the alternative to accepting the role?"],
      },
      "gemini-test",
    );

    expect(result.options).toHaveLength(2);
    expect(result.options[1].title).toBe("");
  });

  it("rejects model output outside the agreed schema", () => {
    const parsed = geminiIntakeSchema.safeParse({
      summary: "Too short",
      options: [],
      suggestedPriorities: ["Popularity"],
      constraints: [],
      unknowns: [],
    });

    expect(parsed.success).toBe(false);
  });

  it("returns a useful manual draft when no API key is configured", async () => {
    delete process.env.GEMINI_API_KEY;
    const response = await POST(new Request("http://localhost/api/intake", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        situation: "I need to decide whether to take an internship or focus on my final-year project.",
      }),
    }));
    const payload = await response.json() as { mode: string; data: { options: unknown[] }; notice: string };

    expect(response.status).toBe(200);
    expect(payload.mode).toBe("manual");
    expect(payload.data.options).toHaveLength(2);
    expect(payload.notice).toContain("manual builder");
  });
});
