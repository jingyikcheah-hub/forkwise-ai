import { useNavigate, Navigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HelpCircle, AlertCircle, Edit2, ShieldAlert } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useDecision } from '../store/DecisionContext';

export default function DecisionModelPage() {
  const { decisionData } = useDecision();
  const navigate = useNavigate();

  if (!decisionData) {
    return <Navigate to="/intake" replace />;
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Confirmed': return <Badge variant="success" className="gap-1"><CheckCircle2 className="w-3 h-3" /> Confirmed</Badge>;
      case 'Needs verification': return <Badge variant="warning" className="gap-1"><AlertCircle className="w-3 h-3" /> Needs verification</Badge>;
      case 'Unknown': return <Badge variant="destructive" className="gap-1"><HelpCircle className="w-3 h-3" /> Unknown</Badge>;
      case 'Editable': return <Badge variant="secondary" className="gap-1"><Edit2 className="w-3 h-3" /> Editable</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Decision Model</h1>
          <p className="text-on-surface-variant mt-2 max-w-2xl">
            We extracted the structural components of your decision. Please verify the assumptions before simulating.
          </p>
        </div>
        <Button onClick={() => navigate('/dashboard')} className="gap-2">
          Run Simulation <ArrowRight className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column: Core Extraction */}
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader className="pb-4">
              <CardTitle>Extracted Options</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-3">
                {decisionData.options.map((opt, i) => (
                  <div key={i} className="p-3 rounded-lg border border-outline-variant/30 bg-surface-container-low text-sm font-medium">
                    {opt.name}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid sm:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  Detected Goals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {decisionData.goals.map((goal, i) => (
                    <li key={i} className="text-sm flex items-start gap-2 text-on-surface-variant">
                      <span className="text-primary mt-0.5">•</span>
                      {goal}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-amber-600" />
                  Constraints
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {decisionData.constraints.map((constraint, i) => (
                    <li key={i} className="text-sm flex items-start gap-2 text-on-surface-variant">
                      <span className="text-primary mt-0.5">•</span>
                      {constraint}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-4">
                <CardTitle>Unknowns</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {decisionData.unknowns.map((unknown, i) => (
                    <li key={i} className="text-sm flex items-start gap-2 text-on-surface-variant">
                      <HelpCircle className="w-4 h-4 text-error shrink-0 mt-0.5" />
                      {unknown}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-4">
                <CardTitle>Confidence Score</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Input Clarity</span>
                    <span className="font-mono">{decisionData.confidence.input_clarity}%</span>
                  </div>
                  <div className="w-full bg-surface-container rounded-full h-1.5">
                    <div className="bg-primary h-1.5 rounded-full" style={{ width: `${decisionData.confidence.input_clarity}%` }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>Assumption Confidence</span>
                    <span className="font-mono">{decisionData.confidence.assumption_confidence}%</span>
                  </div>
                  <div className="w-full bg-surface-container rounded-full h-1.5">
                    <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${decisionData.confidence.assumption_confidence}%` }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Column: Verification Panel */}
        <div className="space-y-6">
          <Card className="border-primary/20 shadow-md">
            <CardHeader className="bg-primary/5 border-b border-primary/10">
              <CardTitle>Assumptions to Verify</CardTitle>
              <p className="text-xs text-on-surface-variant mt-1">
                The AI needs human judgment to proceed safely.
              </p>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              {decisionData.verification_items.map((item, i) => (
                <div key={i} className="flex flex-col gap-2 p-3 bg-surface-container-low rounded-lg border border-outline-variant/30">
                  <span className="text-sm font-medium">{item.item}</span>
                  <div className="flex justify-end">
                    {getStatusBadge(item.status)}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
