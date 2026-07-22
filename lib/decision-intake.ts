import { z } from "zod";
import { prioritySchema, type DecisionInput, type DecisionOption } from "./decision";

export const intakeRequestSchema = z.object({
  situation: z.string().trim().min(20).max(1200),
});

export const geminiIntakeSchema = z.object({
  summary: z.string().trim().min(10).max(500),
  options: z.array(z.object({
    title: z.string().trim().min(2).max(80),
    note: z.string().trim().max(220),
  })).max(4),
  suggestedPriorities: z.array(prioritySchema).max(3),
  constraints: z.array(z.string().trim().min(2).max(180)).max(5),
  unknowns: z.array(z.string().trim().min(2).max(180)).max(5),
});

export type GeminiIntake = z.infer<typeof geminiIntakeSchema>;

export type IntakeResponse = {
  data: DecisionInput;
  mode: "gemini" | "manual";
  notice?: string;
};

export const geminiIntakeJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    summary: {
      type: "string",
      description: "A concise, neutral restatement of the decision in the user's language.",
    },
    options: {
      type: "array",
      maxItems: 4,
      description: "Only choices explicitly stated or unambiguously implied by the user. Never invent a choice.",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          title: { type: "string", description: "A short choice name in the user's language." },
          note: { type: "string", description: "A short factual detail from the user's text, or an empty string." },
        },
        required: ["title", "note"],
      },
    },
    suggestedPriorities: {
      type: "array",
      maxItems: 3,
      description: "At most three priorities clearly supported by the user's words.",
      items: { type: "string", enum: prioritySchema.options },
    },
    constraints: {
      type: "array",
      maxItems: 5,
      description: "Explicit limits such as time, money, deadlines, obligations, health, or location.",
      items: { type: "string" },
    },
    unknowns: {
      type: "array",
      maxItems: 5,
      description: "Questions whose answers could materially change the comparison.",
      items: { type: "string" },
    },
  },
  required: ["summary", "options", "suggestedPriorities", "constraints", "unknowns"],
} as const;

const makeOption = (id: string, title = "", note = ""): DecisionOption => ({
  id,
  title,
  note,
  fit: 3,
  upside: 3,
  effort: 3,
  confidence: 3,
  reversibility: 3,
});

export function createManualDecisionInput(situation: string, noticeSource: "manual" | "gemini" = "manual"): DecisionInput {
  return {
    situation: situation.trim(),
    options: [makeOption("option-1"), makeOption("option-2")],
    priorities: [],
    capacity: "5to10",
    riskComfort: "balanced",
    context: { source: noticeSource, constraints: [], unknowns: [] },
  };
}

export function createDecisionInputFromIntake(situation: string, intake: GeminiIntake, model: string): DecisionInput {
  const parsed = geminiIntakeSchema.parse(intake);
  const extractedOptions = parsed.options.map((option, index) => makeOption(`gemini-option-${index + 1}`, option.title, option.note));

  while (extractedOptions.length < 2) {
    extractedOptions.push(makeOption(`option-${extractedOptions.length + 1}`));
  }

  return {
    situation: situation.trim(),
    options: extractedOptions,
    priorities: parsed.suggestedPriorities,
    capacity: "5to10",
    riskComfort: "balanced",
    context: {
      source: "gemini",
      model,
      constraints: parsed.constraints,
      unknowns: parsed.unknowns,
    },
  };
}
