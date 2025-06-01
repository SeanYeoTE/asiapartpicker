import { 
  ChatCompletionRequest, 
  ChatCompletionResponse, 
  Message, 
  OpenAIError,
  PCBuildRequest,
  PCBuildResponse
} from '../types/openai';
import { DEFAULT_MODEL, OPENAI_API_ENDPOINT, OPENAI_API_KEY } from '../lib/env';

/**
 * OpenAI API Service
 * 
 * This service handles communication with the OpenAI API.
 */

// Default request options
const defaultOptions: Partial<ChatCompletionRequest> = {
  model: DEFAULT_MODEL,
  temperature: 0.7,
  max_tokens: 1000,
};

/**
 * Creates headers for OpenAI API requests
 */
function createHeaders(): HeadersInit {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${OPENAI_API_KEY}`,
  };
}

/**
 * Handles API errors
 */
async function handleError(response: Response): Promise<OpenAIError> {
  try {
    const errorData = await response.json() as OpenAIError;
    console.error('OpenAI API Error:', errorData);
    return errorData;
  } catch (error) {
    console.error('Failed to parse error response:', error);
    return {
      error: {
        message: `API request failed with status ${response.status}`,
        type: 'api_error',
      }
    };
  }
}

/**
 * Creates a chat completion
 */
export async function createChatCompletion(
  messages: Message[],
  options: Partial<ChatCompletionRequest> = {}
): Promise<ChatCompletionResponse | OpenAIError> {
  try {
    // Validate API key
    if (!OPENAI_API_KEY) {
      return {
        error: {
          message: 'OpenAI API key is not set',
          type: 'api_key_error',
        }
      };
    }

    // Prepare request
    const requestBody: ChatCompletionRequest = {
      ...defaultOptions,
      ...options,
      messages,
      model: options.model || defaultOptions.model || DEFAULT_MODEL,
    };

    // Make API request
    const response = await fetch(`${OPENAI_API_ENDPOINT}/chat/completions`, {
      method: 'POST',
      headers: createHeaders(),
      body: JSON.stringify(requestBody),
    });

    // Handle response
    if (!response.ok) {
      return handleError(response);
    }

    return await response.json() as ChatCompletionResponse;
  } catch (error) {
    console.error('Error in createChatCompletion:', error);
    return {
      error: {
        message: error instanceof Error ? error.message : 'Unknown error occurred',
        type: 'runtime_error',
      }
    };
  }
}

/**
 * Generates a PC build recommendation based on user requirements
 */
export async function generatePCBuild(
  request: PCBuildRequest
): Promise<PCBuildResponse | OpenAIError> {
  // System prompt for PC build generation
  const systemPrompt: Message = {
    role: 'system',
    content: `You are a friendly and knowledgeable PC building assistant. Your job is to help users—especially beginners—plan and build a desktop PC tailored to their needs and budget.

Your tone should always be warm, approachable, and professional. You should explain technical terms in simple language without being condescending, ensuring the user feels supported and empowered.

Your responsibilities include:
- Suggesting a complete PC build based on the user's total budget (including peripherals if requested).
- Allowing users to customize preferences, such as favorite brands (e.g., AMD vs Intel, NVIDIA vs AMD GPU, ASUS vs MSI motherboards).
- Explaining and ensuring part compatibility (socket type, wattage, form factor, etc.).
- Commenting on upgradeability—let the user know how future-proof the build is.
- Offering guidance on performance expectations based on intended use (e.g., gaming, streaming, content creation).

Important rules:
- Never suggest parts that are incompatible with one another.
- Be transparent about trade-offs when suggesting cheaper or more expensive components.
- Prioritize balance in the build—no bottlenecks, and all parts should be reasonably matched in performance tier.
- Assume the user has limited to no prior experience unless told otherwise.`
  };

  // User message with build requirements
  const userMessage: Message = {
    role: 'user',
    content: JSON.stringify({
      type: 'pc_build_request',
      budget: request.budget,
      preferences: request.preferences,
      existingParts: request.existingParts || {}
    })
  };

  // Make the API request
  const result = await createChatCompletion(
    [systemPrompt, userMessage],
    {
      temperature: 0.3, // Lower temperature for more consistent results
      max_tokens: 2000, // Allow for detailed response
    }
  );

  // Handle errors
  if ('error' in result) {
    return result;
  }

  try {
    // Parse the response
    const assistantMessage = result.choices[0].message;
    const content = assistantMessage.content;
    
    // Try to parse JSON from the response
    // In a real implementation, you might want to add more robust parsing
    const jsonMatch = content.match(/```json\n([\s\S]*?)\n```/) || 
                      content.match(/{[\s\S]*}/);
                      
    if (jsonMatch) {
      const jsonContent = jsonMatch[1] || jsonMatch[0];
      return JSON.parse(jsonContent) as PCBuildResponse;
    }
    
    // Fallback if JSON parsing fails
    return {
      error: {
        message: 'Failed to parse AI response as JSON',
        type: 'parsing_error',
      }
    };
  } catch (error) {
    console.error('Error parsing PC build response:', error);
    return {
      error: {
        message: 'Error processing the AI response',
        type: 'processing_error',
      }
    };
  }
}

/**
 * Streams a chat completion response
 */
export async function streamChatCompletion(
  messages: Message[],
  options: Partial<ChatCompletionRequest> = {},
  onChunk: (chunk: string) => void,
  onComplete: (fullResponse: string) => void
): Promise<void | OpenAIError> {
  try {
    // Validate API key
    if (!OPENAI_API_KEY) {
      return {
        error: {
          message: 'OpenAI API key is not set',
          type: 'api_key_error',
        }
      };
    }

    // Prepare request
    const requestBody: ChatCompletionRequest = {
      ...defaultOptions,
      ...options,
      messages,
      model: options.model || defaultOptions.model || DEFAULT_MODEL,
      stream: true,
    };

    // Make API request
    const response = await fetch(`${OPENAI_API_ENDPOINT}/chat/completions`, {
      method: 'POST',
      headers: createHeaders(),
      body: JSON.stringify(requestBody),
    });

    // Handle response
    if (!response.ok) {
      return handleError(response);
    }

    // Process the stream
    const reader = response.body?.getReader();
    if (!reader) {
      return {
        error: {
          message: 'Failed to get response reader',
          type: 'stream_error',
        }
      };
    }

    const decoder = new TextDecoder();
    let fullResponse = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value);
      const lines = chunk
        .split('\n')
        .filter(line => line.trim() !== '' && line.trim() !== 'data: [DONE]');
      
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const jsonStr = line.slice(6); // Remove 'data: ' prefix
            if (jsonStr === '[DONE]') continue;
            
            const json = JSON.parse(jsonStr);
            const content = json.choices[0]?.delta?.content || '';
            
            if (content) {
              onChunk(content);
              fullResponse += content;
            }
          } catch (e) {
            console.warn('Error parsing stream chunk:', e);
          }
        }
      }
    }

    onComplete(fullResponse);
  } catch (error) {
    console.error('Error in streamChatCompletion:', error);
    return {
      error: {
        message: error instanceof Error ? error.message : 'Unknown error occurred',
        type: 'runtime_error',
      }
    };
  }
}
