import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.GEMINI_API_KEY || "";
const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

export async function askHadithAdvisor(query: string, context?: string) {
  if (!genAI) {
    return "Gemini API key is missing. Please configure it in the environment.";
  }
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `
    You are an expert Islamic Scholar and Hadith Specialist (Muhaddith). 
    Your goal is to help users find relevant Prophetic traditions (Sunnah) and provide deep, scholarly insights.

    User Question: "${query}"
    ${context ? `Relevant context/Hadiths: ${context}` : ""}

    Please provide:
    1. A concise scholarly answer to the user's question.
    2. Relevant Hadiths (if not already provided in context, suggest well-known ones). 
    3. A brief explanation of the "Terminology" if any technical terms are used (e.g., Sahih, Hasan, Da'if).
    4. The "Vibe": Scholarly, elegant, and respectful.

    IMPORTANT: Use Arabic for the Hadith text and its titles, but you can explain in English or Arabic depending on the user's query language. 
    If the query is in Arabic, respond in Arabic. If English, respond in English but keep Hadiths in Arabic with translation.
    
    Format the output in clean Markdown.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini Advisor Error:", error);
    return "I apologize, but I am unable to provide a scholarly answer at this moment. Please try again later.";
  }
}

export async function explainHadith(hadithText: string) {
  if (!genAI) {
    return "Gemini API key is missing. Please configure it in the environment.";
  }
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `
    Explain the following Hadith in detail. Provide:
    - Linguistic meaning of key words.
    - General theme and lessons.
    - Practical applications in modern life.

    Hadith: "${hadithText}"
    
    Response should be in Arabic as it is the primary language of the app, but provide a brief English summary if possible.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini Explanation Error:", error);
    return "Something went wrong while generating the explanation.";
  }
}
