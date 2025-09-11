
import { GoogleGenAI } from "@google/genai";
import { AppSettings } from "../types";

const apiKey = (process.env.API_KEY as string) || "";

if (!apiKey) {
    console.warn("API_KEY environment variable not found. Gemini API calls will fail. Ensure it is configured in your environment.");
}

const ai = new GoogleGenAI({ apiKey });

const generateContent = async (
    prompt: string, 
    settings: AppSettings, 
    systemInstruction?: string
) => {
    if (!apiKey) {
        throw new Error("API key is not configured. Please set the API_KEY environment variable.");
    }
    try {
        const response = await ai.models.generateContent({
            model: settings.model,
            contents: prompt,
            config: {
                systemInstruction: systemInstruction,
                temperature: settings.temperature,
                topP: settings.topP,
                thinkingConfig: { thinkingBudget: 0 }
            }
        });
        return response.text;
    } catch (error) {
        console.error("Gemini API call failed:", error);
        throw new Error(`Failed to generate content. ${error instanceof Error ? error.message : String(error)}`);
    }
};

export const buildPromptFromAnswers = async (answers: Record<string, string>, settings: AppSettings): Promise<{prompt: string, metaPrompt: string}> => {
    const formattedAnswers = Object.entries(answers)
        .map(([key, value]) => `## ${key.charAt(0).toUpperCase() + key.slice(1)}\n${value}`)
        .join('\n\n');

    const metaPrompt = `Based on the following requirements, construct a detailed, clear, and effective prompt for a large language model.
The final output should be ONLY the generated prompt itself, with no commentary, preamble, or explanation.
Do not wrap the output in markdown code blocks.

Requirements:
${formattedAnswers}`;

    const prompt = await generateContent(metaPrompt, settings, "You are an expert prompt engineer. Your task is to write prompts, not to answer them.");
    return { prompt, metaPrompt };
};

export const enhancePrompt = async (prompt: string, action: 'improve' | 'shorten' | 'expand', settings: AppSettings): Promise<string> => {
    let systemInstruction = "You are an expert prompt engineer. Your task is to rewrite prompts.";
    let userInstruction = "";

    switch (action) {
        case 'improve':
            userInstruction = `Rewrite the following prompt to be clearer, more specific, and more effective. Retain the original intent but enhance its structure and guidance for the AI. Return only the improved prompt.`;
            break;
        case 'shorten':
            userInstruction = `Concisely shorten the following prompt while preserving its core meaning and instructions. Remove any redundancy. Return only the shortened prompt.`;
            break;
        case 'expand':
            userInstruction = `Expand the following prompt by adding more detail, examples, or clarifying context. Make it more robust and less ambiguous. Return only the expanded prompt.`;
            break;
    }
    
    const fullPrompt = `${userInstruction}\n\nPROMPT:\n"""\n${prompt}\n"""`;
    return generateContent(fullPrompt, settings, systemInstruction);
};

export const changeTone = async (prompt: string, tone: string, settings: AppSettings): Promise<string> => {
    const systemInstruction = "You are an expert prompt editor. Your task is to rewrite prompts to change their tone.";
    const userInstruction = `Rewrite the following prompt to have a ${tone} tone. The core instructions of the prompt must remain the same. Return only the rewritten prompt.\n\nPROMPT:\n"""\n${prompt}\n"""`;
    return generateContent(userInstruction, settings, systemInstruction);
};

export const addExamples = async (prompt: string, settings: AppSettings): Promise<string> => {
    const systemInstruction = "You are an expert prompt engineer. You specialize in improving prompts by adding few-shot examples.";
    const userInstruction = `Analyze the following prompt and add one or two relevant, high-quality few-shot examples (input/output pairs) to demonstrate the desired behavior to the AI. Return only the rewritten prompt with the added examples.\n\nPROMPT:\n"""\n${prompt}\n"""`;
    return generateContent(userInstruction, settings, systemInstruction);
};

export const testPrompt = async (
    promptText: string,
    context: string,
    testQuestion: string,
    settings: AppSettings
): Promise<string> => {
    // We treat the user's prompt as the system instruction for the test run.
    const systemInstruction = promptText;
    const userPrompt = `Context:
---
${context}
---

Question: ${testQuestion}`;

    return generateContent(userPrompt, settings, systemInstruction);
};
