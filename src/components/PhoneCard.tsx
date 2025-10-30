import { useNavigate } from 'react-router-dom';
import { MobilePhone } from '../lib/supabase';

interface PhoneCardProps {
  phone: MobilePhone;
}

export default function PhoneCard({ phone }: PhoneCardProps) {
  const navigate = useNavigate();

  const parsePrice = (priceStr: string): number => {
    if (!priceStr) return 0;
    const match = priceStr.match(/[\d,]+/);
    if (!match) return 0;
    return parseInt(match[0].replace(/,/g, ''));
  };

  const price = parsePrice(phone['Launched Price (India)']);

  const handleViewDetails = () => {
    navigate(`/phone/${encodeURIComponent(phone['Model Name'])}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <p className="text-sm font-medium text-gray-500">{phone['Company Name']}</p>
            <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">{phone['Model Name']}</h3>
          </div>
          <div className="flex items-center gap-1 bg-blue-50 px-2 py-1 rounded-lg">
            <span className="text-xs font-medium text-gray-600">{phone['Launched Year']}</span>
          </div>
        </div>

        {/* <div className="grid grid-cols-2 gap-2 my-3 text-xs">
          <div className="bg-gray-50 px-2 py-1.5 rounded">
            <span className="text-gray-600">RAM:</span>
            <span className="font-medium text-gray-900 ml-1">{phone['RAM']}</span>
          </div>
          <div className="bg-gray-50 px-2 py-1.5 rounded">
            <span className="text-gray-600">Screen:</span>
            <span className="font-medium text-gray-900 ml-1">{phone['Screen Size']}</span>
          </div>
        </div>

        <div className="space-y-1 text-xs text-gray-600 mb-3">
          {phone['Processor'] && (
            <p className="line-clamp-1">
              <span className="font-medium">Processor:</span> {phone['Processor']}
            </p>
          )}
          {phone['Back Camera'] && (
            <p className="line-clamp-1">
              <span className="font-medium">Camera:</span> {phone['Back Camera']}
            </p>
          )}
          {phone['Battery Capacity'] && (
            <p>
              <span className="font-medium">Battery:</span> {phone['Battery Capacity']}
            </p>
          )}
        </div> */}

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <p className="text-2xl font-bold text-gray-900">₹{price.toLocaleString('en-IN')}</p>
          <span>
          <button
            onClick={handleViewDetails}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            View Details
          </button>
          </span>
        </div>
      </div>
    </div>
  );
}
