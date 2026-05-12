export interface DecisionResult {
  title: string;
  prosCons: {
    aspect: string;
    pro: string;
    con: string;
  }[];
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  alternatives: string[];
  verdict: string;
}
