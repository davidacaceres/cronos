import { GoogleGenAI, Type, Schema } from "@google/genai";
import { TimeEntry } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Schema for parsing natural language time entries
const timeEntrySchema: Schema = {
  type: Type.OBJECT,
  properties: {
    description: {
      type: Type.STRING,
      description: "Brief description of the task performed",
    },
    category: {
      type: Type.STRING,
      description: "Category of work (e.g., Development, Meeting, Design, Admin)",
    },
    durationMinutes: {
      type: Type.NUMBER,
      description: "Duration of the task in minutes based on the text",
    },
    startTimeOffsetMinutes: {
      type: Type.NUMBER,
      description: "How many minutes ago the task started (approximate if not specified, 0 if now)",
    }
  },
  required: ["description", "category", "durationMinutes"],
};

export const parseNaturalLanguageEntry = async (text: string): Promise<any> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `User wants to log time. Current time is ${new Date().toISOString()}. Parse this text: "${text}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: timeEntrySchema,
        systemInstruction: "You are a time tracking assistant. Analyze the user's input and extract structured time entry data. If the user says 'I worked 1 hour on X', infer duration. If they imply they just started, set duration to 0.",
      },
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Error parsing with Gemini:", error);
    throw error;
  }
};

export const generateDailySummary = async (entries: TimeEntry[]): Promise<string> => {
  try {
    const simplifiedEntries = entries.map(e => ({
      desc: e.description,
      cat: e.category,
      duration: e.endTime ? ((e.endTime - e.startTime) / 1000 / 60).toFixed(0) + ' min' : 'Running'
    }));

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: JSON.stringify(simplifiedEntries),
      config: {
        systemInstruction: "You are a productivity expert. Review these time entries for the day and give a short, encouraging 2-sentence summary of the day's focus and productivity in Spanish.",
      },
    });

    return response.text || "No se pudo generar el resumen.";
  } catch (error) {
    console.error("Error generating summary:", error);
    return "Error al conectar con el asistente.";
  }
};