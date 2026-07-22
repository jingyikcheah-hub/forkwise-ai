"use client";

import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Copy,
  Gauge,
  GraduationCap,
  HeartPulse,
  Info,
  Lightbulb,
  LockKeyhole,
  PencilLine,
  Plus,
  Printer,
  RotateCcw,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
  WalletCards,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { DecisionInput, DecisionOption, DecisionResult, Priority } from "@/lib/decision";
import type { IntakeResponse } from "@/lib/decision-intake";

type Screen = "landing" | "builder" | "results";
type Draft = { input: DecisionInput; updatedAt: string };

const STORAGE_KEY = "forkwise:v2:draft";

const priorities: Array<{
  name: Priority;
  description: string;
  icon: typeof Target;
}> = [
  { name: "Career growth", description: "Future opportunities and experience", icon: TrendingUp },
  { name: "Learning", description: "Skills, depth, and personal development", icon: GraduationCap },
  { name: "Financial security", description: "Income and financial breathing room", icon: WalletCards },
  { name: "Stability", description: "Predictability and lower disruption", icon: ShieldCheck },
  { name: "Wellbeing", description: "Energy, health, and sustainable pace", icon: HeartPulse },
  { name: "Time flexibility", description: "Control over schedule and commitments", icon: Clock3 },
];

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

const emptyInput = (): DecisionInput => ({
  situation: "",
  options: [makeOption("option-1"), makeOption("option-2")],
  priorities: [],
  capacity: "5to10",
  riskComfort: "balanced",
});

const studentExample: DecisionInput = {
  situation:
    "I am deciding whether to focus on internship applications or put most of my available time into my final-year project. I want stronger career opportunities without damaging my academic progress or burning out.",
  options: [
    { ...makeOption("internship", "Focus on internship applications", "Improve my portfolio and apply selectively."), fit: 5, upside: 5, effort: 3, confidence: 3, reversibility: 4 },
    { ...makeOption("fyp", "Prioritise my final-year project", "Protect research time and reach the next milestone."), fit: 4, upside: 4, effort: 3, confidence: 4, reversibility: 4 },
  ],
  priorities: ["Career growth", "Learning", "Wellbeing"],
  capacity: "10to20",
  riskComfort: "balanced",
};

const careerExample: DecisionInput = {
  situation:
    "I have a job offer that gives me immediate experience and income, but I am also considering further study to build deeper expertise. I do not want to close off future opportunities too early.",
  options: [
    { ...makeOption("job", "Accept the job offer", "Start gaining industry experience now."), fit: 4, upside: 4, effort: 4, confidence: 4, reversibility: 3 },
    { ...makeOption("study", "Continue with further study", "Build specialist knowledge before entering full-time work."), fit: 4, upside: 4, effort: 3, confidence: 3, reversibility: 3 },
  ],
  priorities: ["Career growth", "Learning", "Financial security"],
  capacity: "20plus",
  riskComfort: "balanced",
};

const examples = [
  { label: "Internship or final-year project?", icon: BriefcaseBusiness, input: studentExample },
  { label: "Job offer or further study?", icon: GraduationCap, input: careerExample },
];

const stepLabels = ["Your situation", "What matters", "Quick estimate"];

function BranchMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`branch-mark${compact ? " branch-mark--compact" : ""}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

function Header({ onStart, minimal = false, statusText = "Saved on this device" }: { onStart: () => void; minimal?: boolean; statusText?: string }) {
  return (
    <header className="site-header">
      <button className="brand" onClick={() => (window.location.href = "/")} aria-label="Forkwise AI home">
        <BranchMark compact />
        <span>Forkwise AI</span>
      </button>
      {!minimal && (
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#privacy">Privacy</a>
          <button className="button button--small button--outline" onClick={onStart}>Start a decision</button>
        </nav>
      )}
      {minimal && <span className="device-save"><LockKeyhole size={15} /> {statusText}</span>}
    </header>
  );
}

function RatingRow({
  label,
  hint,
  value,
  low,
  high,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  low: string;
  high: string;
  onChange: (value: number) => void;
}) {
  return (
    <div className="rating-row">
      <div className="rating-copy">
        <span>{label}</span>
        <small>{hint}</small>
      </div>
      <div>
        <div className="rating-scale" role="radiogroup" aria-label={label}>
          {[1, 2, 3, 4, 5].map((rating) => (
            <button
              key={rating}
              type="button"
              role="radio"
              aria-checked={value === rating}
              aria-label={`${label}: ${rating} out of 5`}
              className={value === rating ? "is-active" : ""}
              onClick={() => onChange(rating)}
            >
              {rating}
            </button>
          ))}
        </div>
        <div className="scale-labels"><span>{low}</span><span>{high}</span></div>
      </div>
    </div>
  );
}

function Landing({
  onBegin,
  onUnderstand,
  understanding,
  savedDraft,
  onResume,
}: {
  onBegin: (input: DecisionInput) => void;
  onUnderstand: (situation: string) => void;
  understanding: boolean;
  savedDraft: Draft | null;
  onResume: () => void;
}) {
  const [situation, setSituation] = useState("");
  const selectedExample = examples.find((example) => example.input.situation === situation);

  const begin = () => {
    const matched = examples.find((example) => example.input.situation === situation);
    if (matched) {
      onBegin(structuredClone(matched.input));
      return;
    }
    onUnderstand(situation.trim());
  };

  return (
    <div className="landing-page">
      <Header onStart={() => onBegin(emptyInput())} />
      <main>
        {savedDraft && (
          <div className="resume-bar" role="status">
            <span><RotateCcw size={17} /> You have an unfinished decision from {new Date(savedDraft.updatedAt).toLocaleDateString()}.</span>
            <button onClick={onResume}>Continue where I left off <ArrowRight size={16} /></button>
          </div>
        )}
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={15} /> Clearer choices, without giving up control</span>
            <h1 id="hero-title">Not sure which path to take? Start here.</h1>
            <p>You do not need to have everything figured out. Tell us what you are weighing, and Forkwise will help you see the options clearly.</p>
            <div className="trust-line"><ShieldCheck size={18} /><span>No account required. Avoid entering sensitive personal details.</span></div>
          </div>

          <div className="composer-card">
            <label htmlFor="decision-input">What are you deciding?</label>
            <textarea
              id="decision-input"
              value={situation}
              onChange={(event) => setSituation(event.target.value)}
              placeholder="Describe the choice in your own words…"
              rows={5}
              maxLength={1200}
            />
            <div className="example-block">
              <span>Try an example</span>
              <div className="example-chips">
                {examples.map(({ label, icon: Icon, input }) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={selectedExample?.input.situation === input.situation}
                    onClick={() => setSituation(input.situation)}
                  >
                    <Icon size={19} /> {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="composer-action">
              <span>{situation.trim().length < 20 && situation.length > 0 ? "Add a little more detail to continue" : "Usually takes about 3 minutes"}</span>
              <button className="button button--primary" onClick={begin} disabled={situation.trim().length < 20 || understanding}>
                {understanding ? <><span className="spinner" /> Understanding your decision…</> : <>Help me compare <ArrowRight size={19} /></>}
              </button>
            </div>
            <button
              className="manual-link"
              type="button"
              disabled={understanding}
              onClick={() => onBegin({ ...emptyInput(), situation: situation.trim() })}
            >
              Skip AI and enter my choices myself
            </button>
            <div className="privacy-strip" id="privacy"><LockKeyhole size={18} /> Gemini structures your text. Forkwise does not store the request.</div>
          </div>
        </section>

        <section className="benefits" aria-label="What Forkwise helps with">
          <article><span className="benefit-icon benefit-icon--green"><Scale /></span><div><h2>See the trade-offs</h2><p>Compare what matters side by side.</p></div></article>
          <article><span className="benefit-icon benefit-icon--violet"><Search /></span><div><h2>Check the unknowns</h2><p>Spot assumptions worth testing.</p></div></article>
          <article><span className="benefit-icon benefit-icon--green"><CalendarDays /></span><div><h2>Get a 7-day test</h2><p>Try a small step before you commit.</p></div></article>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="section-heading"><span className="eyebrow">How it works</span><h2>A useful answer starts with your judgment.</h2><p>Forkwise structures the comparison. You provide the context that software cannot know for you.</p></div>
          <div className="how-grid">
            <article><span>1</span><h3>Describe the decision</h3><p>Name the choices and explain what is making the decision difficult.</p></article>
            <article><span>2</span><h3>Estimate what you know</h3><p>Use simple ratings for fit, effort, confidence, and reversibility.</p></article>
            <article><span>3</span><h3>Test before committing</h3><p>Receive an explainable comparison and a low-risk seven-day experiment.</p></article>
          </div>
        </section>
      </main>
      <footer className="site-footer"><span><BranchMark compact /> Forkwise AI</span><p>Decision support, not a replacement for human judgment.</p></footer>
    </div>
  );
}

function Builder({
  input,
  setInput,
  step,
  setStep,
  onAnalyse,
  analysing,
  error,
  notice,
  onExit,
}: {
  input: DecisionInput;
  setInput: (input: DecisionInput) => void;
  step: number;
  setStep: (step: number) => void;
  onAnalyse: () => void;
  analysing: boolean;
  error: string;
  notice: string;
  onExit: () => void;
}) {
  const [validation, setValidation] = useState("");

  const updateOption = (id: string, patch: Partial<DecisionOption>) => {
    setInput({ ...input, options: input.options.map((option) => option.id === id ? { ...option, ...patch } : option) });
  };

  const next = () => {
    if (step === 0) {
      if (input.situation.trim().length < 20) return setValidation("Please add a little more detail about the decision.");
      if (input.options.some((option) => option.title.trim().length < 2)) return setValidation("Please give each choice a clear name.");
    }
    if (step === 1 && input.priorities.length === 0) return setValidation("Choose at least one thing that matters to you.");
    setValidation("");
    setStep(Math.min(2, step + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const togglePriority = (priority: Priority) => {
    const selected = input.priorities.includes(priority);
    if (!selected && input.priorities.length >= 3) {
      setValidation("Choose up to three priorities so the comparison stays focused.");
      return;
    }
    setValidation("");
    setInput({ ...input, priorities: selected ? input.priorities.filter((item) => item !== priority) : [...input.priorities, priority] });
  };

  const removeContextItem = (key: "constraints" | "unknowns", index: number) => {
    if (!input.context) return;
    setInput({
      ...input,
      context: { ...input.context, [key]: input.context[key].filter((_, itemIndex) => itemIndex !== index) },
    });
  };

  return (
    <div className="workspace-page">
      <Header onStart={onExit} minimal />
      <main className="builder-shell">
        <button className="quiet-back" onClick={onExit}><ArrowLeft size={17} /> Back to home</button>
        <div className="progress-header">
          <div><span>Step {step + 1} of 3</span><h1>{stepLabels[step]}</h1></div>
          <ol className="progress-steps" aria-label="Decision setup progress">
            {stepLabels.map((label, index) => <li key={label} className={index === step ? "is-current" : index < step ? "is-complete" : ""}><span>{index < step ? <Check size={14} /> : index + 1}</span><em>{label}</em></li>)}
          </ol>
        </div>

        {notice && <div className="workspace-notice" role="status"><Info size={18} /><span>{notice}</span></div>}

        <section className="builder-card">
          {step === 0 && (
            <div className="step-content">
              <div className="step-intro"><h2>What choice are you facing?</h2><p>Use your own words. There is no perfect way to explain it.</p></div>
              {input.context?.source === "gemini" && (
                <div className="ai-review-card">
                  <div className="ai-review-heading">
                    <span><Sparkles size={18} /></span>
                    <div><strong>Gemini drafted this structure</strong><p>Review and correct the choices below. Gemini did not score them or choose a winner.</p></div>
                  </div>
                  <div className="ai-context-grid">
                    <div>
                      <h3>Constraints noticed</h3>
                      {input.context.constraints.length ? input.context.constraints.map((item, index) => (
                        <span className="context-chip" key={`${item}-${index}`}>{item}<button type="button" aria-label={`Remove constraint: ${item}`} onClick={() => removeContextItem("constraints", index)}><Trash2 size={13} /></button></span>
                      )) : <small>None found — add important limits in your situation if needed.</small>}
                    </div>
                    <div>
                      <h3>Questions to verify</h3>
                      {input.context.unknowns.length ? input.context.unknowns.map((item, index) => (
                        <span className="context-chip context-chip--violet" key={`${item}-${index}`}>{item}<button type="button" aria-label={`Remove question: ${item}`} onClick={() => removeContextItem("unknowns", index)}><Trash2 size={13} /></button></span>
                      )) : <small>No major unknowns were extracted.</small>}
                    </div>
                  </div>
                </div>
              )}
              <label className="field-label" htmlFor="situation">Your situation</label>
              <textarea id="situation" className="large-input" value={input.situation} onChange={(event) => setInput({ ...input, situation: event.target.value })} rows={5} maxLength={1200} />
              <div className="options-heading"><div><h3>What are your choices?</h3><p>Add two to four realistic options.</p></div>{input.options.length < 4 && <button className="text-button" onClick={() => setInput({ ...input, options: [...input.options, makeOption(`option-${Date.now()}`)] })}><Plus size={17} /> Add another choice</button>}</div>
              <div className="option-inputs">
                {input.options.map((option, index) => (
                  <div className="option-input-card" key={option.id}>
                    <div className="option-number">{index + 1}</div>
                    <div className="option-fields">
                      <label>Choice name<input value={option.title} placeholder={index === 0 ? "e.g. Accept the internship" : "e.g. Focus on my project"} maxLength={80} onChange={(event) => updateOption(option.id, { title: event.target.value })} /></label>
                      <label>Helpful detail <span>(optional)</span><input value={option.note} placeholder="What would this involve?" maxLength={220} onChange={(event) => updateOption(option.id, { note: event.target.value })} /></label>
                    </div>
                    {input.options.length > 2 && <button className="icon-button" aria-label={`Remove ${option.title || `choice ${index + 1}`}`} onClick={() => setInput({ ...input, options: input.options.filter((item) => item.id !== option.id) })}><Trash2 size={17} /></button>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="step-content">
              <div className="step-intro"><h2>What matters most right now?</h2><p>Choose up to three priorities. Keeping the list short makes the result easier to trust.</p></div>
              <div className="priority-grid">
                {priorities.map(({ name, description, icon: Icon }) => {
                  const selected = input.priorities.includes(name);
                  return <button key={name} type="button" aria-pressed={selected} className={selected ? "is-selected" : ""} onClick={() => togglePriority(name)}><span className="priority-icon"><Icon size={21} /></span><span><strong>{name}</strong><small>{description}</small></span>{selected && <Check className="priority-check" size={17} />}</button>;
                })}
              </div>
              <div className="two-column-fields">
                <fieldset><legend>How much time can you realistically give this each week?</legend><div className="choice-pills">{[["under5", "Under 5 hours"], ["5to10", "5–10 hours"], ["10to20", "10–20 hours"], ["20plus", "20+ hours"]].map(([value, label]) => <button key={value} type="button" aria-pressed={input.capacity === value} className={input.capacity === value ? "is-selected" : ""} onClick={() => setInput({ ...input, capacity: value as DecisionInput["capacity"] })}>{label}</button>)}</div></fieldset>
                <fieldset><legend>How comfortable are you with uncertainty?</legend><div className="choice-pills">{[["cautious", "Prefer lower risk"], ["balanced", "Balance both"], ["bold", "Accept more risk"]].map(([value, label]) => <button key={value} type="button" aria-pressed={input.riskComfort === value} className={input.riskComfort === value ? "is-selected" : ""} onClick={() => setInput({ ...input, riskComfort: value as DecisionInput["riskComfort"] })}>{label}</button>)}</div></fieldset>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="step-content">
              <div className="step-intro"><h2>Make a quick estimate</h2><p>These are starting estimates, not facts. Choose what feels most realistic today.</p></div>
              <div className="estimate-note"><Info size={18} /><span>Use 1 for low and 5 for high. Forkwise will clearly show when limited information makes the result uncertain.</span></div>
              <div className="estimate-list">
                {input.options.map((option, index) => (
                  <article className="estimate-card" key={option.id}>
                    <div className="estimate-title"><span>{index + 1}</span><div><h3>{option.title}</h3>{option.note && <p>{option.note}</p>}</div></div>
                    <RatingRow label="Fit with your priorities" hint="How well does this match what matters most?" value={option.fit} low="Weak fit" high="Strong fit" onChange={(value) => updateOption(option.id, { fit: value })} />
                    <RatingRow label="Potential upside" hint="How valuable could a good outcome be?" value={option.upside} low="Limited" high="High" onChange={(value) => updateOption(option.id, { upside: value })} />
                    <RatingRow label="Time and energy needed" hint="How demanding would this be each week?" value={option.effort} low="Light" high="Heavy" onChange={(value) => updateOption(option.id, { effort: value })} />
                    <RatingRow label="Confidence in your information" hint="How much do you actually know versus assume?" value={option.confidence} low="Uncertain" high="Well known" onChange={(value) => updateOption(option.id, { confidence: value })} />
                    <RatingRow label="Easy to change course" hint="Could you reverse or adjust this choice?" value={option.reversibility} low="Hard" high="Easy" onChange={(value) => updateOption(option.id, { reversibility: value })} />
                  </article>
                ))}
              </div>
            </div>
          )}

          {(validation || error) && <div className="form-error" role="alert"><CircleHelp size={18} /> {validation || error}</div>}
          <div className="builder-actions">
            <button className="button button--outline" disabled={step === 0 || analysing} onClick={() => { setValidation(""); setStep(step - 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}><ArrowLeft size={18} /> Previous</button>
            {step < 2 ? <button className="button button--primary" onClick={next}>{step === 0 && input.context?.source === "gemini" ? "Confirm and continue" : "Continue"} <ArrowRight size={18} /></button> : <button className="button button--primary" disabled={analysing} onClick={onAnalyse}>{analysing ? <><span className="spinner" /> Comparing your options…</> : <>See my comparison <Sparkles size={18} /></>}</button>}
          </div>
        </section>
        <p className="builder-safety"><LockKeyhole size={14} /> Your draft is saved only in this browser. Forkwise does not create a public profile.</p>
      </main>
    </div>
  );
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  return <div className="score-row"><div><span>{label}</span><strong>{value}%</strong></div><div className="score-track"><span style={{ width: `${value}%` }} /></div></div>;
}

function Results({
  input,
  result,
  onEdit,
  onNew,
}: {
  input: DecisionInput;
  result: DecisionResult;
  onEdit: () => void;
  onNew: () => void;
}) {
  const [checkedDays, setCheckedDays] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);
  const ranked = [result.recommendation, ...result.alternatives];

  const summary = useMemo(() => [
    `Forkwise comparison: ${input.situation}`,
    `Current direction: ${result.recommendation.title} (${result.recommendation.score}/100 fit score)`,
    `Confidence: ${result.confidenceLabel} (${result.confidence}%)`,
    `Why: ${result.rationale}`,
    `What could change it: ${result.whatCouldChange}`,
    `First step: ${result.plan[0].action}`,
    "Note: This is decision support, not a guaranteed outcome.",
  ].join("\n\n"), [input.situation, result]);

  const copySummary = async () => {
    await navigator.clipboard.writeText(summary);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="results-page">
      <Header onStart={onNew} minimal statusText="No public profile" />
      <main className="results-shell">
        <div className="results-topbar"><button className="quiet-back" onClick={onEdit}><PencilLine size={16} /> Edit my answers</button><div><button className="icon-text-button" onClick={copySummary}>{copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "Copied" : "Copy summary"}</button><button className="icon-text-button" onClick={() => window.print()}><Printer size={16} /> Print</button></div></div>

        <section className="recommendation-card">
          <div className="recommendation-main">
            <span className="result-label"><Sparkles size={15} /> Your current direction</span>
            <h1>{result.headline}</h1>
            <p>{result.rationale}</p>
            <div className="recommendation-badges"><span><Target size={16} /> Fit score <strong>{result.recommendation.score}/100</strong></span><span><Gauge size={16} /> Confidence <strong>{result.confidenceLabel}</strong></span></div>
          </div>
          <div className="why-panel"><h2>Why this stands out</h2><ul>{result.recommendation.strengths.slice(0, 3).map((strength) => <li key={strength}><Check size={17} /> {strength}</li>)}</ul><p><Info size={15} /> A higher score means a better fit with your answers—not a guaranteed outcome.</p></div>
        </section>

        <div className="results-grid">
          <section className="results-section comparison-section">
            <div className="results-heading"><div><span className="section-icon"><BarChart3 size={20} /></span><div><h2>How the options compare</h2><p>The same five factors were applied to every choice.</p></div></div></div>
            <div className="ranked-list">
              {ranked.map((option, index) => (
                <details className={`rank-card${index === 0 ? " is-top" : ""}`} key={option.id} open={index === 0}>
                  <summary><span className="rank-number">{index + 1}</span><span className="rank-title"><strong>{option.title}</strong><small>{index === 0 ? "Strongest current fit" : `${result.recommendation.score - option.score} points behind`}</small></span><span className="rank-score">{option.score}<small>/100</small></span><ChevronDown className="rank-chevron" size={18} /></summary>
                  <div className="rank-details">
                    <ScoreBar label="Priority fit" value={option.breakdown.priorityFit} />
                    <ScoreBar label="Potential upside" value={option.breakdown.potentialUpside} />
                    <ScoreBar label="Sustainability" value={option.breakdown.sustainability} />
                    <ScoreBar label="Evidence quality" value={option.breakdown.evidenceQuality} />
                    <ScoreBar label="Easy to reverse" value={option.breakdown.reversibility} />
                    {option.watchouts.length > 0 && <div className="watchout"><strong>Watch for</strong>{option.watchouts.map((item) => <span key={item}>{item}</span>)}</div>}
                  </div>
                </details>
              ))}
            </div>
          </section>

          <aside className="results-aside">
            <section className="unknowns-card"><span className="section-icon section-icon--violet"><Search size={20} /></span><h2>Check before you commit</h2><p>These answers could materially change the comparison.</p><ul>{result.unknowns.map((unknown) => <li key={unknown}><CircleHelp size={16} /> {unknown}</li>)}</ul></section>
            <section className="change-card"><Lightbulb size={20} /><div><h2>What could change the result?</h2><p>{result.whatCouldChange}</p></div></section>
          </aside>
        </div>

        <section className="experiment-section">
          <div className="experiment-intro"><span className="section-icon"><CalendarDays size={21} /></span><span className="eyebrow">Your low-risk next step</span><h2>Test {result.recommendation.title.toLowerCase()} for seven days</h2><p>Gather real evidence before making a larger commitment. Check off each step as you go.</p><div className="experiment-progress"><span>{checkedDays.length} of 7 complete</span><div><i style={{ width: `${(checkedDays.length / 7) * 100}%` }} /></div></div></div>
          <div className="day-list">
            {result.plan.map((item) => {
              const checked = checkedDays.includes(item.day);
              return <button key={item.day} type="button" className={checked ? "is-checked" : ""} onClick={() => setCheckedDays(checked ? checkedDays.filter((day) => day !== item.day) : [...checkedDays, item.day])}><span className="day-check">{checked ? <Check size={16} /> : item.day}</span><span><strong>Day {item.day}: {item.title}</strong><small>{item.action}</small></span></button>;
            })}
          </div>
        </section>

        <section className="responsible-note"><ShieldCheck size={21} /><div><h2>You make the final decision</h2><p>{input.context?.source === "gemini" ? "Gemini helped structure your original description; it did not calculate the ranking. " : ""}Forkwise compares the ratings you confirmed using a transparent rule-based model. It cannot know future outcomes, missing circumstances, or facts that still need verification. Do not use it as the sole basis for medical, legal, financial, or safety-critical decisions.</p></div></section>
        <div className="results-actions"><button className="button button--outline" onClick={onEdit}><PencilLine size={17} /> Adjust my answers</button><button className="button button--primary" onClick={onNew}>Start a new decision <ArrowRight size={17} /></button></div>
      </main>
    </div>
  );
}

export function DecisionApp() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [step, setStep] = useState(0);
  const [input, setInput] = useState<DecisionInput>(emptyInput);
  const [result, setResult] = useState<DecisionResult | null>(null);
  const [savedDraft, setSavedDraft] = useState<Draft | null>(null);
  const [analysing, setAnalysing] = useState(false);
  const [understanding, setUnderstanding] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) setSavedDraft(JSON.parse(raw) as Draft);
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (screen !== "builder") return;
    const draft = { input, updatedAt: new Date().toISOString() };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  }, [input, screen]);

  const begin = (nextInput: DecisionInput, nextNotice = "") => {
    setInput(nextInput);
    setResult(null);
    setError("");
    setNotice(nextNotice);
    setStep(0);
    setScreen("builder");
    window.scrollTo({ top: 0 });
  };

  const understand = async (situation: string) => {
    setUnderstanding(true);
    setError("");
    try {
      const response = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ situation }),
      });
      const payload = await response.json() as IntakeResponse & { error?: string };
      if (!response.ok || !payload.data) throw new Error(payload.error || "Unable to understand this decision.");
      begin(payload.data, payload.notice || "");
    } catch {
      begin(
        { ...emptyInput(), situation },
        "AI-assisted setup is temporarily unavailable, so we opened the manual builder. Nothing you entered was lost.",
      );
    } finally {
      setUnderstanding(false);
    }
  };

  const analyse = async () => {
    setAnalysing(true);
    setError("");
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const payload = await response.json() as { data?: DecisionResult; error?: string };
      if (!response.ok || !payload.data) throw new Error(payload.error || "Unable to compare these options.");
      setResult(payload.data);
      setScreen("results");
      window.localStorage.removeItem(STORAGE_KEY);
      setSavedDraft(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We could not compare these options. Please try again.");
    } finally {
      setAnalysing(false);
    }
  };

  if (screen === "builder") return <Builder input={input} setInput={setInput} step={step} setStep={setStep} onAnalyse={analyse} analysing={analysing} error={error} notice={notice} onExit={() => { const draft = { input, updatedAt: new Date().toISOString() }; setSavedDraft(draft); window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft)); setScreen("landing"); }} />;
  if (screen === "results" && result) return <Results input={input} result={result} onEdit={() => { setStep(2); setScreen("builder"); }} onNew={() => begin(emptyInput())} />;
  return <Landing onBegin={begin} onUnderstand={understand} understanding={understanding} savedDraft={savedDraft} onResume={() => { if (savedDraft) begin(savedDraft.input); }} />;
}
