import { GoogleGenAI } from "@google/genai";
import { Agent, Task, Company } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const aiService = {
  async generateStrategicAdvice(company: Company, agents: Agent[]) {
    const model = "gemini-3-flash-preview";
    const prompt = `As the CEO of a company with the following vision: "${company.vision}". 
    Your team consists of: ${agents.map(a => `${a.name} (${a.role})`).join(", ")}.
    Provide 3 strategic recommendations for the short-term goals: ${company.goals.short_term.join(", ")}.`;

    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
      });
      return response.text;
    } catch (error) {
      console.error("AI Service Error:", error);
      return "Unable to generate advice at this time.";
    }
  }
};
