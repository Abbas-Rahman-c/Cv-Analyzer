import { GoogleGenAI, Type } from "@google/genai";

export interface CVAnalysis {
  score: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
  jobRoles: string[];
  professionalismScore: number;
  skillsMatch: number;
  contactInfoFound: boolean;
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeCV(base64Data: string): Promise<CVAnalysis> {
  const model = "gemini-3-flash-preview";

  const response = await ai.models.generateContent({
    model: model,
    contents: [
      {
        parts: [
          {
            text: `Analyze this CV/Resume PDF. Provide a detailed evaluation including:
            1. An overall career readiness score (0-100).
            2. A brief professional summary.
            3. A list of key strengths.
            4. A list of notable weaknesses or missing elements.
            5. Clear, actionable improvement suggestions.
            6. A list of 3-5 best-fit job roles based on the experience and skills.
            7. Scores for professionalism and skills alignment.
            8. Whether standard contact info (email/phone) is present.
            
            Be critical but constructive. Focus on impact and quantifiable achievements.`
          },
          {
            inlineData: {
              data: base64Data,
              mimeType: "application/pdf"
            }
          }
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          summary: { type: Type.STRING },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
          improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
          jobRoles: { type: Type.ARRAY, items: { type: Type.STRING } },
          professionalismScore: { type: Type.NUMBER },
          skillsMatch: { type: Type.NUMBER },
          contactInfoFound: { type: Type.BOOLEAN }
        },
        required: ["score", "summary", "strengths", "weaknesses", "improvements", "jobRoles", "professionalismScore", "skillsMatch", "contactInfoFound"]
      }
    }
  });

  if (!response.text) throw new Error("No response from AI");
  
  return JSON.parse(response.text) as CVAnalysis;
}
