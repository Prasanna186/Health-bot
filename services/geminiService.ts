
import { GoogleGenAI, Chat } from "@google/genai";
import { GEMINI_SYSTEM_INSTRUCTION } from '../constants';
import { Language, Attachment } from '../types';

let client: GoogleGenAI | null = null;
let chatSession: Chat | null = null;

const getClient = () => {
  if (!client) {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.error("API_KEY is missing");
      return null;
    }
    client = new GoogleGenAI({ apiKey });
  }
  return client;
};

export const initializeChat = async (language: Language) => {
  const ai = getClient();
  if (!ai) return null;

  try {
    // We prepend the language instruction to the system instruction for the session
    const langInstruction = `Current Language Mode: ${language}. Respond primarily in ${language}.`;
    
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `${GEMINI_SYSTEM_INSTRUCTION}\n\n${langInstruction}`,
        temperature: 0.7,
      }
    });
    return chatSession;
  } catch (error) {
    console.error("Failed to init chat", error);
    return null;
  }
};

export const sendMessageToGemini = async (message: string, attachment?: Attachment): Promise<AsyncIterable<string> | null> => {
  if (!chatSession) {
    // Auto-initialize defaults to English if not set (should handle in UI)
    await initializeChat(Language.ENGLISH);
  }
  
  if (!chatSession) return null;

  try {
    let messagePayload: any = message;

    // Handle multimodal input (text + image)
    if (attachment && attachment.data) {
      messagePayload = [
        {
          inlineData: {
            mimeType: attachment.mimeType,
            data: attachment.data
          }
        },
        {
          text: message || " " // Ensure text part exists even if empty string
        }
      ];
    }

    // @ts-ignore - The SDK supports array of parts for message, though types might strictly say string in some versions
    const result = await chatSession.sendMessageStream({ message: messagePayload });
    
    // Create a generator to yield text chunks
    async function* streamGenerator() {
      for await (const chunk of result) {
         if (chunk.text) {
           yield chunk.text;
         }
      }
    }
    
    return streamGenerator();
  } catch (error) {
    console.error("Gemini send message error", error);
    return null;
  }
};
