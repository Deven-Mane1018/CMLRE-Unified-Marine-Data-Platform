import { GoogleGenAI, Chat } from "@google/genai";

// Initialize the GoogleGenAI client with the API key from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

/**
 * Generates a text-based insight using the Gemini model.
 * @param prompt The prompt to send to the model.
 * @returns The generated text response.
 */
export const generateInsight = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    // Access the text property directly for the response.
    return response.text;
  } catch (error) {
    console.error("Error generating insight:", error);
    return "An error occurred while generating insights. Please try again.";
  }
};

/**
 * Creates and returns a new chat session with the Gemini model.
 * @returns A Chat instance.
 */
export const startChat = (): Chat => {
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: 'You are a helpful AI assistant for marine scientists at CMLRE. Be concise and provide data-driven insights. Format your answers in Markdown.',
    },
  });
  return chat;
};
