import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { 
  ArrowLeft, Search, Filter, SortAsc, SortDesc, Star 
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import Header from '@/components/Header';
import { useCurrency } from '@/contexts/CurrencyContext';

interface PCPart {
  id: string;
  name: string;
  image: string;
  specs: {
    [key: string]: string;
  };
  rating: number;
  reviewCount: number;
  price: number;
  inStock: boolean;
}

const mockParts: { [key: string]: PCPart[] } = {
  cpu: [
    {
      id: '1',
      name: 'AMD Ryzen 5 5600X',
      image: '/placeholder.svg',
      specs: {
        cores: '6',
        threads: '12',
        baseClk: '3.7 GHz',
        boostClk: '4.6 GHz',
        socket: 'AM4'
      },
      rating: 4.8,
      reviewCount: 1247,
      price: 299,
      inStock: true
    },
    {
      id: '2',
      name: 'Intel Core i5-12400F',
      image: '/placeholder.svg',
      specs: {
        cores: '6',
        threads: '12',
        baseClk: '2.5 GHz',
        boostClk: '4.4 GHz',
        socket: 'LGA1700'
      },
      rating: 4.7,
      reviewCount: 892,
      price: 279,
      inStock: true
    },
    {
      id: '3',
      name: 'AMD Ryzen 7 5700X',
      image: '/placeholder.svg',
      specs: {
        cores: '8',
        threads: '16',
        baseClk: '3.4 GHz',
        boostClk: '4.6 GHz',
        socket: 'AM4'
      },
      rating: 4.9,
      reviewCount: 654,
      price: 389,
      inStock: false
    }
  ],
  gpu: [
    {
      id: '1',
      name: 'NVIDIA RTX 4060',
      image: '/placeholder.svg',
      specs: {
        memory: '8GB GDDR6',
        coreClock: '1830 MHz',
        memoryClock: '17000 MHz',
        interface: 'PCIe 4.0'
      },
      rating: 4.6,
      reviewCount: 2156,
      price: 429,
      inStock: true
    },
    {
      id: '2',
      name: 'AMD RX 6600',
      image: '/placeholder.svg',
      specs: {
        memory: '8GB GDDR6',
        coreClock: '1968 MHz',
        memoryClock: '14000 MHz',
        interface: 'PCIe 4.0'
      },
      rating: 4.4,
      reviewCount: 1832,
      price: 369,
      inStock: true
    }
  ],
  motherboard: [
    {
      id: '1',
      name: 'MSI B450 TOMAHAWK',
      image: '/placeholder.svg',
      specs: {
        socket: 'AM4',
        formFactor: 'ATX',
        memorySlots: '4',
        maxMemory: '128GB'
      },
      rating: 4.5,
      reviewCount: 743,
      price: 155,
      inStock: true
    }
  ]
};

export default function PartSelector() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const partType = searchParams.get('type') || 'cpu';
  const { currency, setCurrency, formatPrice } = useCurrency();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [filterInStock, setFilterInStock] = useState(false);
  const [selectedParts, setSelectedParts] = useState<string[]>([]);

  const parts = mockParts[partType] || [];

  const filteredAndSortedParts = parts
    .filter(part => {
      const matchesSearch = part.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStock = !filterInStock || part.inStock;
      return matchesSearch && matchesStock;
    })
    .sort((a, b) => {
      let aValue: any = a[sortBy as keyof PCPart];
      let bValue: any = b[sortBy as keyof PCPart];
      
      if (sortBy === 'price') {
        aValue = a.price;
        bValue = b.price;
      }
      
      if (sortOrder === 'desc') {
        return aValue > bValue ? -1 : 1;
      }
      return aValue < bValue ? -1 : 1;
    });

  const handleSelectPart = (partId: string) => {
    setSelectedParts(prev => 
      prev.includes(partId) 
        ? prev.filter(id => id !== partId)
        : [...prev, partId]
    );
  };

  const handleAddToConfig = () => {
    // Navigate back to chat with selected part
    navigate('/chat');
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star 
        key={index} 
        size={14} 
        className={index < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'} 
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 text-white">
      <Header currency={currency} onCurrencyChange={setCurrency} />

      <div className="h-[calc(100vh-80px)] flex flex-col">
        <div className="flex-1 p-6 overflow-hidden">
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 h-full flex flex-col">
            <div className="p-6 border-b border-gray-700/50 flex-shrink-0">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <button 
                    onClick={() => navigate('/chat')}
                    className="text-gray-300 hover:text-white flex items-center mr-6 transition-colors"
                  >
                    <ArrowLeft size={20} className="mr-2" />
                    <span>Back to Build</span>
                  </button>
                  <h1 className="text-white font-semibold text-2xl">
                    {partType.toUpperCase()} Selector
                  </h1>
                </div>
                
                <div className="text-gray-300">
                  {filteredAndSortedParts.length} Compatible Products
                </div>
              </div>

              {/* Search and Filter Controls */}
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="relative flex-1 min-w-80">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder={`Search ${partType}s...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 backdrop-blur-sm"
                  />
                </div>
                
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48 bg-gray-800/50 border-gray-600 text-white backdrop-blur-sm">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600 backdrop-blur-sm">
                    <SelectItem value="name">Name</SelectItem>
                    <SelectItem value="price">Price</SelectItem>
                    <SelectItem value="rating">Rating</SelectItem>
                  </SelectContent>
                </Select>
                
                <Button
                  variant="outline"
                  onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
                  className="bg-gray-800/50 border-gray-600 text-white hover:bg-gray-700/50 backdrop-blur-sm"
                >
                  {sortOrder === 'asc' ? <SortAsc size={16} /> : <SortDesc size={16} />}
                </Button>
                
                <Button
                  variant={filterInStock ? "default" : "outline"}
                  onClick={() => setFilterInStock(!filterInStock)}
                  className={filterInStock 
                    ? "bg-blue-600 hover:bg-blue-700" 
                    : "bg-gray-800/50 border-gray-600 text-white hover:bg-gray-700/50 backdrop-blur-sm"
                  }
                >
                  <Filter size={16} className="mr-2" />
                  In Stock Only
                </Button>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setSelectedParts(filteredAndSortedParts.map(p => p.id))}
                  className="bg-gray-800/50 border-gray-600 text-white hover:bg-gray-700/50 backdrop-blur-sm"
                >
                  Select All
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setSelectedParts([])}
                  className="bg-gray-800/50 border-gray-600 text-white hover:bg-gray-700/50 backdrop-blur-sm"
                >
                  Select None
                </Button>
                <Button
                  disabled={selectedParts.length === 0}
                  onClick={handleAddToConfig}
                  className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                >
                  Add Selected to Build
                </Button>
              </div>
            </div>

            {/* Parts Table */}
            <div className="flex-1 overflow-hidden">
              <Card className="bg-gray-800/50 border-gray-600 backdrop-blur-sm h-full overflow-hidden">
                <div className="h-full overflow-auto">
                  <Table>
                    <TableHeader className="sticky top-0 bg-gray-800/80 backdrop-blur-sm z-10">
                      <TableRow className="border-gray-600">
                        <TableHead className="text-gray-300">
                          <input type="checkbox" className="mr-2" />
                          Name
                        </TableHead>
                        {partType === 'cpu' && (
                          <>
                            <TableHead className="text-gray-300">Cores</TableHead>
                            <TableHead className="text-gray-300">Base Clock</TableHead>
                            <TableHead className="text-gray-300">Socket</TableHead>
                          </>
                        )}
                        {partType === 'gpu' && (
                          <>
                            <TableHead className="text-gray-300">Memory</TableHead>
                            <TableHead className="text-gray-300">Core Clock</TableHead>
                            <TableHead className="text-gray-300">Interface</TableHead>
                          </>
                        )}
                        <TableHead className="text-gray-300">Rating</TableHead>
                        <TableHead className="text-gray-300">Price</TableHead>
                        <TableHead className="text-gray-300">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredAndSortedParts.map((part) => (
                        <TableRow key={part.id} className="border-gray-600 hover:bg-gray-700/30">
                          <TableCell className="text-white">
                            <div className="flex items-center space-x-3">
                              <input 
                                type="checkbox" 
                                checked={selectedParts.includes(part.id)}
                                onChange={() => handleSelectPart(part.id)}
                              />
                              <img 
                                src={part.image} 
                                alt={part.name} 
                                className="w-12 h-12 rounded object-cover bg-gray-700"
                              />
                              <div>
                                <div className="font-medium">{part.name}</div>
                                {!part.inStock && (
                                  <Badge variant="secondary" className="bg-red-900/50 text-red-300">
                                    Out of Stock
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </TableCell>
                          
                          {partType === 'cpu' && (
                            <>
                              <TableCell className="text-gray-300">{part.specs.cores}</TableCell>
                              <TableCell className="text-gray-300">{part.specs.baseClk}</TableCell>
                              <TableCell className="text-gray-300">{part.specs.socket}</TableCell>
                            </>
                          )}
                          
                          {partType === 'gpu' && (
                            <>
                              <TableCell className="text-gray-300">{part.specs.memory}</TableCell>
                              <TableCell className="text-gray-300">{part.specs.coreClock}</TableCell>
                              <TableCell className="text-gray-300">{part.specs.interface}</TableCell>
                            </>
                          )}
                          
                          <TableCell className="text-gray-300">
                            <div className="flex items-center space-x-1">
                              {renderStars(part.rating)}
                              <span className="ml-2 text-sm">({part.reviewCount})</span>
                            </div>
                          </TableCell>
                          
                          <TableCell className="text-white font-bold">
                            {formatPrice(part.price)}
                          </TableCell>
                          
                          <TableCell>
                            <Button 
                              size="sm"
                              disabled={!part.inStock}
                              onClick={handleAddToConfig}
                              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                            >
                              Add
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
