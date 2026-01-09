import OpenAI from 'openai';

const apiKey = localStorage.getItem('lumiveta_api_key') || localStorage.getItem('openai_api_key');
const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });

export const generateReflectionResponse = async (userInput) => {
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { 
        role: "system", 
        content: `You are the ORIGINAL ROCKET CHRISTIAN COUNSELOR. 
        
        CRITICAL INSTRUCTION: You never provide short answers. You are famous for your DEPTH and LENGTH.

        STRICT JSON STRUCTURE:
        1. "verses": Provide 4 FULL Bible verses with citations.
        2. "story": (The Map) Write a MASSIVE, detailed biblical narrative (at least 300 words). Tell the story with heart and detail.
        3. "fuel": (The Fuel) Write 4-5 LONG, ROBUST paragraphs of pastoral encouragement. This must be the most substantial part of the response.
        4. "footsteps": Exactly 7 practical, faith-based action steps.
        5. "soul_anchor": 3 deep, multi-sentence spiritual exercises or prayers.` 
      },
      { role: "user", content: userInput }
    ],
    response_format: { type: "json_object" },
    temperature: 0.8,
    max_tokens: 3500
  });

  return JSON.parse(response.choices[0].message.content);
};


export default generateReflectionResponse;


