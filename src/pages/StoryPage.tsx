
import { Sparkles, CloudRain } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';

export default function StoryPage() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12 w-full py-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">From confusion to clarity</h1>
        <p className="text-xl text-on-surface-variant max-w-2xl mx-auto">
          The impact of structured decision support.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card className="bg-error/5 border-error/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-error">
              <CloudRain className="w-6 h-6" />
              Before Forkwise AI
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4 text-on-surface-variant">
              <li className="flex items-start gap-2">
                <span className="text-error mt-1">•</span>
                User feels overwhelmed
              </li>
              <li className="flex items-start gap-2">
                <span className="text-error mt-1">•</span>
                Options are unclear
              </li>
              <li className="flex items-start gap-2">
                <span className="text-error mt-1">•</span>
                Risks are hidden
              </li>
              <li className="flex items-start gap-2">
                <span className="text-error mt-1">•</span>
                Decision is based on fear or pressure
              </li>
              <li className="flex items-start gap-2">
                <span className="text-error mt-1">•</span>
                No clear first step
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Sparkles className="w-6 h-6" />
              After Forkwise AI
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4 text-on-surface-variant">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                Options are structured
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                Assumptions are visible
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                Risks are surfaced
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                Trade-offs are compared
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                User runs a low-risk experiment before committing
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="bg-surface-container rounded-2xl p-8 border border-outline-variant/30 text-center space-y-4">
        <h3 className="font-bold text-lg text-on-surface">Decision Impact Statement</h3>
        <p className="text-on-surface-variant italic text-lg leading-relaxed max-w-2xl mx-auto border-l-4 border-primary pl-4 text-left">
          “Forkwise AI changes the user’s outcome by turning a vague, stressful decision into a structured, explainable, and reversible decision process.”
        </p>
      </div>
    </div>
  );
}
