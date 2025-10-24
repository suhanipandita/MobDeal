import { useState, useEffect } from 'react';
import { Menu, Search, ShoppingCart, ArrowUpDown, Smartphone } from 'lucide-react';
import Sidebar, { FilterState } from './components/Sidebar';
import PhoneCard from './components/PhoneCard';
import { supabase, MobilePhone } from './lib/supabase';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [phones, setPhones] = useState<MobilePhone[]>([]);
  const [filteredPhones, setFilteredPhones] = useState<MobilePhone[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [availableBrands, setAvailableBrands] = useState<string[]>([]);
  const [availableProcessors, setAvailableProcessors] = useState<string[]>([]);
  const [availableBatteries, setAvailableBatteries] = useState<string[]>([]);
  const [availableScreenSizes, setAvailableScreenSizes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'price-low' | 'price-high' | 'newest'>('newest');

  const [filters, setFilters] = useState<FilterState>({
    minPrice: 0,
    maxPrice: 0,
    ram: [],
    storage: [],
    brands: [],
    minRating: 0,
    processors: [],
    batteries: [],
    screenSizes: []
  });

  useEffect(() => {
    fetchPhones();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [phones, filters, searchQuery, sortBy]);

  const fetchPhones = async () => {
    try {
      const { data, error } = await supabase
        .from('mobile dataset')
        .select('*')
        .order('Launched Year', { ascending: false });

      if (error) throw error;

      setPhones(data || []);

      const brands = Array.from(new Set((data || []).map(phone => phone['Company Name']))).sort();
      setAvailableBrands(brands);

      const processors = Array.from(new Set((data || []).map(phone => phone['Processor']).filter(Boolean))).sort();
      setAvailableProcessors(processors);

      const batteries = Array.from(new Set((data || []).map(phone => phone['Battery Capacity']).filter(Boolean))).sort();
      setAvailableBatteries(batteries);

      const screenSizes = Array.from(new Set((data || []).map(phone => phone['Screen Size']).filter(Boolean))).sort();
      setAvailableScreenSizes(screenSizes);
    } catch (error) {
      console.error('Error fetching phones:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...phones];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(phone =>
        phone['Company Name']?.toLowerCase().includes(query) ||
        phone['Model Name']?.toLowerCase().includes(query) ||
        phone['Processor']?.toLowerCase().includes(query)
      );
    }

    const parsePrice = (priceStr: string): number => {
      if (!priceStr) return 0;
      const match = priceStr.match(/[\d,]+/);
      if (!match) return 0;
      return parseInt(match[0].replace(/,/g, ''));
    };

    if (filters.minPrice > 0) {
      filtered = filtered.filter(phone => parsePrice(phone['Launched Price (India)']) >= filters.minPrice);
    }

    if (filters.maxPrice > 0) {
      filtered = filtered.filter(phone => parsePrice(phone['Launched Price (India)']) <= filters.maxPrice);
    }

    if (filters.ram.length > 0) {
      filtered = filtered.filter(phone => {
        const ramValue = parseInt(phone['RAM']);
        return filters.ram.includes(ramValue);
      });
    }

    if (filters.brands.length > 0) {
      filtered = filtered.filter(phone => filters.brands.includes(phone['Company Name']));
    }

    if (filters.processors.length > 0) {
      filtered = filtered.filter(phone => filters.processors.includes(phone['Processor']));
    }

    if (filters.batteries.length > 0) {
      filtered = filtered.filter(phone => filters.batteries.includes(phone['Battery Capacity']));
    }

    if (filters.screenSizes.length > 0) {
      filtered = filtered.filter(phone => filters.screenSizes.includes(phone['Screen Size']));
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => parsePrice(a['Launched Price (India)']) - parsePrice(b['Launched Price (India)']));
        break;
      case 'price-high':
        filtered.sort((a, b) => parsePrice(b['Launched Price (India)']) - parsePrice(a['Launched Price (India)']));
        break;
      case 'newest':
        filtered.sort((a, b) => b['Launched Year'] - a['Launched Year']);
        break;
    }

    setFilteredPhones(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
            >
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
            <div className="flex items-center gap-2">
              <Smartphone className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">MobDeal</h1>
            </div>
          </div>

          <div className="flex-1 max-w-2xl mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search phones by brand, model, or processor..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <ShoppingCart className="w-5 h-5" />
            <span className="font-medium">Cart (0)</span>
          </button>
        </div>
      </header>

      <div className="flex">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          filters={filters}
          onFilterChange={setFilters}
          availableBrands={availableBrands}
          availableProcessors={availableProcessors}
          availableBatteries={availableBatteries}
          availableScreenSizes={availableScreenSizes}
        />

        <main className="flex-1 p-6">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">
                {searchQuery || filters.brands.length > 0 || filters.ram.length > 0 || filters.processors.length > 0 || filters.batteries.length > 0 || filters.screenSizes.length > 0
                  ? `Found ${filteredPhones.length} phones`
                  : 'All Mobile Phones'}
              </h2>
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-5 h-5 text-gray-500" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-700 font-medium"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
            <p className="text-gray-600">
              {filteredPhones.length === 0 && !loading
                ? 'No phones match your filters. Try adjusting your search criteria.'
                : 'Browse our collection of the latest smartphones'}
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPhones.map(phone => (
                <PhoneCard key={phone['Model Name']} phone={phone} />
              ))}
            </div>
          )}

          {!loading && filteredPhones.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No phones found matching your criteria</p>
              <button
                onClick={() => {
                  setFilters({
                    minPrice: 0,
                    maxPrice: 0,
                    ram: [],
                    storage: [],
                    brands: [],
                    minRating: 0,
                    processors: [],
                    batteries: [],
                    screenSizes: []
                  });
                  setSearchQuery('');
                }}
                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
