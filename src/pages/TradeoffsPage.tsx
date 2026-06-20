
import { HelpCircle, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';

export default function TradeoffsPage() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12 w-full py-12">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">Why not simply choose the highest-scoring option?</h1>
        <p className="text-xl text-on-surface-variant max-w-2xl mx-auto">
          Forkwise AI explains rejected alternatives and hidden trade-offs so users do not over-trust a single score.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-l-4 border-l-amber-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-500" />
              Why not AI Hackathon Project first?
            </CardTitle>
          </CardHeader>
          <CardContent className="text-on-surface-variant">
            High portfolio upside, but current workload collision and burnout risk are high. It is better to test MVP feasibility before committing.
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-blue-500" />
              Why not Part-time AI Job first?
            </CardTitle>
          </CardHeader>
          <CardContent className="text-on-surface-variant">
            Useful for real-world experience and income, but weekly commitment may create hidden academic pressure.
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-purple-500" />
              Why not FYP Research Focus only?
            </CardTitle>
          </CardHeader>
          <CardContent className="text-on-surface-variant">
            Strong academic value, but may reduce near-term career exposure if internship preparation is ignored.
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-green-500" />
              Why not Software Engineering Internship Focus only?
            </CardTitle>
          </CardHeader>
          <CardContent className="text-on-surface-variant">
            Strong career value, but depending fully on external responses may create uncertainty. FYP still needs protected progress.
          </CardContent>
        </Card>
      </div>

      <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 text-center space-y-4">
        <h3 className="font-bold text-lg text-primary">Conclusion</h3>
        <p className="text-on-surface-variant flex items-center justify-center gap-2">
          Recommended approach: <ArrowRight className="w-4 h-4 text-primary" /> gather evidence first, then commit.
        </p>
      </div>
    </div>
  );
}
