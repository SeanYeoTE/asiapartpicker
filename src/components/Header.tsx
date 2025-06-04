
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Globe } from 'lucide-react';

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
    { path: '/', label: 'Home' },
    { path: '/chat', label: 'Chat' },
    { path: '/chat-demo', label: 'AI PC Builder' },
  ];

  const selectedCurrency = currencies.find(c => c.code === currency) || currencies[0];

  return (
    <header className={`py-6 transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <Link to="/" className="font-bold text-white text-2xl md:text-3xl tracking-widest text-center md:text-left mb-4 md:mb-0 hover:opacity-80 transition-opacity">
            🧠 PC BUILDER
          </Link>
          
          <div className="flex items-center justify-center md:justify-end space-x-6">
            <nav>
              <ul className="flex space-x-6">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link 
                      to={link.path} 
                      className={`text-sm font-medium transition-colors hover:text-white ${
                        location.pathname === link.path 
                          ? 'text-white border-b-2 border-white/50' 
                          : 'text-gray-300'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            
            <div className="flex items-center space-x-2">
              <Globe size={18} className="text-gray-300" />
              <Select value={currency} onValueChange={onCurrencyChange}>
                <SelectTrigger className="w-32 bg-gray-800/50 border-gray-600 text-white backdrop-blur-sm">
                  <SelectValue>
                    <div className="flex items-center space-x-2">
                      <span>{selectedCurrency.flag}</span>
                      <span>{selectedCurrency.code}</span>
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-600 backdrop-blur-sm">
                  {currencies.map((curr) => (
                    <SelectItem key={curr.code} value={curr.code} className="text-white hover:bg-gray-700">
                      <div className="flex items-center space-x-2">
                        <span>{curr.flag}</span>
                        <span>{curr.code}</span>
                        <span className="text-gray-400">- {curr.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
