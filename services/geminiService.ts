import { GoogleGenAI, Chat, Content, GenerateContentResponse, Type } from "@google/genai";
import { UploadedFile, ChatMessage, GroundingSource, ChatCategory } from "../types";

// Initialize the Google AI client with the API key from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Define the specific model names to be used for different tasks.
const visionModel = 'gemini-2.5-flash-image'; // For multimodal (text + image) inputs
const textModel = 'gemini-2.5-pro';         // For advanced text-only tasks

/**
 * Converts an application-specific file object into the format required by the Gemini API.
 * @param file The file object containing mimeType and base64-encoded content.
 * @returns An object formatted for the Gemini API's inlineData property.
 */
function fileToGenerativePart(file: UploadedFile) {
  return {
    inlineData: {
      mimeType: file.type,
      data: file.content,
    },
  };
}

/**
 * Transforms the application's message history into the Gemini API's Content format.
 * @param messages The chat history from the application's state.
 * @returns An array of Content objects formatted for the Gemini API.
 */
function buildHistory(messages: ChatMessage[]): Content[] {
    return messages.map(msg => ({
        role: msg.sender === 'ai' ? 'model' : 'user',
        parts: msg.file ?
            [{ text: msg.text }, fileToGenerativePart(msg.file)] :
            [{ text: msg.text }],
    }));
}

/**
 * Sends a query to the Google Gemini API and returns the response.
 * This function dynamically adjusts the model and configuration based on the input.
 *
 * @param prompt The user's text prompt.
 * @param systemInstruction The system-level instruction for the AI model.
 * @param history The previous messages in the chat for context.
 * @param file An optional file (image or CSV) to be included in the prompt.
 * @param selectedCategory The currently selected category, used to enable special features like JSON mode.
 * @returns A promise that resolves to an object containing the AI's response text and any grounding sources.
 */
export async function runQuery(
  prompt: string,
  systemInstruction: string,
  history: ChatMessage[],
  file?: UploadedFile,
  selectedCategory?: ChatCategory
): Promise<{ text: string; sources: GroundingSource[] }> {
    // Select the vision model if a file is present, otherwise use the text model.
    const modelName = file || history.some(m => m.file) ? visionModel : textModel;
    const isMaintenance = selectedCategory === 'maintenance';

    // Enable Google Search grounding for up-to-date information,
    // but only for the text model and when not in a special response mode like JSON.
    const useGrounding = !file && modelName === textModel && !isMaintenance;

    try {
        // Build the configuration object for the API call.
        const config: any = {
            systemInstruction: systemInstruction,
        };

        if (useGrounding) {
            config.tools = [{ googleSearch: {} }];
        }

        // For the 'maintenance' category, enforce a strict JSON output format.
        // This ensures reliable, parsable data for creating structured alerts.
        if (isMaintenance) {
            config.responseMimeType = "application/json";
            config.responseSchema = {
                type: Type.OBJECT,
                properties: {
                    equipmentId: { type: Type.STRING },
                    failureType: { type: Type.STRING },
                    urgency: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
                    recommendedAction: { type: Type.STRING },
                },
                required: ["equipmentId", "failureType", "urgency", "recommendedAction"],
            };
        }

        // Create a new chat session with the appropriate model, history, and config.
        const chat: Chat = ai.chats.create({
            model: modelName,
            history: buildHistory(history),
            config: config,
        });

        // Format the message: a simple string for text, or an array of parts for multimodal content.
        const message = file ? [{ text: prompt }, fileToGenerativePart(file)] : prompt;

        const response: GenerateContentResponse = await chat.sendMessage({ message });

        const text = response.text;
        
        const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
        let sources: GroundingSource[] = [];

        // Extract web sources if they were returned by the grounding tool.
        if (groundingMetadata?.groundingChunks) {
            sources = groundingMetadata.groundingChunks
                .map((chunk: any) => ({
                    uri: chunk.web?.uri || '',
                    title: chunk.web?.title || 'Untitled Source',
                }))
                .filter((source: GroundingSource) => source.uri);
        }

        return { text, sources };

    } catch (error) {
        console.error("Error running query:", error);
        const message = error instanceof Error ? error.message : "An unknown error occurred.";
        return { text: `An error occurred while processing your request: ${message}`, sources: [] };
    }
}
