/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { ScanResult, ScanType } from "../types";

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const SYSTEM_PROMPT = `
You are PhishShield AI, a premier cybersecurity analyst specialized in identifying phishing, social engineering, and fraudulent digital content.
Your goal is to analyze provided input (URL, Email Text, Message Text, or Screenshot) and determine if it is a phishing threat.

For every analysis, you MUST:
1. Evaluate urgency tactics, impersonation, suspicious links, credential theft patterns, and malicious tone.
2. Provide a risk score from 0 (Safe) to 100 (Dangerous).
3. Assign a verdict: "safe", "suspicious", or "dangerous".
4. List specific indicators found.
5. Provide actionable safety advice for the user.

Output MUST be in valid JSON format according to the requested schema.
Be objective, professional, and clear. Avoid alarmist language if not warranted, but be firm when a threat is detected.
`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    verdict: { type: Type.STRING, description: "One of: 'safe', 'suspicious', 'dangerous'" },
    score: { type: Type.NUMBER, description: "Risk score from 0 to 100" },
    summary: { type: Type.STRING, description: "Short summary of the assessment" },
    detailedReasons: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "Detailed bullet points explaining the analysis" 
    },
    indicators: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING },
          description: { type: Type.STRING },
          severity: { type: Type.STRING, description: "low, medium, or high" }
        },
        required: ["type", "description", "severity"]
      }
    },
    safetyAdvice: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "Actionable steps for the user to stay safe" 
    },
    confidence: { type: Type.NUMBER, description: "Analysis confidence from 0 to 1" }
  },
  required: ["verdict", "score", "summary", "detailedReasons", "indicators", "safetyAdvice", "confidence"]
};

export async function analyzeContent(type: ScanType, content: string, imageData?: string): Promise<ScanResult> {
  const model = "gemini-3-flash-preview";
  
  let prompt = `Analyze this ${type} for phishing threats: \n\n${content}`;
  if (type === 'screenshot' && imageData) {
    prompt = `Analyze this screenshot of a digital communication for phishing or fraudulent patterns.`;
  }

  try {
    const contents: any[] = [];
    
    if (type === 'screenshot' && imageData) {
      // Remove data URL prefix if present
      const base64Data = imageData.split(',')[1] || imageData;
      contents.push({
        parts: [
          { text: prompt },
          { inlineData: { mimeType: "image/png", data: base64Data } }
        ]
      });
    } else {
      contents.push({
        parts: [{ text: prompt }]
      });
    }

    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
      },
    });

    const result = JSON.parse(response.text || '{}');
    
    return {
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      type,
      inputContent: type === 'screenshot' ? '[Screenshot Uploaded]' : content,
      ...result
    };
  } catch (error) {
    console.error("Gemini Scan Error:", error);
    throw new Error("Unable to complete security scan. Please try again.");
  }
}
