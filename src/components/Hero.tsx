import React from 'react';
import { ShoppingBag, ArrowRight, ShieldCheck, Sparkles, CheckCircle2, Flame } from 'lucide-react';
import { PRODUCTS, BUSINESS_INFO } from '../data/products';
import { useCartStore } from '../store/useCartStore';

interface HeroProps {
  onBrowseClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBrowseClick }) => {
  const { setSelectedProduct } = useCartStore();
  const flagships = PRODUCTS.filter(p => p.isFlagship);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-10 pb-20 lg:pt-16 lg:pb-28">
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-pink-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Text Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-emerald-300 text-xs sm:text-sm font-semibold tracking-wide shadow-inner">
              <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
              <span>Official OMASOK Cleaning & Hygiene Direct Store</span>
              <span className="px-2 py-0.5 rounded-full bg-pink-500 text-white text-[10px] font-black uppercase">Direct</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              Sparkling Clean Tiles & <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-300 to-emerald-400">Germ-Free</span> Bathrooms.
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Experience the unmatched cleaning power of <strong className="text-white font-semibold">OMASOK Tiles & Toilet Wash</strong>. 
              Our Triple Action disinfectant formula restores tile shine, dissolves stubborn stains, and kills 99.9% of germs.
            </p>

            {/* Key Benefits List */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs sm:text-sm font-medium text-slate-200">
              <div className="flex items-center gap-2 bg-white/5 p-2.5 rounded-xl border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" />
                <span>Restores Tile Shine</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 p-2.5 rounded-xl border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Triple Action Formula</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 p-2.5 rounded-xl border border-white/10 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Kills 99.9% Germs</span>
              </div>
            </div>

            {/* Call To Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              
              {/* WhatsApp Fast Order CTA */}
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent('Hello OMASOK Hygiene! I would like to inquire about ordering Tiles Wash & Toilet Wash cleaners directly.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-base tracking-wide shadow-xl whatsapp-glow transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
                  alt="WhatsApp" 
                  className="w-6 h-6"
                />
                <span>Order Instant on WhatsApp</span>
              </a>

              {/* Browse Catalog CTA */}
              <button
                onClick={onBrowseClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-base transition-all transform hover:-translate-y-0.5"
              >
                <ShoppingBag className="w-5 h-5 text-slate-300" />
                <span>Browse Full Catalog</span>
                <ArrowRight className="w-4 h-4 text-slate-300 ml-1" />
              </button>
            </div>

            {/* Trust Assurance Bar */}
            <div className="flex items-center justify-center lg:justify-start gap-6 pt-4 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>100% Quality Guaranteed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-pink-400" />
                <span>Direct Factory Prices</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Flagship Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Product Showcase Card Stack */}
              <div className="relative z-10 bg-slate-800/80 backdrop-blur-xl border border-slate-700/80 p-6 rounded-3xl shadow-2xl space-y-6">
                
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-pink-400 bg-pink-500/10 px-3 py-1 rounded-full border border-pink-500/20">
                    Flagship Formulations
                  </span>
                  <span className="text-xs text-slate-400 font-medium">3 Core Products</span>
                </div>

                {/* 3 Product Thumbnails Grid */}
                <div className="grid grid-cols-3 gap-3">
                  {flagships.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => setSelectedProduct(product)}
                      className="group cursor-pointer bg-slate-900/90 rounded-2xl p-2 border border-slate-700/60 hover:border-emerald-500/50 transition-all hover:scale-105"
                    >
                      <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-2 bg-slate-950">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <span className="absolute bottom-1 right-1 text-[9px] font-bold px-1.5 py-0.5 rounded bg-black/70 text-white">
                          ₦{product.price.toLocaleString()}
                        </span>
                      </div>
                      <p className="text-[11px] font-bold text-white line-clamp-1 group-hover:text-emerald-400 transition-colors">
                        {product.name.replace('OMASOK ', '')}
                      </p>
                      <p className="text-[10px] text-slate-400">{product.size}</p>
                    </div>
                  ))}
                </div>

                {/* Direct Highlight Banner */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-pink-900/40 via-purple-900/40 to-slate-900 border border-pink-500/30 flex items-center justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-white">Triple Action Master Trio Pack</p>
                    <p className="text-[11px] text-slate-300">Get Pink + Orange + Blue at 20% discount</p>
                  </div>
                  <button
                    onClick={() => {
                      const trio = PRODUCTS.find(p => p.id === 'omasok-trio-master-bundle');
                      if (trio) setSelectedProduct(trio);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs font-bold shrink-0 transition-colors shadow-md"
                  >
                    View Bundle
                  </button>
                </div>

                {/* Safety Warning Preview */}
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-medium flex items-center gap-2">
                  <span className="font-bold text-amber-400 uppercase text-[10px] bg-amber-500/20 px-1.5 py-0.5 rounded">Notice</span>
                  <span>Do not mix with other chemicals (Hypo/Jik). Use OMASOK directly.</span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
