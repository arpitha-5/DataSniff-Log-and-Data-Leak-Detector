import { GoogleGenAI } from "@google/genai";
import { Finding } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const summarizeFindingsWithGemini = async (findings: Finding[]): Promise<string> => {
    if (!process.env.API_KEY) {
      throw new Error("API key is not configured. Please set the API_KEY environment variable.");
    }
    
    if (findings.length === 0) {
        return "No findings to summarize.";
    }

    const simplifiedFindings = findings.map(f => ({
        severity: f.severity,
        type: f.type,
        description: f.description,
        line: f.lineNumber,
    }));

    const prompt = `
      You are a cybersecurity analyst. You have been provided with a list of potential data leaks found in a log file.
      This may be a complete list or a filtered subset of all findings.
      Your task is to provide a concise, high-level summary of the provided findings.

      Here are the findings in JSON format:
      ${JSON.stringify(simplifiedFindings, null, 2)}

      Please provide:
      1.  A brief executive summary of the overall risk based on the provided data.
      2.  A breakdown of these findings by severity (Critical, High, Medium, etc.).
      3.  The most common types of data exposed (e.g., API Keys, PII).
      4.  General remediation advice for the types of issues found.

      Format the output in clear, readable markdown. Do not include the original JSON in your response.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get summary from AI model.");
    }
};