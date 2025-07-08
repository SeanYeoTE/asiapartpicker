
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Globe, Search } from 'lucide-react';

interface Currency {
  code: string;
  symbol: string;
  name: string;
  flag: string;
}

const currencies: Currency[] = [
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', flag: '🇸🇬' },
  { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸' },
  { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺' },
  { code: 'GBP', symbol: '£', name: 'British Pound', flag: '🇬🇧' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵' },
  { code: 'PHP', symbol: '₱', name: 'Philippine Peso', flag: '🇵🇭' },
  { code: 'MYR', symbol: 'RM', name: 'Malaysian Ringgit', flag: '🇲🇾' },
  { code: 'THB', symbol: '฿', name: 'Thai Baht', flag: '🇹🇭' },
];

export interface HeaderProps {
  currency?: string;
  onCurrencyChange?: (currency: string) => void;
}

const Header = ({ currency = 'SGD', onCurrencyChange }: HeaderProps) => {
  const [loaded, setLoaded] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoaded(true);
  }, []);

  const navLinks = [
    { path: '/', label: 'Features' },
    { path: '/chat', label: 'Solutions' },
    { path: '/chat-demo', label: 'Enterprise' },
    { path: '/part-selector', label: 'Resources' },
  ];

  const selectedCurrency = currencies.find(c => c.code === currency) || currencies[0];
  const isHomePage = location.pathname === '/';

  return (
    <header className={`py-4 border-b border-gray-200 bg-white transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">🧠</span>
            </div>
            <span className="font-bold text-xl text-gray-900">PC Builder</span>
          </Link>
          
          {/* Navigation */}
          <nav className="hidden md:flex">
            <ul className="flex space-x-8">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className={`text-sm font-medium transition-colors hover:text-purple-600 ${
                      location.pathname === link.path 
                        ? 'text-purple-600' 
                        : 'text-gray-700'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          
          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Search icon for non-home pages */}
            {!isHomePage && (
              <button className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
                <Search size={20} />
              </button>
            )}
            
            {/* Currency selector */}
            <div className="flex items-center space-x-2">
              <Globe size={16} className="text-gray-500" />
              <Select value={currency} onValueChange={onCurrencyChange}>
                <SelectTrigger className="w-24 border-gray-200 bg-white text-gray-700 text-sm">
                  <SelectValue>
                    <div className="flex items-center space-x-1">
                      <span className="text-xs">{selectedCurrency.flag}</span>
                      <span>{selectedCurrency.code}</span>
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent className="bg-white border-gray-200 shadow-lg">
                  {currencies.map((curr) => (
                    <SelectItem key={curr.code} value={curr.code} className="text-gray-700 hover:bg-gray-50">
                      <div className="flex items-center space-x-2">
                        <span>{curr.flag}</span>
                        <span>{curr.code}</span>
                        <span className="text-gray-500 text-xs">- {curr.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            {/* Action buttons */}
            <div className="flex items-center space-x-3">
              <Link 
                to="/chat" 
                className="text-sm font-medium text-gray-700 hover:text-purple-600 transition-colors"
              >
                Sign in
              </Link>
              <Link 
                to="/chat-demo"
                className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
              >
                GET STARTED
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
