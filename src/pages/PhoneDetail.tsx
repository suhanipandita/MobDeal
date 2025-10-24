import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Smartphone, Cpu, Camera, Battery, Monitor, Weight, Calendar, Globe } from 'lucide-react';
import { supabase, MobilePhone } from '../lib/supabase';

export default function PhoneDetail() {
  const { modelName } = useParams<{ modelName: string }>();
  const navigate = useNavigate();
  const [phone, setPhone] = useState<MobilePhone | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPhoneDetails();
  }, [modelName]);

  const fetchPhoneDetails = async () => {
    try {
      const { data, error } = await supabase
        .from('mobile dataset')
        .select('*')
        .eq('Model Name', decodeURIComponent(modelName || ''))
        .maybeSingle();

      if (error) throw error;
      setPhone(data);
    } catch (error) {
      console.error('Error fetching phone details:', error);
    } finally {
      setLoading(false);
    }
  };

  const parsePrice = (priceStr: string): string => {
    if (!priceStr) return 'N/A';
    return priceStr;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  if (!phone) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Phone not found</h2>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const specs = [
    { icon: Cpu, label: 'Processor', value: phone['Processor'] },
    { icon: Smartphone, label: 'RAM', value: phone['RAM'] },
    { icon: Monitor, label: 'Screen Size', value: phone['Screen Size'] },
    { icon: Camera, label: 'Front Camera', value: phone['Front Camera'] },
    { icon: Camera, label: 'Back Camera', value: phone['Back Camera'] },
    { icon: Battery, label: 'Battery', value: phone['Battery Capacity'] },
    { icon: Weight, label: 'Weight', value: phone['Mobile Weight'] },
    { icon: Calendar, label: 'Launch Year', value: phone['Launched Year']?.toString() },
  ];

  const prices = [
    { country: 'India', flag: '🇮🇳', price: parsePrice(phone['Launched Price (India)']) },
    { country: 'USA', flag: '🇺🇸', price: parsePrice(phone['Launched Price (USA)']) },
    { country: 'China', flag: '🇨🇳', price: parsePrice(phone['Launched Price (China)']) },
    { country: 'Dubai', flag: '🇦🇪', price: parsePrice(phone['Launched Price (Dubai)']) },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to All Phones</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-8">
            <div className="flex flex-col md:flex-row gap-8 mb-8">
              <div className="md:w-1/3">
                <div className="aspect-square bg-gradient-to-br from-blue-50 to-gray-100 rounded-xl flex items-center justify-center">
                  <Smartphone className="w-48 h-48 text-gray-400" />
                </div>
              </div>

              <div className="md:w-2/3">
                <div className="mb-6">
                  <p className="text-lg font-medium text-gray-600 mb-1">{phone['Company Name']}</p>
                  <h1 className="text-4xl font-bold text-gray-900 mb-4">{phone['Model Name']}</h1>
                  <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold text-blue-900">Launched in {phone['Launched Year']}</span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl p-6 mb-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Globe className="w-6 h-6" />
                    Global Pricing
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    {prices.map((item) => (
                      <div key={item.country} className="bg-white/10 backdrop-blur rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl">{item.flag}</span>
                          <span className="font-medium">{item.country}</span>
                        </div>
                        <p className="text-2xl font-bold">{item.price}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Technical Specifications</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {specs.map((spec, index) => (
                  spec.value && (
                    <div
                      key={index}
                      className="bg-gray-50 rounded-xl p-5 border border-gray-200 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-100 rounded-lg p-2">
                          <spec.icon className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-600 mb-1">{spec.label}</p>
                          <p className="text-lg font-semibold text-gray-900">{spec.value}</p>
                        </div>
                      </div>
                    </div>
                  )
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
