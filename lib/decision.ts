import { z } from "zod";

const ratingSchema = z.number().int().min(1).max(5);

export const prioritySchema = z.enum([
  "Career growth",
  "Learning",
  "Financial security",
  "Stability",
  "Wellbeing",
  "Time flexibility",
]);

export const decisionOptionSchema = z.object({
  id: z.string().min(1).max(80),
  title: z.string().trim().min(2).max(80),
  note: z.string().trim().max(220),
  fit: ratingSchema,
  upside: ratingSchema,
  effort: ratingSchema,
  confidence: ratingSchema,
  reversibility: ratingSchema,
});

export const decisionContextSchema = z.object({
  source: z.enum(["gemini", "manual"]),
  model: z.string().trim().min(1).max(80).optional(),
  constraints: z.array(z.string().trim().min(2).max(180)).max(5).default([]),
  unknowns: z.array(z.string().trim().min(2).max(180)).max(5).default([]),
});

export const decisionInputSchema = z.object({
  situation: z.string().trim().min(20).max(1200),
  options: z.array(decisionOptionSchema).min(2).max(4),
  priorities: z.array(prioritySchema).min(1).max(3),
  capacity: z.enum(["under5", "5to10", "10to20", "20plus"]),
  riskComfort: z.enum(["cautious", "balanced", "bold"]),
  context: decisionContextSchema.optional(),
});

export type Priority = z.infer<typeof prioritySchema>;
export type DecisionOption = z.infer<typeof decisionOptionSchema>;
export type DecisionContext = z.infer<typeof decisionContextSchema>;
export type DecisionInput = z.infer<typeof decisionInputSchema>;

export type ScoredOption = DecisionOption & {
  score: number;
  strengths: string[];
  watchouts: string[];
  breakdown: {
    priorityFit: number;
    potentialUpside: number;
    sustainability: number;
    evidenceQuality: number;
    reversibility: number;
  };
};

export type DecisionResult = {
  recommendation: ScoredOption;
  alternatives: ScoredOption[];
  confidence: number;
  confidenceLabel: "Early signal" | "Moderate" | "Strong";
  headline: string;
  rationale: string;
  unknowns: string[];
  whatCouldChange: string;
  plan: Array<{ day: number; title: string; action: string }>;
  generatedAt: string;
};

const capacityCeiling: Record<DecisionInput["capacity"], number> = {
  under5: 1.5,
  "5to10": 2.5,
  "10to20": 3.5,
  "20plus": 4.5,
};

const weights: Record<
  DecisionInput["riskComfort"],
  { fit: number; upside: number; sustainability: number; confidence: number; reversibility: number }
> = {
  cautious: { fit: 0.31, upside: 0.17, sustainability: 0.2, confidence: 0.17, reversibility: 0.15 },
  balanced: { fit: 0.34, upside: 0.23, sustainability: 0.14, confidence: 0.14, reversibility: 0.15 },
  bold: { fit: 0.34, upside: 0.3, sustainability: 0.1, confidence: 0.12, reversibility: 0.14 },
};

const percent = (rating: number) => Math.round(((rating - 1) / 4) * 100);

function scoreOption(option: DecisionOption, input: DecisionInput): ScoredOption {
  const weight = weights[input.riskComfort];
  const sustainability = 6 - option.effort;
  const weighted =
    option.fit * weight.fit +
    option.upside * weight.upside +
    sustainability * weight.sustainability +
    option.confidence * weight.confidence +
    option.reversibility * weight.reversibility;
  const capacityPenalty = Math.max(0, option.effort - capacityCeiling[input.capacity]) * 4;
  const score = Math.max(0, Math.min(100, Math.round(((weighted - 1) / 4) * 100 - capacityPenalty)));

  const strengths = [
    option.fit >= 4 ? `Strong match for ${input.priorities.join(", ").toLowerCase()}` : null,
    option.upside >= 4 ? "Meaningful potential upside" : null,
    option.effort <= 2 ? "Relatively manageable demand" : null,
    option.confidence >= 4 ? "Supported by information you already know" : null,
    option.reversibility >= 4 ? "Easy to test without locking yourself in" : null,
  ].filter((item): item is string => Boolean(item));

  const watchouts = [
    option.effort >= 4 ? "Could exceed your available time or energy" : null,
    option.confidence <= 2 ? "Relies on important information that is still uncertain" : null,
    option.reversibility <= 2 ? "Harder to change course after committing" : null,
    option.fit <= 2 ? "Weak match with what you said matters most" : null,
  ].filter((item): item is string => Boolean(item));

  return {
    ...option,
    score,
    strengths: strengths.length ? strengths : ["A reasonable option, but the evidence is mixed"],
    watchouts,
    breakdown: {
      priorityFit: percent(option.fit),
      potentialUpside: percent(option.upside),
      sustainability: percent(sustainability),
      evidenceQuality: percent(option.confidence),
      reversibility: percent(option.reversibility),
    },
  };
}

