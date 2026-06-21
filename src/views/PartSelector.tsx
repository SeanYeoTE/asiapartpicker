'use client';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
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
  category?: string;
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
    },
    {
      id: '2',
      name: 'ASUS ROG STRIX B550-F',
      image: '/placeholder.svg',
      specs: {
        socket: 'AM4',
        formFactor: 'ATX',
        memorySlots: '4',
        maxMemory: '128GB'
      },
      rating: 4.7,
      reviewCount: 892,
      price: 189,
      inStock: true
    }
  ]
};

export default function PartSelector() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const partType = searchParams.get('type') || '';
  const fromBuild = searchParams.get('from') === 'build'; // Track if coming from build recommendation
  const { currency, setCurrency, formatPrice } = useCurrency();
  
  const [searchTerm, setSearchTerm] = useState('');
  // ponytail: removed unused useEffect import | upgrade: add when side effects needed
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [filterInStock, setFilterInStock] = useState(false);
  const [selectedParts, setSelectedParts] = useState<string[]>([]);
  const [selectedPartType, setSelectedPartType] = useState(partType);

  // Get all parts when no specific type is selected, or filtered parts when type is selected
  const getAllParts = () => {
    if (!selectedPartType) {
      return Object.entries(mockParts).flatMap(([type, parts]) => 
        parts.map(part => ({ ...part, category: type }))
      );
    }
    return (mockParts[selectedPartType] || []).map(part => ({ ...part, category: selectedPartType }));
  };

  const filteredAndSortedParts = getAllParts()
    .filter(part => {
      const matchesSearch = part.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStock = !filterInStock || part.inStock;
      return matchesSearch && matchesStock;
    })
    .sort((a, b) => {
      let aValue = a[sortBy as keyof PCPart] as string | number | boolean | undefined;
      let bValue = b[sortBy as keyof PCPart] as string | number | boolean | undefined;
      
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
    router.push('/chat');
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star 
        key={index} 
        size={14} 
        className={index < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} 
      />
    ));
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currency={currency} onCurrencyChange={setCurrency} />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <button 
                onClick={() => router.push('/chat')}
                className="text-gray-600 hover:text-gray-900 flex items-center mr-6 transition-colors"
              >
                <ArrowLeft size={20} className="mr-2" />
                <span>Back to Chat</span>
              </button>
              <h1 className="text-gray-900 font-bold text-3xl">
                {selectedPartType ? 
                  `${selectedPartType.charAt(0).toUpperCase() + selectedPartType.slice(1)} Components` : 
                  'Browse PC Parts'
                }
              </h1>
            </div>
            
            <div className="text-gray-600">
              {filteredAndSortedParts.length} parts available
            </div>
          </div>

          {/* Search and Filter Controls */}
          <Card className="slack-card p-6 mb-6">
            <div className="flex flex-wrap gap-4">
              {/* Part Type Filter - only show when browsing all parts */}
              {!fromBuild && (
                <Select value={selectedPartType} onValueChange={setSelectedPartType}>
                  <SelectTrigger className="w-48 slack-input">
                    <SelectValue placeholder="All Part Types" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-gray-200 shadow-lg">
                    <SelectItem value="">All Parts</SelectItem>
                    <SelectItem value="cpu">CPU/Processor</SelectItem>
                    <SelectItem value="gpu">Graphics Card</SelectItem>
                    <SelectItem value="motherboard">Motherboard</SelectItem>
                  </SelectContent>
                </Select>
              )}
              
              <div className="relative flex-1 min-w-80">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder={selectedPartType ? `Search ${selectedPartType}s...` : "Search all parts..."}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 slack-input"
                />
              </div>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48 slack-input">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent className="bg-white border-gray-200 shadow-lg">
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="price">Price</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                </SelectContent>
              </Select>
              
              <Button
                variant="outline"
                onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
                className="slack-button-secondary"
              >
                {sortOrder === 'asc' ? <SortAsc size={16} /> : <SortDesc size={16} />}
              </Button>
              
              <Button
                variant={filterInStock ? "default" : "outline"}
                onClick={() => setFilterInStock(!filterInStock)}
                className={filterInStock ? "slack-button-primary" : "slack-button-secondary"}
              >
                <Filter size={16} className="mr-2" />
                In Stock Only
              </Button>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3 mb-6">
            <Button
              variant="outline"
              onClick={() => setSelectedParts(filteredAndSortedParts.map(p => p.id))}
              className="slack-button-secondary"
            >
              Select All
            </Button>
            <Button
              variant="outline"
              onClick={() => setSelectedParts([])}
              className="slack-button-secondary"
            >
              Clear Selection
            </Button>
            <Button
              disabled={selectedParts.length === 0}
              onClick={handleAddToConfig}
              className="slack-button-primary disabled:opacity-50"
            >
              Add to Build ({selectedParts.length})
            </Button>
          </div>

          {/* Parts Table */}
          <Card className="slack-card">
            <Table>
              <TableHeader>
                <TableRow className="border-gray-200">
                  <TableHead className="text-gray-700 font-semibold">
                    <input type="checkbox" className="mr-3" />
                    Component
                  </TableHead>
                  {!selectedPartType && (
                    <TableHead className="text-gray-700 font-semibold">Category</TableHead>
                  )}
                  {selectedPartType === 'cpu' && (
                    <>
                      <TableHead className="text-gray-700 font-semibold">Cores</TableHead>
                      <TableHead className="text-gray-700 font-semibold">Base Clock</TableHead>
                      <TableHead className="text-gray-700 font-semibold">Socket</TableHead>
                    </>
                  )}
                  {selectedPartType === 'gpu' && (
                    <>
                      <TableHead className="text-gray-700 font-semibold">Memory</TableHead>
                      <TableHead className="text-gray-700 font-semibold">Core Clock</TableHead>
                      <TableHead className="text-gray-700 font-semibold">Interface</TableHead>
                    </>
                  )}
                  <TableHead className="text-gray-700 font-semibold">Rating</TableHead>
                  <TableHead className="text-gray-700 font-semibold">Price</TableHead>
                  <TableHead className="text-gray-700 font-semibold">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAndSortedParts.map((part) => (
                  <TableRow key={part.id} className="border-gray-200 hover:bg-gray-50">
                    <TableCell className="text-gray-900">
                      <div className="flex items-center space-x-4">
                        <input 
                          type="checkbox" 
                          checked={selectedParts.includes(part.id)}
                          onChange={() => handleSelectPart(part.id)}
                          className="rounded"
                        />
                        <img 
                          src={part.image} 
                          alt={part.name} 
                          className="w-12 h-12 rounded-lg object-cover bg-gray-100"
                        />
                        <div>
                          <div className="font-semibold text-gray-900">{part.name}</div>
                          {!part.inStock && (
                            <Badge variant="secondary" className="bg-red-100 text-red-700 mt-1">
                              Out of Stock
                            </Badge>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    
                    {/* Category column when showing all parts */}
                    {!selectedPartType && (
                      <TableCell className="text-gray-700 capitalize">
                        <Badge variant="outline" className="bg-gray-100">
                          {part.category === 'cpu' ? 'CPU' : 
                           part.category === 'gpu' ? 'GPU' : 
                           part.category?.replace(/([A-Z])/g, ' $1').trim()}
                        </Badge>
                      </TableCell>
                    )}
                    
                    {selectedPartType === 'cpu' && (
                      <>
                        <TableCell className="text-gray-700">{part.specs.cores}</TableCell>
                        <TableCell className="text-gray-700">{part.specs.baseClk}</TableCell>
                        <TableCell className="text-gray-700">{part.specs.socket}</TableCell>
                      </>
                    )}
                    
                    {selectedPartType === 'gpu' && (
                      <>
                        <TableCell className="text-gray-700">{part.specs.memory}</TableCell>
                        <TableCell className="text-gray-700">{part.specs.coreClock}</TableCell>
                        <TableCell className="text-gray-700">{part.specs.interface}</TableCell>
                      </>
                    )}
                    
                    <TableCell className="text-gray-700">
                      <div className="flex items-center space-x-1">
                        <div className="flex">{renderStars(part.rating)}</div>
                        <span className="ml-2 text-sm text-gray-500">({part.reviewCount})</span>
                      </div>
                    </TableCell>
                    
                    <TableCell className="text-gray-900 font-bold">
                      {formatPrice(part.price)}
                    </TableCell>
                    
                    <TableCell>
                      <Button 
                        size="sm"
                        disabled={!part.inStock}
                        onClick={handleAddToConfig}
                        className="slack-button-primary disabled:opacity-50 text-sm"
                      >
                        Add
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      </div>
      
      <footer className="py-12 border-t border-gray-200 bg-gray-50 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600">© 2025 PC Builder Assistant. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
