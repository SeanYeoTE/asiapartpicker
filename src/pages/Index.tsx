import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import { MessageSquare, Wrench, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCurrency } from '@/contexts/CurrencyContext';

const Index = () => {
  const [loaded, setLoaded] = useState(false);
  const [prompt, setPrompt] = useState('');
  const navigate = useNavigate();
  const { currency, setCurrency } = useCurrency();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleStartBuilding = () => {
    if (prompt.trim()) {
      navigate('/chat', { state: { initialPrompt: prompt } });
    } else {
      navigate('/chat-demo');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 text-white">
      <Header currency={currency} onCurrencyChange={setCurrency} />
      
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className={`text-center transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            Build something{' '}
            <span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
              🧠 PC Builder
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-2xl mx-auto">
            Create your perfect PC build by chatting with AI
          </p>
          
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 mb-12 max-w-2xl mx-auto border border-gray-700/50">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask PC Builder to create a gaming build that..."
              className="w-full bg-transparent text-white placeholder-gray-400 border-none outline-none resize-none text-lg"
              rows={3}
            />
            
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-2">
                <button className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-sm">Public</span>
                </button>
              </div>
              
              <button
                onClick={handleStartBuilding}
                className="bg-white text-gray-900 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Start Building →
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-gray-900/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
              <div className="w-12 h-12 flex items-center justify-center text-blue-400 mb-4 mx-auto">
                <MessageSquare size={28} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Beginner-Friendly</h3>
              <p className="text-sm text-gray-300">No jargon, just results. Our AI guides you through every step</p>
            </div>
            
            <div className="bg-gray-900/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
              <div className="w-12 h-12 flex items-center justify-center text-purple-400 mb-4 mx-auto">
                <Wrench size={28} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Upgradeable Builds</h3>
              <p className="text-sm text-gray-300">We suggest parts that grow with you over time</p>
            </div>
            
            <div className="bg-gray-900/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
              <div className="w-12 h-12 flex items-center justify-center text-pink-400 mb-4 mx-auto">
                <Zap size={28} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Built for SEA</h3>
              <p className="text-sm text-gray-300">Prices, brands, and shops you actually use</p>
            </div>
          </div>
        </div>
      </div>
      
      <footer className="py-6 border-t border-gray-700/50 text-center text-sm text-gray-400">
        <p>© 2025 PC Builder Assistant. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