function buildPlan(top: ScoredOption, runnerUp: ScoredOption): DecisionResult["plan"] {
  return [
    { day: 1, title: "Define a good outcome", action: `Write down what success with “${top.title}” would look like after 30 days.` },
    { day: 2, title: "Check the biggest unknown", action: `Verify one fact that could make “${top.title}” less attractive.` },
    { day: 3, title: "Take the smallest real step", action: `Spend 30–60 minutes doing a reversible piece of “${top.title}”.` },
    { day: 4, title: "Measure the real demand", action: "Record the time, energy, and support the step actually required." },
    { day: 5, title: "Keep an alternative alive", action: `Take one small action toward “${runnerUp.title}” so the comparison uses real evidence.` },
    { day: 6, title: "Compare evidence", action: "Review progress, stress, motivation, and opportunity quality—not just excitement." },
    { day: 7, title: "Choose the next commitment", action: "Continue, adjust, or pause based on what the experiment taught you." },
  ];
}

export function analyzeDecision(rawInput: DecisionInput): DecisionResult {
  const input = decisionInputSchema.parse(rawInput);
  const ranked = input.options.map((option) => scoreOption(option, input)).sort((a, b) => b.score - a.score);
  const recommendation = ranked[0];
  const runnerUp = ranked[1];
  const gap = recommendation.score - runnerUp.score;
  const averageEvidence = ranked.reduce((sum, option) => sum + option.confidence, 0) / ranked.length;
  const confidence = Math.max(38, Math.min(92, Math.round(averageEvidence * 15 + Math.min(gap, 20) * 1.1)));
  const confidenceLabel = confidence >= 76 ? "Strong" : confidence >= 58 ? "Moderate" : "Early signal";

  const unknowns = [
    ...(input.context?.unknowns ?? []),
    ...ranked.flatMap((option) => [
      option.confidence <= 3 ? `What evidence would increase confidence in “${option.title}”?` : null,
      option.effort >= 4 ? `Can “${option.title}” fit your real weekly capacity without crowding out recovery?` : null,
    ]),
  ]
    .filter((item): item is string => Boolean(item))
    .filter((item, index, all) => all.indexOf(item) === index)
    .slice(0, 3);

  if (!unknowns.length) {
    unknowns.push("What deadline or outside dependency could change the timing?", "What would make you stop or reconsider after the first week?");
  }

  const closeCall = gap <= 8;
  const whatCouldChange = closeCall
    ? `This is a close comparison. If “${runnerUp.title}” proves easier to sustain or better supported by real evidence, it could become the stronger path.`
    : recommendation.confidence <= 3
      ? `The recommendation depends on uncertain information about “${recommendation.title}”. Verify that information before making an irreversible commitment.`
      : `A major change in your available time, priorities, or evidence about “${runnerUp.title}” would be the clearest reason to revisit this result.`;

  return {
    recommendation,
    alternatives: ranked.slice(1),
    confidence,
    confidenceLabel,
    headline: closeCall ? `${recommendation.title} is the best option to test first` : `${recommendation.title} currently has the strongest fit`,
    rationale: `It offers the best balance of your priorities (${input.priorities.join(", ").toLowerCase()}), expected upside, available capacity, and ability to change course.`,
    unknowns,
    whatCouldChange,
    plan: buildPlan(recommendation, runnerUp),
    generatedAt: new Date().toISOString(),
  };
}
