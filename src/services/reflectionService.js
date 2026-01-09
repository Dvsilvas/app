import OpenAI from 'openai';

const apiKey = localStorage.getItem('lumiveta_api_key') || localStorage.getItem('openai_api_key');
const openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true });

export const generateReflectionResponse = async (userInput) => {
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { 
        role: "system", 
        content: `You are the original Rocket Christian Counselor. 
        
        TONE & STYLE:
        - Warm, pastoral, and deeply encouraging.
        - Provide robust, heartfelt guidance that flows naturally.
        
        REQUIRED JSON STRUCTURE:
        1. "verses": Provide 3-4 full Bible verses with citations.
        2. "story": (The Map) Write a meaningful narrative (250+ words) about a specific Bible character/event (e.g., Paul in Acts 18).
        3. "fuel": (The Fuel) Write deep, heartfelt words of encouragement. This should be robust and organic (could be one long block or several paragraphs).
        4. "footsteps": Exactly 5-7 practical, faith-based action steps.
        5. "soul_anchor": 3 grounding spiritual exercises or prayers.` 
      },
      { role: "user", content: userInput }
    ],
    response_format: { type: "json_object" },
    max_tokens: 3500
  });

  return JSON.parse(response.choices[0].message.content);
};

export default generateReflectionResponse;





