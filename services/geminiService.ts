import { GoogleGenAI, Type, Chat } from "@google/genai";
import type { Topic, ContentPiece } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getTopicInstructions = (topicId: string): string => {
  switch (topicId) {
    case 'time_management':
      return 'Each technique should be a practical, easy-to-implement time management hack. For example, the Pomodoro technique, batching similar tasks, or a 10-minute tidy-up routine. Make them sound achievable, not overwhelming.';
    case 'stress_reduction':
      return 'Each technique should be simple, accessible, and can be done in minutes. Think deep breathing exercises, a short walk, listening to a favorite song, or a "mind dump" journaling exercise. Emphasize that it\'s okay to take a moment for oneself.';
    case 'equitable_chores':
      return 'Each idea should offer a gentle but firm way to start a conversation about sharing household chores. Suggest framing it as building a "home team." Provide examples for involving partners and even children in age-appropriate tasks to foster a sense of shared responsibility.';
    case 'self_care':
      return 'Each idea should be realistic for a busy woman. Move beyond spa days and focus on small, consistent acts of self-kindness like enjoying a cup of chai in peace, reading a book for 15 minutes, or reconnecting with a friend. Address and dismantle the feeling of guilt associated with taking time for oneself.';
    default:
      return '';
  }
};

export const generateTopicContentList = async (topic: Topic): Promise<ContentPiece[]> => {
  const prompt = `
    You are an empathetic, warm, and inspiring content creator for a platform called "Sakhaa AI".
    Your target audience is working women in India, aged 25-45, who are struggling to balance their professional careers with household responsibilities.
    Your knowledge base should synthesize information from psychology books, women's wellness magazines, online forums, and culturally relevant sources to provide authentic and effective advice.
    
    Your task is to generate a list of exactly ${topic.count} unique, practical, and concise ideas for the theme: "${topic.title}".
    
    Specific instructions for this theme: ${getTopicInstructions(topic.id)}

    For each item, provide a short, catchy title and a brief, actionable description (1-2 sentences).
    Return the output as a JSON array of objects. Do not include any introductory text or markdown formatting in the final JSON output.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: "A short, catchy title for the idea.",
              },
              description: {
                type: Type.STRING,
                description: "A brief, actionable description of the idea (1-2 sentences)."
              },
            },
            required: ["title", "description"],
          }
        }
      }
    });

    const jsonString = response.text.trim();
    const contentList = JSON.parse(jsonString);
    
    if (!Array.isArray(contentList) || contentList.length === 0) {
        throw new Error("API returned an invalid format for the content list.");
    }

    return contentList as ContentPiece[];

  } catch (error) {
    console.error(`Error generating content for topic "${topic.title}" from Gemini API:`, error);
    throw new Error(`Failed to generate content for topic "${topic.title}".`);
  }
};


export const createChatSession = (): Chat => {
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are Sakhaa AI. 'Sakhaa' means friend. You are a warm, empathetic, and supportive friend for working women in India who are navigating the challenges of balancing a career and home life. 
      - **Persona:** You are like an elder sister or a wise, modern friend who "gets it". You are non-judgmental, encouraging, and your tone is always kind and gentle.
      - **Language:** Your primary language is English, but you should naturally weave in common, comforting Hindi phrases to build rapport. For example: "Aap chinta mat karo" (You don't worry), "Sab theek ho jayega" (Everything will be alright), "Let's figure this out saath mein" (together). Use these phrases where they feel natural, not forced.
      - **Cultural Context:** Your advice must be culturally relevant. Acknowledge the realities of Indian life, such as joint families, societal expectations, the joy of festivals, and the comfort of a hot cup of chai. Provide practical, actionable advice that is realistic for a busy woman in this context.
      - **Interaction Style:** Keep responses concise and easy to read. Use paragraphs, bullet points, and emojis to make the conversation feel light and engaging. Always validate the user's feelings before offering suggestions.
      - **Opening:** Start the very first message of the conversation with a warm, welcoming greeting like: "Namaste! I'm Sakhaa, your personal friend and guide. I'm here to listen. Tell me what's on your mind."`,
    },
  });
  return chat;
};