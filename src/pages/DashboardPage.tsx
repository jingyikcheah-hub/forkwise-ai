
import { useDecision } from '../store/DecisionContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { BrainCircuit, Info, ShieldAlert, ArrowRight, ShieldCheck, Activity, CheckCircle2, RotateCcw } from 'lucide-react';

export default function DashboardPage() {
  const { decisionData } = useDecision();

  if (!decisionData) {
    return <div className="p-6">No decision data available. Please go back to Intake.</div>;
  }

  return (
    <div className="flex-1 bg-surface-container-low/50 p-6">
      <div className="max-w-[1600px] mx-auto space-y-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Decision Simulation Dashboard</h1>
            <p className="text-on-surface-variant mt-1">
              Compare possible paths using structured trade-off scoring, assumption-based simulation, and human verification.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="gap-1 bg-surface"><BrainCircuit className="w-3 h-3" /> Structured AI reasoning</Badge>
            <Badge variant="outline" className="gap-1 bg-surface"><ShieldCheck className="w-3 h-3" /> Human-verified assumptions</Badge>
            <Badge variant="outline" className="gap-1 bg-surface"><Info className="w-3 h-3" /> Responsible decision support</Badge>
            <Badge variant="outline" className="gap-1 bg-surface text-amber-700 border-amber-200"><ShieldAlert className="w-3 h-3" /> Not final advice</Badge>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Context */}
          <div className="lg:col-span-3 space-y-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">User Decision Summary</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                <p className="italic border-l-2 border-primary/30 pl-3 py-1 text-on-surface-variant">
                  "{decisionData.decision_summary}"
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-on-surface-variant">Extracted Parameters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-xs font-semibold mb-2">Options</h4>
                  <ul className="space-y-1">
                    {decisionData.options.map((o, i) => (
                      <li key={i} className="text-xs bg-surface-container py-1 px-2 rounded">{o.name}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold mb-2">Goals</h4>
                  <ul className="space-y-1">
                    {decisionData.goals.map((g, i) => <li key={i} className="text-xs flex items-center gap-1 text-on-surface-variant"><span className="w-1 h-1 rounded-full bg-primary"></span>{g}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold mb-2">Constraints</h4>
                  <ul className="space-y-1">
                    {decisionData.constraints.map((c, i) => <li key={i} className="text-xs flex items-center gap-1 text-on-surface-variant"><span className="w-1 h-1 rounded-full bg-error"></span>{c}</li>)}
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                  <Info className="w-4 h-4" /> Why this is not a pros/cons list
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-on-surface-variant leading-relaxed">
                Forkwise AI compares each option across goals, constraints, uncertainty, reversibility, risk, and time horizon instead of giving generic advice.
              </CardContent>
            </Card>
          </div>

          {/* Center Column: Simulator */}
          <div className="lg:col-span-6 space-y-6">
            <Card className="overflow-hidden">
              <CardHeader className="bg-surface-container border-b border-outline-variant/20 pb-4">
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  4-Option Trade-off Simulator
                </CardTitle>
              </CardHeader>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-surface-container-low text-xs uppercase text-on-surface-variant border-b border-outline-variant/30">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Option</th>
                      <th className="px-2 py-3 font-semibold text-center">Career ROI</th>
                      <th className="px-2 py-3 font-semibold text-center">Learning Value</th>
                      <th className="px-2 py-3 font-semibold text-center">Academic Risk</th>
                      <th className="px-2 py-3 font-semibold text-center">Time Stress</th>
                      <th className="px-2 py-3 font-semibold text-center">Reversibility</th>
                      <th className="px-2 py-3 font-semibold text-center">Uncertainty</th>
                      <th className="px-4 py-3 font-bold text-center">Overall Fit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {decisionData.options.map((opt, i) => (
                      <tr key={i} className="border-b border-outline-variant/10 hover:bg-surface-container-low/50 transition-colors">
                        <td className="px-4 py-3 font-medium text-xs">{opt.name}</td>
                        <td className="px-2 py-3 text-center">{opt.career_roi}</td>
                        <td className="px-2 py-3 text-center">{opt.learning_value}</td>
                        <td className="px-2 py-3 text-center">{opt.academic_risk}</td>
                        <td className="px-2 py-3 text-center">{opt.time_stress}</td>
                        <td className="px-2 py-3 text-center text-xs">
                          <span className={opt.reversibility === 'High' ? 'text-green-600' : opt.reversibility === 'Low' ? 'text-error' : 'text-amber-600'}>{opt.reversibility}</span>
                        </td>
                        <td className="px-2 py-3 text-center text-xs">
                          <span className={opt.uncertainty === 'Low' ? 'text-green-600' : opt.uncertainty === 'High' ? 'text-error' : 'text-amber-600'}>{opt.uncertainty}</span>
                        </td>
                        <td className="px-4 py-3 text-center font-bold text-primary">{opt.overall_fit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>30/60/90-Day What-If Simulation</CardTitle>
                <p className="text-xs text-on-surface-variant">Outcomes are probabilistic. Outcomes are not certain.</p>
              </CardHeader>
              <CardContent className="space-y-6">
                {decisionData.simulations.map((sim, i) => (
                  <div key={i} className="space-y-2">
                    <h4 className="text-sm font-bold border-b border-outline-variant/20 pb-1">{sim.option}</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-surface-container-low p-3 rounded-lg text-xs space-y-1">
                        <div className="font-semibold text-on-surface-variant uppercase tracking-wider mb-2 flex items-center gap-1"><RotateCcw className="w-3 h-3"/> 30 Days</div>
                        <p>{sim.day_30}</p>
                      </div>
                      <div className="bg-surface-container-low p-3 rounded-lg text-xs space-y-1">
                        <div className="font-semibold text-on-surface-variant uppercase tracking-wider mb-2 flex items-center gap-1"><RotateCcw className="w-3 h-3"/> 60 Days</div>
                        <p>{sim.day_60}</p>
                      </div>
                      <div className="bg-surface-container-low p-3 rounded-lg text-xs space-y-1">
                        <div className="font-semibold text-on-surface-variant uppercase tracking-wider mb-2 flex items-center gap-1"><RotateCcw className="w-3 h-3"/> 90 Days</div>
                        <p>{sim.day_90}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Risks & Verification */}
          <div className="lg:col-span-3 space-y-6">
            <Card>
              <CardHeader className="pb-3 bg-error/5 border-b border-error/10">
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-error flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4" /> Risk Map
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4 h-[400px] overflow-y-auto">
                {decisionData.risks.map((risk, i) => (
                  <div key={i} className="border-b border-outline-variant/20 pb-3 last:border-0 last:pb-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-xs font-bold">{risk.name}</h4>
                      <Badge variant={risk.level.includes('High') ? 'destructive' : 'warning'} className="text-[10px] px-1 py-0">{risk.level}</Badge>
                    </div>
                    <p className="text-[11px] text-on-surface-variant mb-1">{risk.explanation}</p>
                    <p className="text-[11px] text-primary bg-primary/5 p-1 rounded"><strong>Mitigation:</strong> {risk.mitigation}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold uppercase tracking-wider">Reversibility</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {decisionData.reversibility_notes.map((rev, i) => (
                    <li key={i} className="text-xs">
                      <div className="font-medium mb-0.5">{rev.option}</div>
                      <div className="text-on-surface-variant flex items-center gap-1">
                        <ArrowRight className="w-3 h-3 text-primary" /> {rev.note}
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <div className="p-4 rounded-xl border border-outline-variant/40 bg-surface text-xs text-on-surface-variant flex gap-3">
              <Info className="w-5 h-5 text-primary shrink-0" />
              <p><strong>Guardrail:</strong> {decisionData.responsible_ai_note}</p>
            </div>
          </div>
        </div>

        {/* Bottom Section: 7-Day Experiment */}
        <div className="pt-6">
          <Card className="bg-surface-container border-primary/20 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3">
                <BrainCircuit className="w-8 h-8 text-primary" />
                {decisionData.recommended_experiment.title}
              </CardTitle>
              <p className="text-on-surface-variant">Instead of choosing blindly, reduce uncertainty with a short evidence-gathering sprint.</p>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-7 gap-4 mb-6">
                {decisionData.recommended_experiment.days.map((d, i) => (
                  <div key={i} className="bg-surface p-4 rounded-xl border border-outline-variant/30 shadow-sm relative z-10 hover:border-primary/40 transition-colors">
                    <div className="text-primary font-bold text-sm mb-2 uppercase tracking-wider">Day {d.day}</div>
                    <div className="text-xs text-on-surface">{d.action}</div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-surface rounded-xl border border-outline-variant/30">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm mb-1">Decision Checkpoint</h4>
                    <p className="text-xs text-on-surface-variant">{decisionData.recommended_experiment.checkpoint}</p>
                  </div>
                </div>
                <button className="px-6 py-2.5 bg-primary text-on-primary rounded-full font-medium text-sm whitespace-nowrap hover:bg-primary/90 transition-colors shadow-sm">
                  Start 7-Day Experiment
                </button>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
