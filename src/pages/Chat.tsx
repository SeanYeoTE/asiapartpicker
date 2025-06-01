
import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

const Chat = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const initialPrompt = location.state?.initialPrompt || '';

  useEffect(() => {
    if (initialPrompt) {
      // Add user's initial message
      const userMessage: Message = {
        id: '1',
        content: initialPrompt,
        isUser: true,
        timestamp: new Date()
      };

      setMessages([userMessage]);
      setIsLoading(true);

      // Simulate AI response after a delay
      setTimeout(() => {
        const aiResponse: Message = {
          id: '2',
          content: `Based on your requirements: "${initialPrompt}"

Here's my recommended PC build:

**AMD Gaming Build - ₱50,000 Budget**

🔧 **CPU**: AMD Ryzen 5 5600 (₱8,500)
- 6 cores, 12 threads
- Perfect for gaming and multitasking
- Great upgrade path on AM4 platform

🎮 **GPU**: RTX 4060 (₱18,000)
- Excellent 1080p gaming performance
- Ray tracing support
- DLSS 3 for better frame rates

🧠 **RAM**: Corsair Vengeance LPX 16GB DDR4-3200 (₱3,500)
- Fast dual-channel kit
- Easily upgradeable to 32GB later

💾 **Storage**: Kingston NV2 500GB NVMe SSD (₱2,500)
- Fast boot and load times
- Add more storage later as needed

🏠 **Motherboard**: MSI B450M PRO-VDH MAX (₱4,000)
- Solid features for the price
- Supports future CPU upgrades

⚡ **PSU**: Seasonic Focus GX-550 80+ Gold (₱4,500)
- Reliable and efficient
- 10-year warranty

🏠 **Case**: Tecware Nexus M (₱2,500)
- Good airflow design
- Clean aesthetic

**Total: ₱43,500** (₱6,500 under budget for peripherals!)

This build offers excellent gaming performance at 1080p and has clear upgrade paths. You can easily add more RAM, storage, or upgrade the GPU later. What would you like to know more about?`,
          isUser: false,
          timestamp: new Date()
        };

        setMessages(prev => [...prev, aiResponse]);
        setIsLoading(false);
      }, 2000);
    }
  }, [initialPrompt]);

  const handleSendMessage = () => {
    if (!currentInput.trim()) {
      toast({
        title: "Please enter a message",
        variant: "destructive",
      });
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      content: currentInput,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentInput('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: `I understand you want to know more about "${currentInput}". Let me help you with that specific aspect of your PC build. 

Based on your question, here are some additional recommendations and explanations that should help you make the best decision for your needs.`,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-arcade-dark flex flex-col">
      {/* Header */}
      <header className="bg-black border-b border-gray-800 p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button 
            onClick={() => navigate('/')}
            className="text-gray-300 hover:text-white flex items-center"
          >
            <ArrowLeft size={20} className="mr-2" />
            <span>Back to Home</span>
          </button>
          <h1 className="text-white font-semibold">PC Builder Assistant</h1>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-lg ${
                  message.isUser
                    ? 'bg-arcade-purple text-white'
                    : 'bg-arcade-terminal/40 text-gray-100 border border-gray-700'
                }`}
              >
                <div className="whitespace-pre-wrap">{message.content}</div>
                <div className="text-xs opacity-70 mt-2">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-arcade-terminal/40 border border-gray-700 p-4 rounded-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-arcade-purple rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-arcade-purple rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-arcade-purple rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-black border-t border-gray-800 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex space-x-2">
            <textarea
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about components, upgrades, or anything else..."
              className="flex-1 bg-arcade-terminal/40 text-white rounded-lg p-3 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-arcade-purple resize-none min-h-[50px] max-h-[120px]"
              disabled={isLoading}
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !currentInput.trim()}
              className="bg-arcade-purple hover:bg-opacity-90 text-white p-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
