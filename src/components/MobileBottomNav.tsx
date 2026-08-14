import { Home, Grid, ShoppingBag, PhoneCall } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { BUSINESS_INFO } from '../data/products';

interface MobileBottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ activeTab, setActiveTab }) => {
  const { getTotalItems, setIsCartOpen } = useCartStore();
  const totalItems = getTotalItems();

  const handleNav = (tabId: string) => {
    setActiveTab(tabId);
    const element = document.getElementById(tabId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 shadow-2xl py-2 px-3">
      <div className="grid grid-cols-4 items-center gap-1 text-center">
        
        {/* Home */}
        <button
          onClick={() => handleNav('home')}
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-colors ${
            activeTab === 'home' ? 'text-emerald-600 font-bold' : 'text-slate-500'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Home</span>
        </button>

        {/* Catalog */}
        <button
          onClick={() => handleNav('catalog')}
          className={`flex flex-col items-center justify-center py-1 rounded-xl transition-colors ${
            activeTab === 'catalog' ? 'text-emerald-600 font-bold' : 'text-slate-500'
          }`}
        >
          <Grid className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Catalog</span>
        </button>

        {/* Sticky Cart Trigger Button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center justify-center py-1 rounded-xl text-slate-700 transition-colors"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 text-slate-800" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] font-black text-white bg-emerald-600 rounded-full shadow-md animate-bounce">
                {totalItems}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold mt-0.5">Cart</span>
        </button>

        {/* Quick WhatsApp */}
        <a
          href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1 rounded-xl text-emerald-600 font-bold"
        >
          <PhoneCall className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">WhatsApp</span>
        </a>

      </div>
    </div>
  );
};
