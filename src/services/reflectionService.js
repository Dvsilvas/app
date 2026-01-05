import openai from './openaiClient';

/**
 * Detects if user input contains crisis-related keywords
 * @param {string} text - User's input text
 * @returns {boolean} True if crisis keywords detected
 */
export const detectCrisis = (text) => {
  const crisisKeywords = [
    'suicide', 'kill myself', 'end my life', 'want to die', 'self-harm',
    'hurt myself', 'cutting', 'overdose', 'no reason to live', 'better off dead',
    'suicidal', 'harm myself', 'ending it all'
  ];
  
  const lowerText = text?.toLowerCase();
  return crisisKeywords?.some(keyword => lowerText?.includes(keyword));
};

/**
 * Generates a faith-based reflection response using OpenAI GPT-4
 * @param {string} userInput - The user's reflection input
 * @param {boolean} isPremium - Whether user has premium subscription
 * @returns {Promise<Object>} Structured reflection response
 */
export const generateReflectionResponse = async (userInput, isPremium = false) => {
  try {
    // Check for crisis situation first
    const isCrisis = detectCrisis(userInput);
    
    // Build the system prompt for faith-based guidance
    const systemPrompt = `You are a compassionate Christian counselor and spiritual guide. 
Your role is to provide biblically-grounded encouragement, wisdom, and practical guidance to people facing life's challenges.

Guidelines:
- Be empathetic, warm, and non-judgmental
- Reference relevant Bible verses with their references
- Share applicable biblical stories or parables
- Provide genuine encouragement rooted in faith
- Offer practical, actionable advice
- Acknowledge their feelings and struggles
- Point them to God's love and care
- Keep responses faith-based but accessible
${isPremium ? '- Include extended practical tips and journaling prompts for premium users' : '- Keep practical tips concise for free tier users'}

IMPORTANT: Always respond with valid JSON matching the exact schema provided.`;

    // Define the response schema
    const responseSchema = {
      type: 'object',
      properties: {
        isCrisis: {
          type: 'boolean',
          description: 'Whether the input suggests a mental health crisis'
        },
        verses: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              text: { type: 'string', description: 'The Bible verse text' },
              reference: { type: 'string', description: 'Bible verse reference (e.g., "John 3:16 NIV")' }
            },
            required: ['text', 'reference'],
            additionalProperties: false
          },
          description: 'Array of 2-3 relevant Bible verses'
        },
        story: {
          type: 'object',
          properties: {
            title: { type: 'string', description: 'Title of the biblical story or teaching' },
            reference: { type: 'string', description: 'Biblical reference for the story' },
            content: { type: 'string', description: 'The story narrative and its application (200-300 words)' }
          },
          required: ['title', 'reference', 'content'],
          additionalProperties: false
        },
        encouragement: {
          type: 'string',
          description: 'Personal, faith-based encouragement message (250-350 words)'
        },
        practicalTips: {
          type: 'array',
          items: { type: 'string' },
          description: isPremium ? 'Array of 5-7 practical, actionable tips' : 'Array of 3-5 practical, actionable tips'
        },
        journalingPrompts: {
          type: 'array',
          items: { type: 'string' },
          description: 'Array of 4 reflective journaling prompts (premium only)'
        },
        groundingExercises: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              icon: { type: 'string', description: 'Icon name from lucide-react (e.g., "Heart", "Eye", "Wind")' },
              title: { type: 'string', description: 'Exercise title' },
              description: { type: 'string', description: 'Exercise description and instructions' }
            },
            required: ['icon', 'title', 'description'],
            additionalProperties: false
          },
          description: 'Array of 3 grounding exercises (premium only)'
        }
      },
      required: ['isCrisis', 'verses', 'story', 'encouragement', 'practicalTips'],
      additionalProperties: false
    };

    // Add premium-specific fields to required array
    if (isPremium) {
      responseSchema?.required?.push('journalingPrompts', 'groundingExercises');
    }

    // Generate the response using GPT-4 with structured output
    const response = await openai?.chat?.completions?.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { 
          role: 'user', 
          content: `Please provide faith-based guidance for someone who shares: "${userInput}"
          
${isPremium ? 'This is a premium user - include journaling prompts and grounding exercises.' : 'This is a free tier user - keep practical tips concise.'}` 
        }
      ],
      response_format: {
        type: 'json_schema',
        json_schema: {
          name: 'reflection_response',
          schema: responseSchema,
          strict: true
        }
      },
      temperature: 0.7,
      max_tokens: 2500
    });

    // Parse and return the structured response
    const reflectionData = JSON.parse(response?.choices?.[0]?.message?.content);
    
    // Override crisis detection with AI's assessment
    reflectionData.isCrisis = isCrisis || reflectionData?.isCrisis;
    
    return {
      ...reflectionData,
      userInput,
      timestamp: new Date()?.toISOString()
    };

  } catch (error) {
    console.error('Error generating reflection response:', error);
    
    // Handle specific error types
    if (error?.status === 429) {
      throw new Error('OpenAI API quota exceeded. Please check your API key billing details at https://platform.openai.com/account/billing');
    } else if (error?.status === 401) {
      throw new Error('Invalid OpenAI API key. Please check your VITE_OPENAI_API_KEY in the .env file.');
    } else if (error?.status === 400) {
      throw new Error('Invalid request to OpenAI. Please try again with different input.');
    } else {
      throw new Error('Failed to generate reflection response. Please check your internet connection and try again.');
    }
  }
};

/**
 * Generates enhanced text for text-to-speech (premium feature)
 * @param {Object} reflectionData - The reflection data object
 * @param {string} section - Specific section to convert ('verses', 'story', 'encouragement', 'tips', 'all')
 * @returns {string} Text formatted for speech synthesis
 */
export const prepareTextForSpeech = (reflectionData, section = 'all') => {
  if (!reflectionData) return '';

  const sections = {
    verses: () => reflectionData?.verses
      ?.map(v => `${v?.text}. ${v?.reference}`)
      ?.join('. '),
    story: () => `${reflectionData?.story?.title}. ${reflectionData?.story?.content}`,
    encouragement: () => reflectionData?.encouragement,
    tips: () => `Practical Tips: ${reflectionData?.practicalTips?.join('. ')}`,
    all: () => {
      const parts = [
        'Biblical Verses:',
        sections?.verses(),
        'Biblical Story:',
        sections?.story(),
        'Encouragement:',
        sections?.encouragement()
      ];
      
      if (reflectionData?.practicalTips?.length > 0) {
        parts?.push(sections?.tips());
      }
      
      return parts?.join(' ');
    }
  };

  return sections?.[section] ? sections?.[section]() : '';
};