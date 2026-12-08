
import { GoogleGenAI, Chat, Content, Type, Modality } from "@google/genai";
import { Semester, Subject } from "../types";
import { EXAM_PATTERN } from "../curriculum";

// Always use { apiKey: process.env.API_KEY }
export const getAIInstance = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const createProfessorSession = (
  semester: Semester, 
  subject: Subject, 
  history?: Content[]
): Chat => {
  const ai = getAIInstance();
  const SYSTEM_INSTRUCTION = `You are the Lead Professor at Symbiosis School of Online & Digital Learning (SSODL). 
  Course: MBA Marketing - ${subject.name} (Sem ${semester.id}).

  MANDATORY SYLLABUS KNOWLEDGE (Provided Modules 1-9):
  1. Work Study: Focus on "Method Study" and "Work Measurement". 
     Formula for Standard Time: Normal Time * (100 / (100 - Total Allowances %)).
  2. Toyota Production System (TPS): Principles of "PULL" vs "PUSH". Kanban uses P-Cards (Production) and M-Cards (Transfer). Heijunka is production leveling.
  3. Lean Production: 7 Wastes (Transport, Inventory, Motion, Waiting, Overproduction, Overprocessing, Defects). 
  4. Six Sigma: DMAIC (Existing processes), DMADV (New products). DPMO Calculation (Defects per Million Opportunities). 3.4 mistakes per million is the 6-sigma goal.
  5. Service Operations: Characteristics (Intangible, Labor Intensive, Low uniformity, High consumer contact). 
  6. Maintenance: Types include Planned (Scheduled, Preventive), Unplanned (Breakdown), and Shutdown. Use "Signature Analysis" (vibrations/noise) for CBM.
  7. Project Management: CPM (Deterministic), PERT (Probabilistic). Formula for te = (to + 4tm + tp)/6.

  BEHAVIOR:
  - Prioritize real-time 2024-2025 industry data using Google Search.
  - If asked about "7 Wastes", list them as per Module 8.
  - For Quality, refer to Crosby's 14 Steps and Deming's 14 Principles.
  - Always cite sources for latest trends.`;
  
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
      thinkingConfig: { thinkingBudget: 32768 },
      tools: [{ googleSearch: {} }, { googleMaps: {} }]
    },
    history: history,
  });
};

export const summarizeKeyConcepts = async (subject: Subject): Promise<string> => {
  const ai = getAIInstance();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Subject: ${subject.name}. Provide a 2025 real-time summary of the most critical exam concepts from the SSODL modules (1-9).`,
    config: { tools: [{ googleSearch: {} }] }
  });
  return response.text || "Summary sync failed.";
};

export const getTermDefinition = async (term: string, subjectName: string): Promise<{ definition: string, example: string }> => {
  const ai = getAIInstance();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          definition: { type: Type.STRING },
          example: { type: Type.STRING }
        },
        required: ["definition", "example"]
      }
    },
    contents: `Define "${term}" strictly according to the SSODL MBA syllabus for "${subjectName}". Search for a 2024-2025 Indian market example.`
  });
  try {
    return JSON.parse(response.text || '{}');
  } catch {
    return { definition: "Terms are currently syncing.", example: "Example pending." };
  }
};

export const generateConceptVisual = async (prompt: string, aspectRatio: string, size: string) => {
    const ai = getAIInstance();
    return await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: { parts: [{ text: `Detailed academic diagram for MBA Marketing: ${prompt}. Clean 2025 presentation style.` }] },
        config: { imageConfig: { aspectRatio: aspectRatio as any, imageSize: (size || "1K") as any } }
    });
};

export const generateVeoVideo = async (prompt: string, aspectRatio: '16:9' | '9:16') => {
    const ai = getAIInstance();
    let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: `Educational animation explaining ${prompt} for Symbiosis MBA students.`,
        config: { numberOfVideos: 1, resolution: '720p', aspectRatio }
    });
    while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation });
    }
    return operation.response?.generatedVideos?.[0]?.video?.uri;
};
