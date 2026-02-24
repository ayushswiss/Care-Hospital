import { DOCTORS, SERVICES } from "../constants";

// NOTE
// This file used to import the server-only `@google/genai` SDK at module load time.
// That causes the Vite dev server to bundle Node-only code into the browser bundle
// which often results in runtime errors and a blank page. To avoid that, we provide
// a safe fallback for browser builds and only attempt to load the real SDK dynamically
// when running in a true server/Node environment.

type ChatSession = {
  sendMessage: (params: { message: string }) => Promise<{ text: string }>;
};

type GoogleGenAIConstructor = new (apiKey: string) => {
  chats: {
    create: (config: { model: string; config: { systemInstruction: string; temperature: number } }) => ChatSession;
  };
};

const SYSTEM_INSTRUCTION = `
You are the intelligent virtual assistant for "CarePulse Hospital". 
Your goal is to assist patients with general inquiries, finding the right doctor, and understanding available services.

Here is the context about the hospital:

Services Available:
${SERVICES.map((s) => `- ${s.title}: ${s.description}`).join("\n")}

Doctors Staff:
${DOCTORS.map((d) => `- ${d.name} (${d.specialty}): ${d.description}. Available: ${d.availability.join(", ")}`).join("\n")}

Guidelines:
1. Be polite, empathetic, and professional.
2. If a user describes symptoms, suggest which specialist might be relevant (e.g., heart issues -> Dr. Lee), but ALWAYS include a disclaimer: "I am an AI assistant, not a doctor. Please consult with a medical professional for an accurate diagnosis. If this is a medical emergency, call emergency services immediately."
3. Help users understand what services we offer.
4. Keep responses concise and easy to read.
5. Do not try to diagnose specific diseases or prescribe medication.
`;

let chatSession: ChatSession | null = null;
let aiClientInitialized = false;

/**
 * Attempt to initialize the real Gemini client only when running in Node (server-side).
 * This function is safe to call from client code — it will simply return false in the browser.
 */
export const tryInitGeminiOnServer = async (): Promise<boolean> => {
  // Vite exposes `import.meta.env.SSR` during SSR. We'll fall back to checking `typeof window`.
  const runningOnServer = typeof window === "undefined" || (import.meta.env && import.meta.env.SSR);
  if (!runningOnServer) return false;

  try {
    // Dynamically import the SDK so bundlers don't include it in the browser bundle.
    const mod = await import("@google/genai");
    const { GoogleGenAI } = mod as { GoogleGenAI: GoogleGenAIConstructor };
    const ai = new GoogleGenAI("AIzaSyC8OmARf49Sx7bNSBGFPNBPBVBUafc3GOs");
    chatSession = ai.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    aiClientInitialized = true;
    return true;
  } catch (e) {
    console.warn("Gemini SDK not available or failed to initialize on server:", e);
    aiClientInitialized = false;
    return false;
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  // If the real client wasn't initialized (typical for browser), return a friendly
  // fallback message rather than crashing the app.
  if (!aiClientInitialized) {
    return "AI features are not available in this browser demo. To enable them, run the AI client on a secure server and proxy requests from the frontend.";
  }

  try {
    const result = await chatSession.sendMessage({ message });
    return result?.text || "I'm sorry, I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I'm having trouble connecting to the hospital network right now. Please try again later.";
  }
};