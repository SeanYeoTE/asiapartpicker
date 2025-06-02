import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useOpenAI } from '../hooks/use-openai';
import { Message } from '../types/openai';
import { DEFAULT_MODEL } from '../lib/env';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Loader2, RefreshCw, Share2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type RecommendedBuild = {
  totalBudget: number;
  components: {
    category: string;
    name: string;
    price: number;
    specs: string;
    reason: string;
  }[];
  performanceLevel: string;
  upgradeability: string;
};

export default function Chat() {
  const location = useLocation();
  const initialPrompt = location.state?.initialPrompt || '';
  const [input, setInput] = useState(initialPrompt);
  const [messages, setMessages] = useState<Message[]>([
    {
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
    }
  ]);
  const [streamingMessage, setStreamingMessage] = useState('');
  const { isLoading, error, sendChatRequest, streamChatRequest } = useOpenAI();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [recommendedBuild, setRecommendedBuild] = useState<RecommendedBuild>({
    totalBudget: 0,
    components: [],
    performanceLevel: '',
    upgradeability: ''
  });
  const [experienceLevel, setExperienceLevel] = useState<'novice' | 'experienced'>('novice');

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingMessage]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    setStreamingMessage('');
    const allMessages = [...messages, userMessage];
    
    await streamChatRequest(
      allMessages,
      {},
      (chunk) => {
        setStreamingMessage(prev => prev + chunk);
      },
      (fullResponse) => {
        setStreamingMessage('');
        
        // Parse the build from the AI response
        try {
          const build = JSON.parse(fullResponse.match(/\{.*\}/)?.[0] || '{}');
          setRecommendedBuild(build);
        } catch (e) {
          console.error("Failed to parse build from AI response", e);
        }

        setMessages(prev => [
          ...prev, 
          { role: 'assistant', content: fullResponse }
        ]);
      }
    );
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleChangeComponent = (category: string) => {
    setInput(`Suggest an alternative ${category} for my build.`);
    handleSend();
  };

  const handleShareBuild = () => {
    alert('Sharing feature coming soon!');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Navigation */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold text-foreground">PC Builder Assistant</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <label htmlFor="experience-level" className="text-sm font-medium text-foreground">
                  Experience:
                </label>
                <Select value={experienceLevel} onValueChange={setExperienceLevel}>
                  <SelectTrigger className="w-32 bg-background border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="novice">Novice</SelectItem>
                    <SelectItem value="experienced">Experienced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <Button
                onClick={handleShareBuild}
                variant="secondary"
                size="sm"
                className="bg-secondary hover:bg-secondary/80 text-secondary-foreground"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Share Build
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex h-[calc(100vh-4rem)]">
        {/* Left Panel - Chat Interface */}
        <div className="w-1/2 border-r border-border flex flex-col">
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-4 mb-4">
              {messages
                .filter(message => message.role !== 'system')
                .map((message, index) => (
                  <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div 
                      className={`max-w-[80%] rounded-lg p-3 ${
                        message.role === 'user' 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      <p className="whitespace-pre-wrap text-sm">{message.content}</p>
                    </div>
                  </div>
                ))}
              
              {streamingMessage && (
                <div className="flex justify-start">
                  <div className="max-w-[80%] rounded-lg p-3 bg-muted text-muted-foreground">
                    <p className="whitespace-pre-wrap text-sm">{streamingMessage}</p>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </div>
          
          {/* Input area */}
          <div className="p-6 border-t border-border bg-card/50">
            <div className="flex gap-2">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Type your message..."
                className="resize-none bg-background border-border text-foreground"
                rows={2}
                disabled={isLoading}
              />
              <Button 
                onClick={handleSend} 
                disabled={isLoading || !input.trim()}
                className="self-end bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  'Send'
                )}
              </Button>
            </div>
            
            <p className="text-xs text-muted-foreground mt-2 text-center">
              Enter your PC build requirements and our AI will suggest the best components for your budget.
            </p>
          </div>
        </div>

        {/* Right Panel - PC Build Artifact */}
        <div className="w-1/2 bg-card/30 p-6 overflow-y-auto">
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-2">Your PC Build</h2>
              <p className="text-muted-foreground">Total Budget: ₱{recommendedBuild.totalBudget.toLocaleString()}</p>
            </div>

            <div className="space-y-4">
              {recommendedBuild.components.map((component, index) => (
                <Card key={index} className="bg-card border-border">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                            {component.category}
                          </Badge>
                          <h3 className="font-semibold text-foreground">{component.name}</h3>
                        </div>
                        
                        {experienceLevel === 'experienced' && (
                          <div className="text-sm text-muted-foreground mb-2">
                            <p><strong>Specs:</strong> {component.specs}</p>
                            <p><strong>Why chosen:</strong> {component.reason}</p>
                          </div>
                        )}
                        
                        <p className="text-lg font-bold text-foreground">₱{component.price.toLocaleString()}</p>
                      </div>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleChangeComponent(component.category)}
                        className="border-border hover:bg-accent hover:text-accent-foreground"
                      >
                        <RefreshCw className="h-4 w-4 mr-1" />
                        Change
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground mb-2">Build Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Performance Level:</span>
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      {recommendedBuild.performanceLevel}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Future Upgrade Path:</span>
                    <span className="text-foreground">{recommendedBuild.upgradeability}</span>
                  </div>
                  {experienceLevel === 'experienced' && (
                    <div className="mt-3 pt-3 border-t border-border">
                      <p className="text-muted-foreground text-xs">
                        <strong>Technical Notes:</strong> This build provides excellent 1080p gaming performance 
                        with room for GPU upgrades. The motherboard supports future CPU generations within the AM4 socket.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
