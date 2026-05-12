import { GoogleGenAI, Type } from "@google/genai";
import { DecisionResult } from "../types";

export async function analyzeDecision(decision: string, context: string, instructions: string): Promise<DecisionResult> {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following decision dilemma: "${decision}"
    Context: ${context}
    Additional User Instructions/Evaluation Criteria: ${instructions || "None provided. Use your best objective judgment."}
    
    Provide a comprehensive breakdown including:
    1. A list of pros and cons for the main options.
    2. A SWOT analysis (Strengths, Weaknesses, Opportunities, Threats).
    3. A comparison table if multiple distinct options are identifiable.
    4. Creative solutions or alternative perspectives that might not be obvious.
    5. A final "Tiebreaker" verdict or guiding principle.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        required: ["title", "prosCons", "swot", "alternatives", "verdict"],
        properties: {
          title: { type: Type.STRING },
          prosCons: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              required: ["aspect", "pro", "con"],
              properties: {
                aspect: { type: Type.STRING },
                pro: { type: Type.STRING },
                con: { type: Type.STRING }
              }
            }
          },
          swot: {
            type: Type.OBJECT,
            required: ["strengths", "weaknesses", "opportunities", "threats"],
            properties: {
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
              opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
              threats: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          },
          comparisonTable: {
            type: Type.OBJECT,
            properties: {
              headers: { type: Type.ARRAY, items: { type: Type.STRING } },
              rows: { type: Type.ARRAY, items: { type: Type.ARRAY, items: { type: Type.STRING } } }
            }
          },
          alternatives: { type: Type.ARRAY, items: { type: Type.STRING } },
          verdict: { type: Type.STRING }
        }
      }
    }
  });

  if (!response.text) {
    throw new Error("No response from AI");
  }

  return JSON.parse(response.text);
}
