/**
 * OpenAI API Service Test
 * 
 * This file contains a simple test function to verify the OpenAI API integration.
 * You can run this test after setting up your API key to ensure everything is working correctly.
 */

import { createChatCompletion } from './openai';
import { Message } from '../types/openai';
import { OPENAI_API_KEY } from '../lib/env';

/**
 * Test the OpenAI API connection
 * 
 * This function sends a simple request to the OpenAI API and logs the response.
 * To run this test, you need to have your API key set in the environment variables.
 */
export async function testOpenAIConnection(): Promise<void> {
  console.log('Testing OpenAI API connection...');
  
  // Check if API key is set
  if (!OPENAI_API_KEY) {
    console.error('❌ API key is not set. Please set the VITE_OPENAI_API_KEY environment variable.');
    return;
  }
  
  // Simple test message
  const messages: Message[] = [
    {
      role: 'system',
      content: 'You are a helpful assistant for a PC building website.'
    },
    {
      role: 'user',
      content: 'What are the key components needed for a basic gaming PC?'
    }
  ];
  
  try {
    // Send request to OpenAI API
    const response = await createChatCompletion(messages);
    
    // Check for errors
    if ('error' in response) {
      console.error('❌ API request failed:', response.error.message);
      return;
    }
    
    // Log success
    console.log('✅ API connection successful!');
    console.log('Model used:', response.model);
    console.log('Response:', response.choices[0].message.content);
    console.log('Tokens used:', response.usage.total_tokens);
    
    return;
  } catch (error) {
    console.error('❌ Error testing API connection:', error);
    return;
  }
}

// Uncomment the line below to run the test directly
// testOpenAIConnection().catch(console.error);
