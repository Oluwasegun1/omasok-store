import { Phone, Mail, MapPin, Sparkles } from 'lucide-react';
import { BUSINESS_INFO, CATEGORIES } from '../data/products';
import { useCartStore } from '../store/useCartStore';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  const { setSelectedCategory } = useCartStore();

  const handleNav = (tabId: string) => {
    setActiveTab(tabId);
    const element = document.getElementById(tabId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCategoryNav = (cat: string) => {
    setSelectedCategory(cat);
    handleNav('catalog');
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-28 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Column 1: Brand & Tagline */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-700 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 text-lg">
                  OM
                </div>
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white">OMASOK</span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Formulated for ultimate surface hygiene, tile brightness restoration, and toilet germ disinfection. Order directly from the manufacturer via WhatsApp.
            </p>

            {/* Social Links */}
            <div className="pt-2">
              <span className="block text-[11px] font-bold uppercase text-slate-500 tracking-wider mb-2">
                Follow Us On Social
              </span>
              <div className="flex items-center gap-3">
                {[
                  { name: 'Instagram', url: '#', icon: '📸' },
                  { name: 'Facebook', url: '#', icon: '📘' },
                  { name: 'TikTok', url: '#', icon: '🎵' }
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    onClick={(e) => e.preventDefault()}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
                  >
                    <span>{social.icon}</span>
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { id: 'home', label: 'Home Page' },
                { id: 'catalog', label: 'Browse Catalog' },
                { id: 'how-it-works', label: 'How It Works' },
                { id: 'about', label: 'About OMASOK' },
                { id: 'contact', label: 'Contact & Support' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNav(link.id)}
                    className="hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              Cleaning Categories
            </h4>
            <ul className="space-y-2 text-xs">
              {CATEGORIES.slice(1).map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => handleCategoryNav(cat)}
                    className="hover:text-emerald-400 transition-colors text-left"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: WhatsApp Direct */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">
              Direct Contact
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-500" />
                <span className="text-white font-bold">{BUSINESS_INFO.formattedPhone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400" />
                <span>{BUSINESS_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span className="line-clamp-2">{BUSINESS_INFO.address}</span>
              </div>
            </div>

            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-colors"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>

        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} OMASOK Hygiene Products. All Rights Reserved.</p>
          <div className="flex items-center gap-2">
            <span>Powered by WhatsApp E-Commerce Solution</span>
            <Sparkles className="w-3.5 h-3.5 text-pink-500" />
          </div>
        </div>

      </div>
    </footer>
  );
};
