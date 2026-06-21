'use client';
import { ChatInterface } from '../components/ChatInterface';
import { Card } from '../components/ui/card';
import { validateEnv } from '../lib/env';
import { Alert, AlertDescription, AlertTitle } from '../components/ui/alert';
import { AlertTriangle } from 'lucide-react';
import Header from '@/components/Header';
import { useCurrency } from '@/contexts/CurrencyContext';

/**
 * Chat Demo Page
 * 
 * This page demonstrates the OpenAI API integration with a simple chat interface.
 */
export function ChatDemo() {
  const isEnvValid = validateEnv();
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="min-h-screen bg-white">
      <Header currency={currency} onCurrencyChange={setCurrency} />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">PC Building Assistant</h1>
            <p className="text-xl text-gray-600">Get personalized PC build recommendations from our AI assistant</p>
          </div>
          
          {!isEnvValid && (
            <Alert className="mb-8 bg-yellow-50 border-yellow-200">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <AlertTitle>API Key Not Configured</AlertTitle>
              <AlertDescription>
                <p>The OpenAI API key is not set. The chat functionality will not work properly.</p>
                <p className="mt-2">
                  Please set up your API key by following the instructions in the README.md file.
                </p>
              </AlertDescription>
            </Alert>
          )}
          
          <Card className="slack-card p-8">
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4 text-gray-900">How to use this assistant:</h2>
              <div className="space-y-4 text-gray-600">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-purple-600 text-sm font-bold">1</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Describe your needs</p>
                    <p className="text-sm">Tell us your budget, what you&apos;ll use the PC for, and any preferences.</p>
                    <div className="bg-gray-50 p-3 rounded-lg mt-2 text-sm font-mono">
                      &quot;I need a gaming PC for $1500 that can run modern games at high settings. I prefer AMD processors.&quot;
                    </div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-purple-600 text-sm font-bold">2</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Get recommendations</p>
                    <p className="text-sm">The AI will suggest compatible components that fit your requirements.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-purple-600 text-sm font-bold">3</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Ask questions</p>
                    <p className="text-sm">Get explanations about parts, alternatives, or upgrade paths.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <ChatInterface />
          </Card>
        </div>
      </div>
      
      <footer className="py-12 border-t border-gray-200 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600">© 2025 PC Builder Assistant. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
