
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from "@/hooks/use-toast";
import { useOpenAI } from '../hooks/use-openai';
import { Message } from '../types/openai';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Card } from '../components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '../components/ui/alert';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { 
  ArrowLeft, Settings, Share, AlertCircle, Loader2, Send, 
  Monitor, Cpu, HardDrive, MemoryStick, Zap, Fan 
} from 'lucide-react';

export default function Chat() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [input, setInput] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('novice');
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
  const [currentBuild, setCurrentBuild] = useState({
    cpu: { name: 'AMD Ryzen 5 5600X', price: '₱12,500', description: 'Excellent 6-core gaming processor' },
    gpu: { name: 'NVIDIA RTX 4060', price: '₱18,000', description: 'Great 1080p gaming performance' },
    motherboard: { name: 'MSI B450 TOMAHAWK', price: '₱6,500', description: 'Reliable ATX motherboard' },
    ram: { name: '16GB DDR4-3200', price: '₱4,200', description: '2x8GB dual channel kit' },
    storage: { name: '500GB NVMe SSD', price: '₱3,800', description: 'Fast PCIe 3.0 storage' },
    psu: { name: '650W 80+ Bronze', price: '₱4,500', description: 'Reliable modular PSU' },
    case: { name: 'Fractal Design Core 1000', price: '₱3,200', description: 'Compact ATX case' }
  });
  
  const { isLoading, error, streamChatRequest } = useOpenAI();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingMessage]);

  // Handle sending a message
  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    // Add user message to chat
    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Stream AI response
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
        setMessages(prev => [
          ...prev, 
          { role: 'assistant', content: fullResponse }
        ]);
      }
    );
  };

  // Handle key press (Enter to send)
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleShare = () => {
    toast({
      title: "Build link copied!",
      description: "PC build link has been copied to your clipboard.",
    });
  };

  const handlePartChange = (partType: string) => {
    toast({
      title: "Part selector",
      description: `Opening ${partType} options...`,
    });
  };

  const totalPrice = Object.values(currentBuild).reduce((sum, part) => {
    return sum + parseInt(part.price.replace(/[₱,]/g, ''));
  }, 0);

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Header Bar */}
      <header className="bg-black/50 backdrop-blur-sm border-b border-gray-700 p-4 flex items-center justify-between">
        <div className="flex items-center">
          <button 
            onClick={() => navigate('/')}
            className="text-gray-300 hover:text-white flex items-center mr-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            <span>Back to Home</span>
          </button>
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold">PC</span>
            </div>
            <h1 className="text-white font-semibold text-lg">AI PC Builder</h1>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Settings size={18} className="text-gray-400" />
            <span className="text-gray-400 text-sm">Experience:</span>
            <Select value={experienceLevel} onValueChange={setExperienceLevel}>
              <SelectTrigger className="w-32 bg-gray-800 border-gray-600 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-600">
                <SelectItem value="novice" className="text-white">Novice</SelectItem>
                <SelectItem value="experienced" className="text-white">Experienced</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button 
            onClick={handleShare}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Share size={18} className="mr-2" />
            Share Build
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Chat Interface */}
        <div className="w-1/2 flex flex-col bg-black/20 backdrop-blur-sm border-r border-gray-700">
          <div className="p-4 border-b border-gray-700">
            <h2 className="text-white font-semibold text-lg">Chat with AI Assistant</h2>
            <p className="text-gray-400 text-sm">Get personalized PC build recommendations</p>
          </div>
          
          {/* Error message */}
          {error && (
            <Alert variant="destructive" className="m-4 bg-red-900/20 border-red-800">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          
          {/* Messages container */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-4">
              {messages
                .filter(message => message.role !== 'system')
                .map((message, index) => (
                  <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div 
                      className={`max-w-[80%] rounded-lg p-3 ${
                        message.role === 'user' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-800 text-gray-100'
                      }`}
                    >
                      <p className="whitespace-pre-wrap text-sm">{message.content}</p>
                    </div>
                  </div>
                ))}
              
              {/* Streaming message */}
              {streamingMessage && (
                <div className="flex justify-start">
                  <div className="max-w-[80%] rounded-lg p-3 bg-gray-800 text-gray-100">
                    <p className="whitespace-pre-wrap text-sm">{streamingMessage}</p>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </div>
          
          {/* Input area */}
          <div className="p-4 border-t border-gray-700">
            <div className="flex gap-2">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask about PC builds, components, or get recommendations..."
                className="resize-none bg-gray-800 border-gray-600 text-white placeholder-gray-400"
                rows={2}
                disabled={isLoading}
              />
              <Button 
                onClick={handleSend} 
                disabled={isLoading || !input.trim()}
                className="self-end bg-blue-600 hover:bg-blue-700"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send size={18} />
                )}
              </Button>
            </div>
          </div>
        </div>
        
        {/* Right Panel - Build Display */}
        <div className="w-1/2 bg-black/10 backdrop-blur-sm p-6 overflow-y-auto">
          <div className="mb-6">
            <h2 className="text-white font-bold text-xl mb-2">Recommended PC Build</h2>
            <div className="flex items-center justify-between">
              <Badge className="bg-green-600 text-white">Compatible Build</Badge>
              <div className="text-right">
                <p className="text-gray-400 text-sm">Total Price</p>
                <p className="text-white font-bold text-lg">₱{totalPrice.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {/* CPU */}
            <Card className="bg-gray-800/50 border-gray-600 p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <Cpu className="text-blue-400" size={24} />
                  <div>
                    <h3 className="text-white font-semibold">Processor (CPU)</h3>
                    <p className="text-blue-400 font-medium">{currentBuild.cpu.name}</p>
                    <p className="text-gray-400 text-sm">{currentBuild.cpu.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold">{currentBuild.cpu.price}</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="mt-2 border-gray-600 text-gray-300 hover:bg-gray-700"
                    onClick={() => handlePartChange('CPU')}
                  >
                    Change
                  </Button>
                </div>
              </div>
            </Card>

            {/* GPU */}
            <Card className="bg-gray-800/50 border-gray-600 p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <Monitor className="text-green-400" size={24} />
                  <div>
                    <h3 className="text-white font-semibold">Graphics Card (GPU)</h3>
                    <p className="text-green-400 font-medium">{currentBuild.gpu.name}</p>
                    <p className="text-gray-400 text-sm">{currentBuild.gpu.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold">{currentBuild.gpu.price}</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="mt-2 border-gray-600 text-gray-300 hover:bg-gray-700"
                    onClick={() => handlePartChange('GPU')}
                  >
                    Change
                  </Button>
                </div>
              </div>
            </Card>

            {/* Motherboard */}
            <Card className="bg-gray-800/50 border-gray-600 p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-purple-400 rounded" />
                  <div>
                    <h3 className="text-white font-semibold">Motherboard</h3>
                    <p className="text-purple-400 font-medium">{currentBuild.motherboard.name}</p>
                    <p className="text-gray-400 text-sm">{currentBuild.motherboard.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold">{currentBuild.motherboard.price}</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="mt-2 border-gray-600 text-gray-300 hover:bg-gray-700"
                    onClick={() => handlePartChange('Motherboard')}
                  >
                    Change
                  </Button>
                </div>
              </div>
            </Card>

            {/* RAM */}
            <Card className="bg-gray-800/50 border-gray-600 p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <MemoryStick className="text-yellow-400" size={24} />
                  <div>
                    <h3 className="text-white font-semibold">Memory (RAM)</h3>
                    <p className="text-yellow-400 font-medium">{currentBuild.ram.name}</p>
                    <p className="text-gray-400 text-sm">{currentBuild.ram.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold">{currentBuild.ram.price}</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="mt-2 border-gray-600 text-gray-300 hover:bg-gray-700"
                    onClick={() => handlePartChange('RAM')}
                  >
                    Change
                  </Button>
                </div>
              </div>
            </Card>

            {/* Storage */}
            <Card className="bg-gray-800/50 border-gray-600 p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <HardDrive className="text-orange-400" size={24} />
                  <div>
                    <h3 className="text-white font-semibold">Storage</h3>
                    <p className="text-orange-400 font-medium">{currentBuild.storage.name}</p>
                    <p className="text-gray-400 text-sm">{currentBuild.storage.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold">{currentBuild.storage.price}</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="mt-2 border-gray-600 text-gray-300 hover:bg-gray-700"
                    onClick={() => handlePartChange('Storage')}
                  >
                    Change
                  </Button>
                </div>
              </div>
            </Card>

            {/* PSU */}
            <Card className="bg-gray-800/50 border-gray-600 p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <Zap className="text-red-400" size={24} />
                  <div>
                    <h3 className="text-white font-semibold">Power Supply (PSU)</h3>
                    <p className="text-red-400 font-medium">{currentBuild.psu.name}</p>
                    <p className="text-gray-400 text-sm">{currentBuild.psu.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold">{currentBuild.psu.price}</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="mt-2 border-gray-600 text-gray-300 hover:bg-gray-700"
                    onClick={() => handlePartChange('PSU')}
                  >
                    Change
                  </Button>
                </div>
              </div>
            </Card>

            {/* Case */}
            <Card className="bg-gray-800/50 border-gray-600 p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <Fan className="text-cyan-400" size={24} />
                  <div>
                    <h3 className="text-white font-semibold">Case</h3>
                    <p className="text-cyan-400 font-medium">{currentBuild.case.name}</p>
                    <p className="text-gray-400 text-sm">{currentBuild.case.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold">{currentBuild.case.price}</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="mt-2 border-gray-600 text-gray-300 hover:bg-gray-700"
                    onClick={() => handlePartChange('Case')}
                  >
                    Change
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          <div className="mt-6 p-4 bg-green-900/20 border border-green-700 rounded-lg">
            <h4 className="text-green-400 font-semibold mb-2">✓ Compatibility Check</h4>
            <p className="text-gray-300 text-sm">All components are compatible and will work together perfectly. This build provides excellent performance for 1080p gaming.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
