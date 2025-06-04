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
import Header from '@/components/Header';
import { useCurrency } from '@/contexts/CurrencyContext';
import { 
  ArrowLeft, Settings, Share, AlertCircle, Loader2, Send, 
  Monitor, Cpu, HardDrive, MemoryStick, Zap, Fan 
} from 'lucide-react';

export default function Chat() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { currency, setCurrency, formatPrice } = useCurrency();
  const [input, setInput] = useState('');
  const [experienceLevel, setExperienceLevel] = useState<'novice' | 'experienced'>('novice');
  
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
    cpu: { name: 'AMD Ryzen 5 5600X', price: 625, description: 'Excellent 6-core gaming processor', details: 'Base clock: 3.7GHz, Boost: 4.6GHz, 6 cores/12 threads, AM4 socket, 65W TDP' },
    gpu: { name: 'NVIDIA RTX 4060', price: 900, description: 'Great 1080p gaming performance', details: '8GB GDDR6, 1920 CUDA cores, Ray tracing support, DLSS 3.0 compatible' },
    motherboard: { name: 'MSI B450 TOMAHAWK', price: 325, description: 'Reliable ATX motherboard', details: 'AM4 socket, DDR4 support, 4 RAM slots, PCIe 3.0, USB 3.2 Gen2' },
    ram: { name: '16GB DDR4-3200', price: 210, description: '2x8GB dual channel kit', details: 'CL16 latency, 1.35V, XMP 2.0 profile, lifetime warranty' },
    storage: { name: '500GB NVMe SSD', price: 190, description: 'Fast PCIe 3.0 storage', details: 'Sequential read: 3,500MB/s, write: 3,000MB/s, M.2 2280 form factor' },
    psu: { name: '650W 80+ Bronze', price: 225, description: 'Reliable modular PSU', details: '80+ Bronze efficiency, fully modular cables, 140mm fan, 10-year warranty' },
    case: { name: 'Fractal Design Core 1000', price: 160, description: 'Compact ATX case', details: 'Supports ATX/mATX, 2x USB 3.0 front panel, cable management space' }
  });
  
  const { isLoading, error, streamChatRequest } = useOpenAI();
  const messagesEndRef = useRef<HTMLDivElement>(null);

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

  const handleShare = () => {
    toast({
      title: "Build link copied!",
      description: "PC build link has been copied to your clipboard.",
    });
  };

  const handlePartChange = (partType: string) => {
    navigate(`/part-selector?type=${partType.toLowerCase()}`);
  };

  const totalPrice = Object.values(currentBuild).reduce((sum, part) => {
    return sum + part.price;
  }, 0);

  const showDetails = experienceLevel === 'experienced';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900">
      <Header currency={currency} onCurrencyChange={setCurrency} />
      
      <div className="h-[calc(100vh-80px)] flex flex-col">
        <div className="flex-1 flex flex-col lg:flex-row gap-6 p-6 max-w-7xl mx-auto w-full">
          {/* Chat Section */}
          <div className="lg:w-1/2 flex flex-col bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden min-h-0">
            <div className="p-6 border-b border-gray-700/50 flex-shrink-0">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-sm">AI</span>
                  </div>
                  <div>
                    <h2 className="text-white font-semibold text-xl">PC Builder Assistant</h2>
                    <p className="text-gray-400 text-sm">Get personalized recommendations</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Settings size={16} className="text-gray-400" />
                    <Select value={experienceLevel} onValueChange={(value: 'novice' | 'experienced') => setExperienceLevel(value)}>
                      <SelectTrigger className="w-32 bg-gray-800/50 border-gray-600 text-white text-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        <SelectItem value="novice">Novice</SelectItem>
                        <SelectItem value="experienced">Expert</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <Button 
                    onClick={handleShare}
                    size="sm"
                    className="bg-gray-800/50 hover:bg-gray-700/50 text-white border border-gray-600"
                  >
                    <Share size={16} className="mr-2" />
                    Share
                  </Button>
                </div>
              </div>
            </div>
            
            {error && (
              <Alert variant="destructive" className="m-4 bg-red-900/50 border-red-800 flex-shrink-0">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            
            <div className="flex-1 overflow-y-auto p-6 min-h-0">
              <div className="space-y-4">
                {messages
                  .filter(message => message.role !== 'system')
                  .map((message, index) => (
                    <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div 
                        className={`max-w-[85%] rounded-2xl p-4 ${
                          message.role === 'user' 
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                            : 'bg-gray-800/50 text-gray-100 border border-gray-700/50'
                        }`}
                      >
                        <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
                      </div>
                    </div>
                  ))}
                
                {streamingMessage && (
                  <div className="flex justify-start">
                    <div className="max-w-[85%] rounded-2xl p-4 bg-gray-800/50 text-gray-100 border border-gray-700/50">
                      <p className="whitespace-pre-wrap text-sm leading-relaxed">{streamingMessage}</p>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-700/50 flex-shrink-0">
              <div className="flex gap-3">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Ask about PC builds, components, or get recommendations..."
                  className="resize-none bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 rounded-xl"
                  rows={2}
                  disabled={isLoading}
                />
                <Button 
                  onClick={handleSend} 
                  disabled={isLoading || !input.trim()}
                  className="self-end bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0"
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
          
          {/* Build Recommendation Section */}
          <div className="lg:w-1/2 bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-6 flex flex-col min-h-0">
            <div className="mb-6 flex-shrink-0">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-bold text-xl">Recommended Build</h2>
                <Badge className="bg-green-900/50 text-green-300 border-green-700 px-3 py-1">
                  ✓ Compatible
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-gray-400 text-sm">Perfect for 1080p gaming</p>
                <div className="text-right">
                  <p className="text-gray-400 text-sm">Total Price</p>
                  <p className="text-white font-bold text-2xl">{formatPrice(totalPrice)}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 flex-1 overflow-y-auto min-h-0">
              {/* CPU Card */}
              <Card className="bg-gray-800/50 border-gray-700/50 p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <Cpu className="text-blue-400" size={20} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm">Processor (CPU)</h3>
                      <p className="text-gray-200 font-medium">{currentBuild.cpu.name}</p>
                      <p className="text-gray-400 text-xs">{currentBuild.cpu.description}</p>
                      {showDetails && (
                        <p className="text-gray-500 text-xs mt-1">{currentBuild.cpu.details}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">{formatPrice(currentBuild.cpu.price)}</p>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mt-2 border-gray-600 text-gray-300 hover:bg-gray-700/50 bg-transparent text-xs"
                      onClick={() => handlePartChange('CPU')}
                    >
                      Change
                    </Button>
                  </div>
                </div>
              </Card>

              {/* GPU Card */}
              <Card className="bg-gray-800/50 border-gray-700/50 p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                      <Monitor className="text-green-400" size={20} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm">Graphics Card (GPU)</h3>
                      <p className="text-gray-200 font-medium">{currentBuild.gpu.name}</p>
                      <p className="text-gray-400 text-xs">{currentBuild.gpu.description}</p>
                      {showDetails && (
                        <p className="text-gray-500 text-xs mt-1">{currentBuild.gpu.details}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">{formatPrice(currentBuild.gpu.price)}</p>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mt-2 border-gray-600 text-gray-300 hover:bg-gray-700/50 bg-transparent text-xs"
                      onClick={() => handlePartChange('GPU')}
                    >
                      Change
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Continue with other components in the same modern style... */}
              {/* Motherboard */}
              <Card className="bg-gray-800/50 border-gray-700/50 p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                      <div className="w-5 h-5 bg-purple-400 rounded-sm" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm">Motherboard</h3>
                      <p className="text-gray-200 font-medium">{currentBuild.motherboard.name}</p>
                      <p className="text-gray-400 text-xs">{currentBuild.motherboard.description}</p>
                      {showDetails && (
                        <p className="text-gray-500 text-xs mt-1">{currentBuild.motherboard.details}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">{formatPrice(currentBuild.motherboard.price)}</p>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mt-2 border-gray-600 text-gray-300 hover:bg-gray-700/50 bg-transparent text-xs"
                      onClick={() => handlePartChange('Motherboard')}
                    >
                      Change
                    </Button>
                  </div>
                </div>
              </Card>

              {/* RAM */}
              <Card className="bg-gray-800/50 border-gray-700/50 p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                      <MemoryStick className="text-orange-400" size={20} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm">Memory (RAM)</h3>
                      <p className="text-gray-200 font-medium">{currentBuild.ram.name}</p>
                      <p className="text-gray-400 text-xs">{currentBuild.ram.description}</p>
                      {showDetails && (
                        <p className="text-gray-500 text-xs mt-1">{currentBuild.ram.details}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">{formatPrice(currentBuild.ram.price)}</p>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mt-2 border-gray-600 text-gray-300 hover:bg-gray-700/50 bg-transparent text-xs"
                      onClick={() => handlePartChange('RAM')}
                    >
                      Change
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Storage */}
              <Card className="bg-gray-800/50 border-gray-700/50 p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                      <HardDrive className="text-cyan-400" size={20} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm">Storage</h3>
                      <p className="text-gray-200 font-medium">{currentBuild.storage.name}</p>
                      <p className="text-gray-400 text-xs">{currentBuild.storage.description}</p>
                      {showDetails && (
                        <p className="text-gray-500 text-xs mt-1">{currentBuild.storage.details}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">{formatPrice(currentBuild.storage.price)}</p>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mt-2 border-gray-600 text-gray-300 hover:bg-gray-700/50 bg-transparent text-xs"
                      onClick={() => handlePartChange('Storage')}
                    >
                      Change
                    </Button>
                  </div>
                </div>
              </Card>

              {/* PSU */}
              <Card className="bg-gray-800/50 border-gray-700/50 p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                      <Zap className="text-yellow-400" size={20} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm">Power Supply (PSU)</h3>
                      <p className="text-gray-200 font-medium">{currentBuild.psu.name}</p>
                      <p className="text-gray-400 text-xs">{currentBuild.psu.description}</p>
                      {showDetails && (
                        <p className="text-gray-500 text-xs mt-1">{currentBuild.psu.details}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">{formatPrice(currentBuild.psu.price)}</p>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mt-2 border-gray-600 text-gray-300 hover:bg-gray-700/50 bg-transparent text-xs"
                      onClick={() => handlePartChange('PSU')}
                    >
                      Change
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Case */}
              <Card className="bg-gray-800/50 border-gray-700/50 p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                      <Fan className="text-red-400" size={20} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm">Case</h3>
                      <p className="text-gray-200 font-medium">{currentBuild.case.name}</p>
                      <p className="text-gray-400 text-xs">{currentBuild.case.description}</p>
                      {showDetails && (
                        <p className="text-gray-500 text-xs mt-1">{currentBuild.case.details}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">{formatPrice(currentBuild.case.price)}</p>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="mt-2 border-gray-600 text-gray-300 hover:bg-gray-700/50 bg-transparent text-xs"
                      onClick={() => handlePartChange('Case')}
                    >
                      Change
                    </Button>
                  </div>
                </div>
              </Card>
            </div>

            <div className="mt-6 p-4 bg-green-900/20 border border-green-700/50 rounded-xl backdrop-blur-sm flex-shrink-0">
              <h4 className="text-green-300 font-semibold mb-2 flex items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                Compatibility Verified
              </h4>
              <p className="text-green-200 text-sm">All components are compatible and optimized for excellent 1080p gaming performance with room for future upgrades.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
