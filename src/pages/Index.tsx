
import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import { MessageSquare, Wrench, Zap, ArrowRight } from 'lucide-react';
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
    <div className="min-h-screen bg-white text-gray-900">
      <Header currency={currency} onCurrencyChange={setCurrency} />
      
      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <div className={`text-center transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto mb-16">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Where{' '}
              <span className="text-purple-600">
                PC builds
              </span>{' '}
              happen
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Share it. Discuss it. Get it done. Side by side with AI agents.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button
                onClick={handleStartBuilding}
                className="bg-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-purple-700 transition-colors flex items-center justify-center"
              >
                GET STARTED
              </button>
              <button className="border border-purple-600 text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-purple-50 transition-colors flex items-center justify-center">
                FIND YOUR BUILD <ArrowRight className="ml-2" size={20} />
              </button>
            </div>
          </div>

          {/* Trusted by logos section */}
          <div className="mb-16">
            <p className="text-sm text-gray-500 mb-8 uppercase tracking-wider font-medium">
              TRUSTED BY PC BUILDERS WORLDWIDE
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              <div className="text-2xl font-bold text-gray-400">NVIDIA</div>
              <div className="text-2xl font-bold text-gray-400">AMD</div>
              <div className="text-2xl font-bold text-gray-400">INTEL</div>
              <div className="text-2xl font-bold text-gray-400">CORSAIR</div>
              <div className="text-2xl font-bold text-gray-400">ASUS</div>
            </div>
          </div>
          
          {/* Chat Input Section */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 mb-16 max-w-3xl mx-auto shadow-lg">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask PC Builder to create a gaming build that can run the latest games at 1440p..."
              className="w-full bg-transparent text-gray-900 placeholder-gray-500 border-none outline-none resize-none text-lg min-h-[100px]"
              rows={4}
            />
            
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600 font-medium">AI Assistant Ready</span>
              </div>
              
              <button
                onClick={handleStartBuilding}
                className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center"
              >
                Start Building <ArrowRight className="ml-2" size={16} />
              </button>
            </div>
          </div>
          
          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <MessageSquare size={32} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Beginner-Friendly</h3>
              <p className="text-gray-600 leading-relaxed">No jargon, just results. Our AI guides you through every step with clear explanations.</p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <Wrench size={32} className="text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Upgradeable Builds</h3>
              <p className="text-gray-600 leading-relaxed">We suggest parts that grow with you over time, ensuring your investment lasts.</p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-pink-100 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <Zap size={32} className="text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Built for SEA</h3>
              <p className="text-gray-600 leading-relaxed">Prices, brands, and shops you actually use in Southeast Asia.</p>
            </div>
          </div>
        </div>
      </div>
      
      <footer className="py-12 border-t border-gray-200 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600">© 2025 PC Builder Assistant. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
