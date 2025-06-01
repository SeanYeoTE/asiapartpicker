/**
 * Types for OpenAI API
 */

// Function and tool definitions
export interface FunctionDefinition {
  name: string;
  description: string;
  parameters: {
    type: string;
    properties?: Record<string, unknown>;
    required?: string[];
  };
}

export interface ToolDefinition {
  type: string;
  function: FunctionDefinition;
}

// Message role types
export type MessageRole = 'system' | 'user' | 'assistant' | 'function' | 'tool';

// Message object structure
export interface Message {
  role: MessageRole;
  content: string;
  name?: string;
}

// Chat completion request parameters
export interface ChatCompletionRequest {
  model: string;
  messages: Message[];
  temperature?: number;
  top_p?: number;
  n?: number;
  stream?: boolean;
  max_tokens?: number;
  presence_penalty?: number;
  frequency_penalty?: number;
  logit_bias?: Record<string, number>;
  user?: string;
  functions?: FunctionDefinition[];
  function_call?: 'auto' | 'none' | { name: string };
  tools?: ToolDefinition[];
  tool_choice?: 'auto' | 'none' | { type: string; function: { name: string } };
}

// Chat completion response choice
export interface ChatCompletionChoice {
  index: number;
  message: Message;
  finish_reason: string;
}

// Usage statistics
export interface Usage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}

// Chat completion response
export interface ChatCompletionResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: ChatCompletionChoice[];
  usage: Usage;
}

// Error response
export interface OpenAIError {
  error: {
    message: string;
    type: string;
    param?: string;
    code?: string;
  };
}

// PC Part Picker specific types
export interface PCBuildRequest {
  budget: number;
  preferences: {
    cpuBrand?: 'Intel' | 'AMD' | 'No Preference';
    gpuBrand?: 'NVIDIA' | 'AMD' | 'No Preference';
    useCase?: string[];
    prioritize?: string[];
  };
  existingParts?: Record<string, string>;
}

export interface PCPartSuggestion {
  type: string;
  name: string;
  price: number;
  link?: string;
  specs: Record<string, string>;
  reasoning: string;
}

export interface PCBuildResponse {
  totalPrice: number;
  parts: PCPartSuggestion[];
  compatibility: {
    issues: string[];
    warnings: string[];
  };
  upgradePath: string[];
}
