import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, ShoppingBag, ShieldAlert, Star, PhoneCall, Sparkles, CheckCircle2 } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { BUSINESS_INFO } from '../data/products';
import type { ProductSize } from '../data/products';

export const ProductModal: React.FC = () => {
  const { selectedProduct, setSelectedProduct, addToCart } = useCartStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);

  // Reset size selection whenever the modal opens for a new product
  useEffect(() => {
    setSelectedSizeIndex(0);
    setQuantity(1);
  }, [selectedProduct?.id]);

  if (!selectedProduct) return null;

  const hasSizes = !!(selectedProduct.sizes && selectedProduct.sizes.length > 0);
  const activeSize: ProductSize | undefined = hasSizes ? selectedProduct.sizes![selectedSizeIndex] : undefined;

  const displayImage         = activeSize ? activeSize.image         : selectedProduct.image;
  const displayPrice         = activeSize ? activeSize.price         : selectedProduct.price;
  const displayOriginalPrice = activeSize ? activeSize.originalPrice : selectedProduct.originalPrice;
  const displayVolume        = activeSize ? activeSize.volume        : selectedProduct.size;
  const displaySizeLabel     = activeSize ? `${activeSize.label} – ${activeSize.volume}` : selectedProduct.size;

  // Effective product for cart/WhatsApp (merges selected size info)
  const effectiveProduct = activeSize
    ? {
        ...selectedProduct,
        id: `${selectedProduct.id.replace(/-(small|medium|large)$/, '')}-${activeSize.label.toLowerCase()}`,
        price: activeSize.price,
        originalPrice: activeSize.originalPrice,
        image: activeSize.image,
        size: `${activeSize.label} – ${activeSize.volume}`,
      }
    : selectedProduct;

  const handleAddToCart = () => {
    addToCart(effectiveProduct, quantity);
    setSelectedProduct(null);
    setQuantity(1);
  };

  const handleDirectWhatsAppOrder = () => {
    const text =
`🛍️ *DIRECT PRODUCT ORDER - ${BUSINESS_INFO.name}*
--------------------------------
• Product: ${selectedProduct.name}
• Size: ${displaySizeLabel}
• Quantity: ${quantity}
• Unit Price: ₦${displayPrice.toLocaleString()}
• Total: ₦${(displayPrice * quantity).toLocaleString()}

Please confirm availability and dispatch details! Thank you.`;

    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setSelectedProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      
      {/* Modal Container */}
      <div 
        className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden border border-slate-200 animate-scale-up my-8"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-100/90 hover:bg-slate-200 text-slate-700 transition-colors shadow-md"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          
          {/* Left Column: Image Showcase */}
          <div className="md:col-span-6 relative bg-slate-950 flex flex-col items-center justify-center p-6 min-h-[320px] gap-4">
            <img
              src={displayImage}
              alt={selectedProduct.name}
              className="w-full h-auto max-h-[400px] object-contain rounded-2xl shadow-xl transition-all duration-300"
              key={displayImage} /* forces re-render fade on image change */
            />
            {selectedProduct.badge && (
              <span className={`absolute top-6 left-6 px-3 py-1 rounded-full text-white text-xs font-black uppercase shadow-lg ${selectedProduct.badgeColor || 'bg-pink-600'}`}>
                {selectedProduct.badge}
              </span>
            )}

            {/* Thumbnail strip for multi-size products */}
            {hasSizes && (
              <div className="flex gap-2 mt-2">
                {selectedProduct.sizes!.map((s, idx) => (
                  <button
                    key={s.label}
                    onClick={() => setSelectedSizeIndex(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all duration-150 shrink-0
                      ${selectedSizeIndex === idx
                        ? 'border-pink-500 shadow-lg shadow-pink-500/30 scale-110'
                        : 'border-slate-600 opacity-60 hover:opacity-90 hover:border-pink-400'
                      }`}
                    title={`${s.label} – ${s.volume}`}
                  >
                    <img src={s.image} alt={s.label} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Details & Purchase Actions */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              
              {/* Category & Rating */}
              <div className="flex items-center justify-between text-xs">
                <span className="font-extrabold uppercase tracking-wider text-pink-600 bg-pink-50 px-2.5 py-1 rounded-md border border-pink-200">
                  {selectedProduct.category}
                </span>
                <div className="flex items-center gap-1 text-amber-500 font-extrabold text-sm">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>{selectedProduct.rating}</span>
                  <span className="text-slate-400 font-normal text-xs">({selectedProduct.reviewsCount} reviews)</span>
                </div>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h2 className="text-2xl font-black text-slate-900 leading-tight">
                  {selectedProduct.name}
                </h2>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  {selectedProduct.subtitle} • Bottle Size: <strong className="text-slate-700">{displayVolume}</strong>
                </p>
              </div>

              {/* ── Size Selector (multi-size products only) ── */}
              {hasSizes && (
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-pink-500" />
                    Select Size
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {selectedProduct.sizes!.map((s, idx) => (
                      <button
                        key={s.label}
                        onClick={() => setSelectedSizeIndex(idx)}
                        className={`flex flex-col items-center px-4 py-2.5 rounded-2xl border-2 text-center transition-all duration-150 active:scale-95 min-w-[72px]
                          ${selectedSizeIndex === idx
                            ? 'border-pink-600 bg-pink-50 shadow-md shadow-pink-100'
                            : 'border-slate-200 bg-white hover:border-pink-300 hover:bg-pink-50/50'
                          }`}
                      >
                        <span className={`text-sm font-black ${selectedSizeIndex === idx ? 'text-pink-600' : 'text-slate-700'}`}>
                          {s.label}
                        </span>
                        <span className={`text-[10px] font-medium mt-0.5 ${selectedSizeIndex === idx ? 'text-pink-400' : 'text-slate-400'}`}>
                          {s.volume}
                        </span>
                        <span className={`text-[11px] font-extrabold mt-1 ${selectedSizeIndex === idx ? 'text-pink-700' : 'text-slate-600'}`}>
                          ₦{s.price.toLocaleString()}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Price Row */}
              <div className="flex items-baseline gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="text-3xl font-black text-slate-900">
                  ₦{(displayPrice * quantity).toLocaleString()}
                </span>
                {displayOriginalPrice && (
                  <span className="text-sm text-slate-400 line-through">
                    ₦{(displayOriginalPrice * quantity).toLocaleString()}
                  </span>
                )}
                <span className="ml-auto text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                  In Stock
                </span>
              </div>

              {/* Product Description */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {selectedProduct.description}
              </p>

              {/* Key Features Checklist */}
              <div className="space-y-2 pt-1">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-pink-500" />
                  <span>Key Benefits & Active Action</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedProduct.features.map((feat: string, idx: number) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-50 p-2 rounded-xl border border-slate-100">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CRITICAL SAFETY WARNING BANNER */}
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-semibold flex items-start gap-2.5">
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-extrabold uppercase text-amber-700 text-[11px] block">Safety Usage Notice:</span>
                  <span>{selectedProduct.caution}</span>
                </div>
              </div>

            </div>

            {/* Bottom Actions: Quantity Selector + Order Buttons */}
            <div className="space-y-4 pt-4 border-t border-slate-200">
              
              {/* Quantity Selector */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-slate-600">Select Quantity:</span>
                <div className="flex items-center gap-3 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-xl bg-white text-slate-800 hover:bg-slate-200 flex items-center justify-center font-bold shadow-sm transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-black text-slate-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-xl bg-white text-slate-800 hover:bg-slate-200 flex items-center justify-center font-bold shadow-sm transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Dual Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                
                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  className="py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add To Cart</span>
                </button>

                {/* Direct WhatsApp Order */}
                <button
                  onClick={handleDirectWhatsAppOrder}
                  className="py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl whatsapp-glow transition-all active:scale-95"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Order on WhatsApp Now</span>
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
