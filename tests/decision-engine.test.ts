import { describe, expect, it } from "vitest";
import { analyzeDecision, decisionInputSchema, type DecisionInput } from "../lib/decision";

const input: DecisionInput = {
  situation: "I need to decide whether to take an internship or focus on my final-year project this semester.",
  options: [
    { id: "internship", title: "Take the internship", note: "", fit: 5, upside: 5, effort: 3, confidence: 4, reversibility: 4 },
    { id: "project", title: "Focus on the project", note: "", fit: 3, upside: 3, effort: 3, confidence: 4, reversibility: 4 },
  ],
  priorities: ["Career growth", "Learning"],
  capacity: "10to20",
  riskComfort: "balanced",
};

describe("decision engine", () => {
  it("ranks the strongest fit and explains the result", () => {
    const result = analyzeDecision(input);

    expect(result.recommendation.id).toBe("internship");
    expect(result.recommendation.score).toBeGreaterThan(result.alternatives[0].score);
    expect(result.recommendation.strengths.length).toBeGreaterThan(0);
    expect(result.plan).toHaveLength(7);
    expect(result.whatCouldChange.length).toBeGreaterThan(20);
  });

  it("penalises an option that exceeds the user's weekly capacity", () => {
    const constrained: DecisionInput = {
      ...input,
      capacity: "under5",
      options: input.options.map((option, index) => index === 0 ? { ...option, effort: 5 } : option),
    };

    const baseline = analyzeDecision(input);
    const result = analyzeDecision(constrained);

    const constrainedInternship = [result.recommendation, ...result.alternatives].find((option) => option.id === "internship");
    expect(constrainedInternship?.score).toBeLessThan(baseline.recommendation.score);
  });

  it("rejects incomplete or excessive input", () => {
    const invalid = decisionInputSchema.safeParse({ ...input, situation: "Too short", priorities: [] });
    expect(invalid.success).toBe(false);
  });

  it("carries confirmed Gemini unknowns into the explanation", () => {
    const result = analyzeDecision({
      ...input,
      context: {
        source: "gemini",
        model: "gemini-test",
        constraints: ["The decision must be made this month."],
        unknowns: ["Will the internship allow flexible hours?"],
      },
    });

    expect(result.unknowns[0]).toBe("Will the internship allow flexible hours?");
  });
});
