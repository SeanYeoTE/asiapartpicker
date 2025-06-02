import { ChatInterface } from '../components/ChatInterface';
import { Card } from '../components/ui/card';
import { validateEnv } from '../lib/env';
import { Alert, AlertDescription, AlertTitle } from '../components/ui/alert';
import { AlertTriangle } from 'lucide-react';

/**
 * Chat Demo Page
 * 
 * This page demonstrates the OpenAI API integration with a simple chat interface.
 */
export function ChatDemo() {
  const isEnvValid = validateEnv();

  return (
    <div className="container py-8 bg-background text-foreground min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-foreground">PC Building Assistant</h1>
      
      {!isEnvValid && (
        <Alert className="mb-6 max-w-2xl mx-auto bg-card border-border">
          <AlertTriangle className="h-4 w-4 text-foreground" />
          <AlertTitle>API Key Not Configured</AlertTitle>
          <AlertDescription>
            <p>The OpenAI API key is not set. The chat functionality will not work properly.</p>
            <p className="mt-2">
              Please set up your API key by following the instructions in the README.md file.
            </p>
          </AlertDescription>
        </Alert>
      )}
      
      <Card className="p-6 max-w-4xl mx-auto bg-card border-border">
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2 text-foreground">How to use this demo:</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li className="text-foreground">
              Enter your PC build requirements in the chat below, such as:
              <div className="bg-muted p-2 rounded mt-1 text-sm">
                "I need a gaming PC for $1500 that can run modern games at high settings. I prefer AMD processors."
              </div>
            </li>
            <li className="text-foreground">The AI will analyze your requirements and suggest components.</li>
            <li className="text-foreground">You can ask follow-up questions about specific parts or alternatives.</li>
            <li className="text-foreground">The AI can explain why certain components were chosen for your build.</li>
          </ol>
        </div>
        
        <ChatInterface />
      </Card>
      
      <div className="mt-8 text-center text-sm text-muted-foreground">
        <p>
          This demo uses the OpenAI API to generate PC build recommendations.
          The AI assistant will help you choose components based on your budget and requirements.
        </p>
      </div>
    </div>
  );
}
