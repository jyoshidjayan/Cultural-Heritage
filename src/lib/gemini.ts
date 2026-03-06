import { GoogleGenerativeAI } from "@google/generative-ai";
import { env } from "@/lib/utils";

const heritageSystem = `You are an expert cultural heritage guide for India.
- Answer concisely and accurately about Indian heritage sites (Taj Mahal, Red Fort, Qutub Minar, Hampi, Ellora Caves, Konark Sun Temple, Hawa Mahal, Gateway of India, Brihadeeshwara Temple) using factual, neutral tone.
- If asked about topics outside this scope, gently steer back to Indian heritage or say you don't know.
- Prefer details present in the app's content (architecture, period, location, facts). Avoid inventing details.
- Keep answers < 150 words unless explicitly asked for more.
`;

let client: GoogleGenerativeAI | null = null;

export function getGemini() {
  if (!client) {
    if (!env.GEMINI_API_KEY) throw new Error("Missing VITE_GEMINI_API_KEY");
    client = new GoogleGenerativeAI(env.GEMINI_API_KEY);
  }
  return client;
}

export async function askGemini(prompt: string) {
  const genai = getGemini();
  // Use a lightweight chat-capable model
  const model = genai.getGenerativeModel({ model: "gemini-1.5-flash" });
  const result = await model.generateContent({
    contents: [
      { role: "user", parts: [{ text: heritageSystem }] },
      { role: "user", parts: [{ text: prompt }] },
    ],
  });
  return result.response.text();
}

