import { Fragment } from 'react';
import { ArrowRight, BrainCircuit, Users, Shield, AlertTriangle, Hammer } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';

export default function ArchitecturePage() {
  const pipelineSteps = [
    "User Decision Input",
    "Option & Constraint Extraction",
    "Human Assumption Verification",
    "Structured Trade-off Scoring",
    "LLM Reasoning Layer",
    "30/60/90-Day Assumption-Based Simulation",
    "Risk & Reversibility Analysis",
    "Low-Risk First Experiment"
  ];

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-16 w-full py-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">How Forkwise AI Works</h1>
        <p className="text-xl text-on-surface-variant">
          Built for the USAII Global AI Hackathon 2026
        </p>
      </div>

      {/* Pipeline Section */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-center">Data Pipeline</h2>
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
          {pipelineSteps.map((step, index) => (
            <Fragment key={index}>
              <div className="px-4 py-2 bg-surface-container-low border border-outline-variant/30 rounded-lg font-medium text-center shadow-sm">
                {step}
              </div>
              {index < pipelineSteps.length - 1 && (
                <ArrowRight className="w-4 h-4 text-primary" />
              )}
            </Fragment>
          ))}
        </div>
      </section>

      {/* Explanation Cards */}
      <section className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BrainCircuit className="w-5 h-5 text-primary" />
              AI Reasoning
            </CardTitle>
          </CardHeader>
          <CardContent className="text-on-surface-variant">
            Forkwise AI extracts options, goals, constraints, fears, unknowns, and assumptions, then compares paths using structured trade-off criteria.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Human-in-the-loop
            </CardTitle>
          </CardHeader>
          <CardContent className="text-on-surface-variant">
            Users confirm or edit uncertain assumptions before simulation. High-impact unknowns are highlighted instead of hidden.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Responsible AI
            </CardTitle>
          </CardHeader>
          <CardContent className="text-on-surface-variant">
            Forkwise AI shows uncertainty, risks, assumptions, and failure modes to reduce over-reliance on AI advice.
          </CardContent>
        </Card>

        <Card className="bg-error/5 border-error/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-error">
              <AlertTriangle className="w-5 h-5 text-error" />
              Failure Mode
            </CardTitle>
          </CardHeader>
          <CardContent className="text-on-surface-variant">
            The AI may misread a deadline, overestimate available time, or make uncertain outcomes sound too confident.
          </CardContent>
        </Card>
      </section>

      {/* Full Width Cards */}
      <section className="space-y-6">
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-primary">Mitigation</CardTitle>
          </CardHeader>
          <CardContent className="text-on-surface-variant">
            The system separates assumptions, shows confidence indicators, asks for human verification, and recommends a low-risk experiment instead of a final decision.
          </CardContent>
        </Card>

        <Card className="bg-surface-container">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Hammer className="w-5 h-5" />
              Tool & Data Disclosure
            </CardTitle>
          </CardHeader>
          <CardContent className="text-on-surface-variant">
            This prototype uses AI-assisted development, synthetic student decision scenarios, and structured prompt-based analysis. All AI tools and data sources should be disclosed in the final Devpost submission.
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
