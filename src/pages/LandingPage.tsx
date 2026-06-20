
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BrainCircuit, ArrowRight, Activity, ShieldAlert, RotateCcw } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)]">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20 max-w-5xl mx-auto relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6 max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <BrainCircuit className="w-4 h-4" />
            <span>AI Life & Career Decision Simulator</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-on-surface">
            Big decisions should not feel like guessing.
          </h1>
          
          <p className="text-xl text-on-surface-variant md:px-10 leading-relaxed">
            Forkwise AI helps students simulate academic, career, and life trade-offs before committing to a path.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button size="lg" onClick={() => navigate('/intake')} className="w-full sm:w-auto gap-2">
              Simulate My Decision
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/dashboard')} className="w-full sm:w-auto">
              View Demo Scenario
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Before / After Preview */}
      <section className="px-6 py-16 bg-surface-container-low border-y border-outline-variant/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">From messy choices to structured clarity</h2>
              <div className="space-y-4">
                <Card className="bg-error-container/20 border-error/20">
                  <CardHeader className="py-4">
                    <CardTitle className="text-sm text-error flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-error"></span>
                      Before Forkwise AI
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-on-surface-variant text-sm">
                    "I want to do an internship but also my FYP, and maybe join a hackathon. I have limited time. What if I pick the wrong one and ruin my GPA?"
                  </CardContent>
                </Card>
                <div className="flex justify-center -my-2 relative z-10 text-outline">
                  <ArrowRight className="w-6 h-6 rotate-90 md:rotate-0" />
                </div>
                <Card className="bg-primary/5 border-primary/20">
                  <CardHeader className="py-4">
                    <CardTitle className="text-sm text-primary flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary"></span>
                      After Forkwise AI
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-on-surface-variant space-y-2">
                    <p><strong>Goal:</strong> Build resume, maintain CGPA.</p>
                    <p><strong>Hidden Risk:</strong> Deadline collision between FYP and Hackathon.</p>
                    <p><strong>Recommendation:</strong> Run a 7-day experiment to test FYP progress before committing to the hackathon.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
            
            <div className="hidden md:block">
              {/* Visual abstraction of the dashboard */}
              <div className="bg-surface rounded-2xl shadow-xl border border-outline-variant/30 p-6 space-y-4">
                <div className="flex gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="h-4 w-1/3 bg-surface-container rounded"></div>
                <div className="h-2 w-1/2 bg-surface-container rounded"></div>
                <div className="grid grid-cols-4 gap-2 pt-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-16 bg-surface-container rounded"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Cards */}
      <section className="px-6 py-24 max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold">Why not just use a pros & cons list?</h2>
          <p className="text-on-surface-variant">Life decisions are rarely linear. We help you surface what you don't know.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <Activity className="w-10 h-10 text-primary mb-2" />
              <CardTitle>Model trade-offs</CardTitle>
            </CardHeader>
            <CardContent className="text-on-surface-variant">
              Compare options across career ROI, learning value, time stress, and reversibility instead of just 'good vs bad'.
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <ShieldAlert className="w-10 h-10 text-error mb-2" />
              <CardTitle>Surface hidden risks</CardTitle>
            </CardHeader>
            <CardContent className="text-on-surface-variant">
              Identify opportunity costs, deadline collisions, and unknown variables before they become real problems.
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <RotateCcw className="w-10 h-10 text-green-600 mb-2" />
              <CardTitle>Choose a reversible first step</CardTitle>
            </CardHeader>
            <CardContent className="text-on-surface-variant">
              Stop guessing. Get a customized 7-day low-risk experiment to test the waters before fully committing.
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
