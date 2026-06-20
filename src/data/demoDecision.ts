export const demoDecisionData = {
  decision_summary: "I am a Year 3 Computer Science student deciding whether to focus on internship applications, continue my FYP research, join an AI hackathon, or take a part-time AI job. I want to build a strong resume, maintain my CGPA, and avoid burnout. I have limited time and I’m afraid of choosing the wrong path.",
  options: [
    {
      name: "Software Engineering Internship Focus",
      career_roi: 9,
      learning_value: 7,
      academic_risk: 6,
      time_stress: 7,
      reversibility: "High",
      uncertainty: "Medium",
      overall_fit: 84
    },
    {
      name: "FYP Research Focus",
      career_roi: 7,
      learning_value: 9,
      academic_risk: 4,
      time_stress: 6,
      reversibility: "Medium",
      uncertainty: "Medium",
      overall_fit: 78
    },
    {
      name: "AI Hackathon Project",
      career_roi: 8,
      learning_value: 8,
      academic_risk: 7,
      time_stress: 9,
      reversibility: "High",
      uncertainty: "High",
      overall_fit: 74
    },
    {
      name: "Part-time AI Job",
      career_roi: 8,
      learning_value: 6,
      academic_risk: 8,
      time_stress: 8,
      reversibility: "Medium",
      uncertainty: "High",
      overall_fit: 69
    }
  ],
  goals: ["Build a strong resume", "Maintain CGPA", "Avoid burnout"],
  constraints: ["Limited time (Year 3 CS student)"],
  assumptions: [
    "Internship market is responsive",
    "FYP progress can be maintained alongside other commitments",
    "Hackathon will yield a useful portfolio piece"
  ],
  unknowns: [
    "Actual weekly hours required for the part-time job",
    "Probability of landing an internship",
    "Exact hackathon dates vs FYP deadlines"
  ],
  confidence: {
    input_clarity: 85,
    assumption_confidence: 60,
    recommendation_confidence: 75
  },
  simulations: [
    {
      option: "Software Engineering Internship Focus",
      day_30: "Resume and portfolio quality may improve. The user begins testing market response through selected applications.",
      day_60: "Possible interview opportunities may appear if application quality and timing are strong. FYP progress may slow without protected time.",
      day_90: "Career exposure may improve, but academic pressure can increase if FYP milestones are delayed."
    },
    {
      option: "FYP Research Focus",
      day_30: "Research momentum and supervisor confidence may improve.",
      day_60: "Technical depth and project direction may become clearer.",
      day_90: "Academic risk may decrease, but near-term internship exposure may become weaker."
    },
    {
      option: "AI Hackathon Project",
      day_30: "Potential portfolio artifact if the project is completed and documented well.",
      day_60: "Resume signal may improve if the project has strong impact, demo quality, and explanation.",
      day_90: "High upside, but burnout risk may increase if stacked with exams, FYP, and applications."
    },
    {
      option: "Part-time AI Job",
      day_30: "Real-world AI exposure and income may improve.",
      day_60: "Practical experience may increase, but academic load may become harder to control.",
      day_90: "Career confidence may improve, but sustainability depends on workload boundaries."
    }
  ],
  risks: [
    {
      name: "Opportunity Cost Risk",
      level: "Medium-High",
      explanation: "Prioritizing one path may delay progress in another important area.",
      mitigation: "Use a short experiment before committing fully."
    },
    {
      name: "Deadline Collision Risk",
      level: "High",
      explanation: "FYP, hackathon, job applications, and academic tasks may collide.",
      mitigation: "Set protected time blocks and define minimum viable progress."
    },
    {
      name: "Burnout / Overload Risk",
      level: "Medium-High",
      explanation: "High-achieving students may overestimate available energy.",
      mitigation: "Plan using realistic time and recovery, not ideal motivation."
    },
    {
      name: "Unknown Information Risk",
      level: "Medium",
      explanation: "Outcomes depend on uncertain data such as internship response rate and workload.",
      mitigation: "Gather evidence before making irreversible commitments."
    },
    {
      name: "Overconfidence Risk",
      level: "Medium",
      explanation: "AI may make uncertain predictions sound too confident.",
      mitigation: "Show assumptions, confidence, uncertainty, and verification prompts."
    }
  ],
  verification_items: [
    {
      item: "Realistic weekly available hours",
      status: "Needs verification"
    },
    {
      item: "FYP milestone deadline",
      status: "Unknown"
    },
    {
      item: "Hackathon submission date",
      status: "Confirmed"
    },
    {
      item: "Part-time job weekly commitment",
      status: "Needs verification"
    },
    {
      item: "Current energy level",
      status: "Unknown"
    },
    {
      item: "Internship application readiness",
      status: "Editable"
    }
  ],
  reversibility_notes: [
    {
      option: "Software Engineering Internship Focus",
      note: "High reversibility"
    },
    {
      option: "FYP Research Focus",
      note: "Medium reversibility"
    },
    {
      option: "AI Hackathon Project",
      note: "High reversibility, high workload volatility"
    },
    {
      option: "Part-time AI Job",
      note: "Medium reversibility"
    }
  ],
  recommended_experiment: {
    title: "Recommended 7-Day Reversible Experiment",
    days: [
      {
        day: 1,
        action: "Improve resume and portfolio summary."
      },
      {
        day: 2,
        action: "Apply to 3 carefully selected internships."
      },
      {
        day: 3,
        action: "Produce one small FYP progress artifact."
      },
      {
        day: 4,
        action: "Define hackathon MVP scope and estimate build effort."
      },
      {
        day: 5,
        action: "Estimate part-time AI job weekly commitment."
      },
      {
        day: 6,
        action: "Compare real evidence: progress, stress, motivation, opportunity quality."
      },
      {
        day: 7,
        action: "Choose the path with the best evidence-to-risk ratio."
      }
    ],
    checkpoint: "After 7 days, ask: Which option produced real progress without creating unsustainable risk?"
  },
  responsible_ai_note: "Forkwise AI is a decision-support simulator. It does not assure outcomes or make final life, career, medical, legal, or financial decisions. Final commitment requires human judgment."
};
