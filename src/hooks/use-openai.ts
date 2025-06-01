import { useState, useCallback, useEffect } from 'react';
import { 
  createChatCompletion, 
  generatePCBuild, 
  streamChatCompletion 
} from '../services/openai';
import { 
  Message, 
  ChatCompletionResponse, 
  OpenAIError, 
  PCBuildRequest, 
  PCBuildResponse 
} from '../types/openai';
import { validateEnv } from '../lib/env';

/**
 * Hook for OpenAI API interactions
 */
export function useOpenAI() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEnvironmentValid, setIsEnvironmentValid] = useState(true);

  // Check if environment variables are set
  useEffect(() => {
    const isValid = validateEnv();
    setIsEnvironmentValid(isValid);
    if (!isValid) {
      setError('OpenAI API key is not set. Please add it to your environment variables.');
    }
  }, []);

  /**
   * Send a chat completion request
   */
  const sendChatRequest = useCallback(async (
    messages: Message[],
    options = {}
  ): Promise<ChatCompletionResponse | null> => {
    if (!isEnvironmentValid) {
      setError('OpenAI API key is not set. Please add it to your environment variables.');
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await createChatCompletion(messages, options);
      
      if ('error' in response) {
        setError(response.error.message);
        return null;
      }
      
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [isEnvironmentValid]);

  /**
   * Stream a chat completion response
   */
  const streamChatRequest = useCallback(async (
    messages: Message[],
    options = {},
    onChunk: (chunk: string) => void,
    onComplete: (fullResponse: string) => void
  ): Promise<void> => {
    if (!isEnvironmentValid) {
      setError('OpenAI API key is not set. Please add it to your environment variables.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await streamChatCompletion(
        messages, 
        options, 
        onChunk, 
        onComplete
      );
      
      if (response && 'error' in response) {
        setError(response.error.message);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [isEnvironmentValid]);

  /**
   * Generate a PC build recommendation
   */
  const generateBuild = useCallback(async (
    request: PCBuildRequest
  ): Promise<PCBuildResponse | null> => {
    if (!isEnvironmentValid) {
      setError('OpenAI API key is not set. Please add it to your environment variables.');
      return null;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await generatePCBuild(request);
      
      if ('error' in response) {
        setError(response.error.message);
        return null;
      }
      
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [isEnvironmentValid]);

  return {
    isLoading,
    error,
    isEnvironmentValid,
    sendChatRequest,
    streamChatRequest,
    generateBuild,
  };
}
