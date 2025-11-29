import { GoogleGenAI, Type } from "@google/genai";
import { QuizConfig, Question } from "../types";

const parseGeminiResponse = (text: string): Question[] => {
  try {
    const json = JSON.parse(text);
    // Ensure the response is an array
    if (Array.isArray(json)) {
      return json.map((q: any, index: number) => ({
        id: index,
        text: q.questionText || q.text,
        options: q.options,
        correctAnswerIndex: q.correctAnswerIndex,
        explanation: q.explanation
      }));
    }
    return [];
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Failed to generate valid quiz data.");
  }
};

export const generateQuizQuestions = async (config: QuizConfig): Promise<Question[]> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    Generate a quiz for a B.Tech student.
    Branch: ${config.branch}
    Semester: ${config.semester}
    Subject: ${config.subject}
    Difficulty: ${config.difficulty}
    Language: ${config.language}
    
    Create 10 multiple-choice questions. 
    Ensure the questions are academic, relevant to the specific engineering curriculum, and technically accurate.
    Provide 4 options for each question.
    Identify the correct answer index (0-3).
    Provide a brief explanation for why the answer is correct.

    IMPORTANT LANGUAGE INSTRUCTION:
    If the Language is Hindi:
    - Provide the 'questionText', 'options', and 'explanation' in Hindi (Devanagari script).
    - You may use English technical terms in brackets or in Roman script where standard in Indian engineering education (Hinglish/Technical Hindi is acceptable).
    - The JSON structure keys (e.g. 'questionText', 'options') must REMAIN in English. Only the values should be translated.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an expert engineering professor. You generate precise, curriculum-aligned multiple-choice questions for B.Tech students. Output strictly valid JSON.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              questionText: { type: Type.STRING },
              options: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswerIndex: { type: Type.INTEGER },
              explanation: { type: Type.STRING }
            },
            required: ["questionText", "options", "correctAnswerIndex", "explanation"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from AI");
    }

    return parseGeminiResponse(text);

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};