import { X, SlidersHorizontal } from 'lucide-react';

export interface FilterState {
  minPrice: number;
  maxPrice: number;
  ram: number[];
  storage: number[];
  brands: string[];
  minRating: number;
  processors: string[];
  batteries: string[];
  screenSizes: string[];
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  availableBrands: string[];
  availableProcessors: string[];
  availableBatteries: string[];
  availableScreenSizes: string[];
}

export default function Sidebar({ isOpen, onClose, filters, onFilterChange, availableBrands, availableProcessors, availableBatteries, availableScreenSizes }: SidebarProps) {
  const ramOptions = [2, 4, 6, 8, 12, 16];
  const storageOptions = [32, 64, 128, 256, 512, 1024];

  const handlePriceChange = (type: 'min' | 'max', value: string) => {
    const numValue = value === '' ? 0 : Number(value);
    onFilterChange({
      ...filters,
      [type === 'min' ? 'minPrice' : 'maxPrice']: numValue
    });
  };

  const toggleArrayFilter = (array: number[] | string[], value: number | string, key: 'ram' | 'storage' | 'brands' | 'processors' | 'batteries' | 'screenSizes') => {
    const currentArray = filters[key] as (number[] | string[]);
    const newArray = currentArray.includes(value as never)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value as never];
    onFilterChange({ ...filters, [key]: newArray });
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen bg-white border-r border-gray-200 w-80 z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-gray-700" />
              <h2 className="text-xl font-semibold text-gray-900">Filters</h2>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Price Range</h3>
              <div className="space-y-2">
                <input
                  type="number"
                  placeholder="Min Price"
                  value={filters.minPrice || ''}
                  onChange={(e) => handlePriceChange('min', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="number"
                  placeholder="Max Price"
                  value={filters.maxPrice || ''}
                  onChange={(e) => handlePriceChange('max', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-3">Brand</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {availableBrands.map(brand => (
                  <label key={brand} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
                    <input
                      type="checkbox"
                      checked={filters.brands.includes(brand)}
                      onChange={() => toggleArrayFilter(filters.brands, brand, 'brands')}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-3">RAM (GB)</h3>
              <div className="space-y-2">
                {ramOptions.map(ram => (
                  <label key={ram} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
                    <input
                      type="checkbox"
                      checked={filters.ram.includes(ram)}
                      onChange={() => toggleArrayFilter(filters.ram, ram, 'ram')}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{ram} GB</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-3">Processor</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {availableProcessors.map(processor => (
                  <label key={processor} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
                    <input
                      type="checkbox"
                      checked={filters.processors.includes(processor)}
                      onChange={() => toggleArrayFilter(filters.processors, processor, 'processors')}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{processor}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-3">Battery Capacity</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {availableBatteries.map(battery => (
                  <label key={battery} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
                    <input
                      type="checkbox"
                      checked={filters.batteries.includes(battery)}
                      onChange={() => toggleArrayFilter(filters.batteries, battery, 'batteries')}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{battery}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-3">Screen Size</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {availableScreenSizes.map(size => (
                  <label key={size} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded">
                    <input
                      type="checkbox"
                      checked={filters.screenSizes.includes(size)}
                      onChange={() => toggleArrayFilter(filters.screenSizes, size, 'screenSizes')}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{size}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={() => onFilterChange({
                minPrice: 0,
                maxPrice: 0,
                ram: [],
                storage: [],
                brands: [],
                minRating: 0,
                processors: [],
                batteries: [],
                screenSizes: []
              })}
              className="w-full py-2 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
            >
              Clear All Filters
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
