import React, { createContext, useContext, useState, useEffect } from 'react';
import { demoDecisionData } from '../data/demoDecision';

// Define the shape based on demoDecision.ts
export type DecisionData = typeof demoDecisionData;

interface DecisionContextType {
  decisionData: DecisionData | null;
  setDecisionData: (data: DecisionData | null) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  simulateDecision: (input: string) => Promise<void>;
}

const DecisionContext = createContext<DecisionContextType | undefined>(undefined);

export const DecisionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [decisionData, setDecisionDataState] = useState<DecisionData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('forkwise_decision_data');
    if (saved) {
      try {
        setDecisionDataState(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved decision data", e);
      }
    } else {
        // Fallback to default demo scenario when directly accessing
        setDecisionDataState(demoDecisionData);
    }
  }, []);

  const setDecisionData = (data: DecisionData | null) => {
    setDecisionDataState(data);
    if (data) {
      localStorage.setItem('forkwise_decision_data', JSON.stringify(data));
    } else {
      localStorage.removeItem('forkwise_decision_data');
    }
  };

  const simulateDecision = async (input: string) => {
    setIsLoading(true);
    // Mock network delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // In a real integration, this would call /api/simulate-decision
    // For now, deterministic mock AI returns the demo data with the actual input
    setDecisionData({
      ...demoDecisionData,
      decision_summary: input
    });
    setIsLoading(false);
  };

  return (
    <DecisionContext.Provider value={{ decisionData, setDecisionData, isLoading, setIsLoading, simulateDecision }}>
      {children}
    </DecisionContext.Provider>
  );
};

export const useDecision = () => {
  const context = useContext(DecisionContext);
  if (context === undefined) {
    throw new Error('useDecision must be used within a DecisionProvider');
  }
  return context;
};
