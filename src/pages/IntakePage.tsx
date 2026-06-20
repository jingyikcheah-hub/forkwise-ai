import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, BrainCircuit } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useDecision } from '../store/DecisionContext';

const DEMO_SCENARIO = "I am a Year 3 Computer Science student deciding whether to focus on internship applications, continue my FYP research, join an AI hackathon, or take a part-time AI job. I want to build a strong resume, maintain my CGPA, and avoid burnout. I have limited time and I’m afraid of choosing the wrong path.";

export default function IntakePage() {
  const [input, setInput] = useState('');
  const { simulateDecision, isLoading } = useDecision();
  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!input.trim()) return;
    await simulateDecision(input);
    navigate('/decision-model');
  };

  return (
    <div className="flex-1 flex items-center justify-center p-6 bg-surface-container-low/50">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl space-y-8"
      >
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">What decision are you facing?</h1>
          <p className="text-on-surface-variant">Dump your thoughts, fears, and constraints below. Forkwise AI will structure it.</p>
        </div>

        <Card className="p-2 border-primary/20 shadow-lg shadow-primary/5">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="E.g., I need to decide between studying abroad next semester or taking an early internship offer. If I go abroad, I might miss out on..."
            className="w-full h-48 p-4 bg-transparent border-none resize-none focus:ring-0 text-lg placeholder:text-on-surface-variant/40"
          />
          
          <div className="flex items-center justify-between p-4 border-t border-outline-variant/20 bg-surface-container/30 rounded-b-xl">
            <div className="text-sm text-on-surface-variant flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Not sure where to start?
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setInput(DEMO_SCENARIO)}
              className="text-xs"
            >
              Load Demo Scenario
            </Button>
          </div>
        </Card>

        <div className="flex justify-end">
          <Button 
            size="lg" 
            onClick={handleGenerate} 
            disabled={!input.trim() || isLoading}
            className="w-full sm:w-auto min-w-[200px]"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                  <BrainCircuit className="w-5 h-5" />
                </motion.div>
                Structuring...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Generate Decision Model
                <ArrowRight className="w-5 h-5" />
              </span>
            )}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
