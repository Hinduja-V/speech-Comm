
import { GoogleGenAI, Type } from "@google/genai";
import { UserProgress, Language, AIAnalysisResult } from '../types';
import { speechService } from './speechService';

export const generateParentInsight = async (
  progress: UserProgress, 
  language: Language
): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
      return "API Key missing. Please configure the environment.";
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
      You are a helpful AI tutor for a multilingual kids app (ages 3-6).
      The child is learning English, Tamil, and Hindi.
      
      Here is the child's progress data:
      - Total Stars: ${progress.stars}
      - Levels Unlocked: ${progress.levelsUnlocked}
      - Strong Categories (Score): ${JSON.stringify(progress.categoryStrengths)}
      
      Please provide a short, encouraging 2-sentence summary for the parent in English.
      Then, suggest one simple real-world activity they can do to practice the child's weakest category.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Keep up the great work! Try pointing out objects in your house and naming them in different languages.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Could not generate insight at this time. But your child is doing great!";
  }
};

export const analyzePronunciation = async (
  target: string,
  spoken: string,
  language: Language,
  level: number = 1,
  attemptNumber: number = 1
): Promise<AIAnalysisResult> => {
  
  // --- FALLBACK MOCK LOGIC (No API Key) ---
  if (!process.env.API_KEY) {
     // Calculate real score based on text matching
     const score = speechService.calculateScore(spoken, target);
     
     const isExcellent = score >= 80;
     const isGood = score >= 50 && score < 80;
     
     // Simple heuristic to split into syllables for fallback
     const syllables = target.split(' ').flatMap(word => {
         if (word.length <= 3) return [word];
         const chunks = [];
         for (let i = 0; i < word.length; i += 3) {
             chunks.push(word.slice(i, i + 3));
         }
         return chunks;
     });

     return {
         predicted_text: spoken,
         score,
         rating: isExcellent ? "Excellent" : isGood ? "Good" : "Needs Practice",
         mistakes: score < 60 ? ["pronunciation_mismatch"] : [],
         syllables: syllables,
         teach_mode: score < 50,
         message: isExcellent ? "You did it!" : isGood ? "Almost there!" : "Let's say it slowly together.",
         next_action: isExcellent ? "next" : score < 50 ? "teach" : "retry",
         motivation: {
             show: score < 50,
             quote: "You can do it! Every try makes you smarter.",
             video_search: score < 50 ? "mouth_movement_practice" : ""
         }
     };
  }

  // --- GEMINI AI SPEECH TRAINER LOGIC ---
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const systemInstruction = `
    You are an AI Speech Trainer inside a children’s speech-learning app.
    Your job is to listen to the user’s voice, predict what they spoke, compare it with the correct word, give a pronunciation score, teach by breaking the word, and motivate the user if the score is low.

    YOUR TASK:
    1. VOICE PREDICTION ANALYSIS
    Compare 'user_voice_text' with 'target_word'.
    Detect correct sounds, missing sounds, wrong phonemes, and clarity.
    
    Generate a pronunciation score (0–100).
    Score guide:
    80–100 → Excellent
    60–79 → Good
    40–59 → Needs practice
    0–39 → Try again

    2. WORD BREAKING TEACH MODE
    If score < 70:
    Break the target word into syllables (e.g., target: "mango" -> ["man", "go"]).
    Set 'teach_mode' to true.

    3. MOTIVATION SYSTEM
    If score >= 80:
    - Praise user. Action: "next".
    If score 50–79:
    - Encourage retry. Give small hint. Action: "retry".
    If score < 50:
    - Activate motivation mode. Action: "teach".
    - Motivation mode must: Show a short motivational quote for kids and suggest a video search term (e.g. "mouth movement practice", "kids motivation").

    4. PERSONALITY
    Be kind, encouraging, speak like a friendly teacher. Never criticize. Keep sentences simple.

    OUTPUT FORMAT:
    Return ONLY JSON.
  `;

  const userPrompt = `
    INPUT:
    target_word: "${target}"
    user_voice_text: "${spoken}"
    level: ${level}
    
    OUTPUT JSON:
    {
      "predicted_text": "",
      "score": 0,
      "rating": "",
      "mistakes": [],
      "syllables": [],
      "teach_mode": false,
      "message": "",
      "next_action": "next | retry | teach",
      "motivation": {
        "show": false,
        "quote": "",
        "video_search": ""
      }
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                predicted_text: { type: Type.STRING },
                score: { type: Type.INTEGER },
                rating: { type: Type.STRING },
                mistakes: { type: Type.ARRAY, items: { type: Type.STRING } },
                syllables: { type: Type.ARRAY, items: { type: Type.STRING } },
                teach_mode: { type: Type.BOOLEAN },
                message: { type: Type.STRING },
                next_action: { type: Type.STRING, enum: ["next", "retry", "teach"] },
                motivation: {
                    type: Type.OBJECT,
                    properties: {
                        show: { type: Type.BOOLEAN },
                        quote: { type: Type.STRING },
                        video_search: { type: Type.STRING }
                    }
                }
            }
        }
      }
    });
    
    const jsonStr = response.text.trim();
    const parsed = JSON.parse(jsonStr);

    // Safety fallback: Ensure motivation structure exists
    if (!parsed.motivation) {
        parsed.motivation = { show: false, quote: "", video_search: "" };
    }

    return parsed as AIAnalysisResult;

  } catch (error) {
      console.error("AI Analysis Failed", error);
      
      // Fail gracefully using the same local calculation fallback
      const score = speechService.calculateScore(spoken, target);
      return {
          predicted_text: spoken,
          score,
          rating: score >= 60 ? "Good" : "Needs Practice",
          mistakes: [],
          syllables: target.split(' '),
          teach_mode: score < 50,
          message: "Oops! I couldn't reach the cloud, but I heard you.",
          next_action: score >= 80 ? "next" : "retry",
          motivation: { show: true, quote: "Keep trying!", video_search: "" }
      };
  }
};
