import React, { useState } from 'react';
import { ShoppingBag, Star, Eye, Zap, AlertTriangle, ShieldCheck } from 'lucide-react';
import type { Product } from '../data/products';
import { BUSINESS_INFO } from '../data/products';
import { useCartStore } from '../store/useCartStore';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, setSelectedProduct } = useCartStore();

  // If the product has size variants, default to the first one
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);

  const activeSize = product.sizes?.[selectedSizeIndex];
  const displayImage  = activeSize ? activeSize.image  : product.image;
  const displayPrice  = activeSize ? activeSize.price  : product.price;
  const displayOriginalPrice = activeSize ? activeSize.originalPrice : product.originalPrice;
  const displayVolume = activeSize ? activeSize.volume : product.size;

  // Build an effective product object reflecting the chosen size
  const effectiveProduct: Product = activeSize
    ? {
        ...product,
        id: `${product.id.replace(/-(small|medium|large)$/, '')}-${activeSize.label.toLowerCase()}`,
        price: activeSize.price,
        originalPrice: activeSize.originalPrice,
        image: activeSize.image,
        size: `${activeSize.label} – ${activeSize.volume}`,
      }
    : product;

  const handleQuickWhatsAppBuy = (e: React.MouseEvent) => {
    e.stopPropagation();

    const text =
`🛍️ *QUICK ORDER - ${BUSINESS_INFO.name}*
--------------------------------
• Product: ${effectiveProduct.name} (${effectiveProduct.size})
• Price: ₦${displayPrice.toLocaleString()}
• Quantity: 1

Please send delivery information & payment details! Thank you.`;

    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleSizeClick = (e: React.MouseEvent, idx: number) => {
    e.stopPropagation();
    setSelectedSizeIndex(idx);
  };

  return (
    <div
      onClick={() => setSelectedProduct(effectiveProduct)}
      className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Top Image Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
          <img
            src={displayImage}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

          {/* Top Left Badge */}
          {product.badge && (
            <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-white text-[11px] font-black uppercase tracking-wider shadow-md ${product.badgeColor || 'bg-emerald-600'}`}>
              {product.badge}
            </span>
          )}

          {/* Top Right Size Tag */}
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-bold border border-white/20">
            {displayVolume}
          </span>

          {/* Quick Preview Hover Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedProduct(effectiveProduct);
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center gap-1.5 hover:bg-white"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>

          {/* Safety Caution Strip at Bottom of Image */}
          {product.caution && (
            <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1 rounded-lg bg-amber-950/90 backdrop-blur-sm border border-amber-500/40 text-amber-200 text-[10px] font-semibold flex items-center gap-1.5 truncate">
              <AlertTriangle className="w-3 h-3 text-amber-400 shrink-0" />
              <span className="truncate">{product.caution}</span>
            </div>
          )}
        </div>

        {/* Card Body Content */}
        <div className="p-5 space-y-3">
          
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold text-emerald-600 uppercase tracking-wider text-[11px]">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-amber-500 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{product.rating}</span>
              <span className="text-slate-400 font-normal">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Title & Subtitle */}
          <div>
            <h3 className="font-extrabold text-slate-900 text-base leading-snug group-hover:text-emerald-600 transition-colors line-clamp-1">
              {product.name}
            </h3>
            <p className="text-xs text-slate-500 mt-1 line-clamp-1">
              {product.subtitle}
            </p>
          </div>

          {/* ── Size Selector (only for multi-size products) ── */}
          {product.sizes && product.sizes.length > 0 && (
            <div
              className="flex items-center gap-1.5 pt-1"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider shrink-0">Size:</span>
              <div className="flex gap-1.5 flex-wrap">
                {product.sizes.map((s, idx) => (
                  <button
                    key={s.label}
                    onClick={(e) => handleSizeClick(e, idx)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all duration-150 active:scale-95
                      ${selectedSizeIndex === idx
                        ? 'bg-pink-600 border-pink-600 text-white shadow-sm'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-pink-400 hover:text-pink-600'
                      }`}
                  >
                    {s.label}
                    <span className={`ml-1 text-[10px] font-normal ${selectedSizeIndex === idx ? 'text-pink-100' : 'text-slate-400'}`}>
                      {s.volume}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Features Highlights */}
          <div className="space-y-1 pt-1">
            {product.features.slice(0, 2).map((feat, idx) => (
              <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-600">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="truncate">{feat}</span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Card Footer: Pricing & Actions */}
      <div className="p-5 pt-0 border-t border-slate-100 space-y-3 mt-2">
        <div className="flex items-baseline justify-between pt-3">
          <div>
            <span className="text-xl font-black text-slate-900">
              ₦{displayPrice.toLocaleString()}
            </span>
            {displayOriginalPrice && (
              <span className="ml-2 text-xs text-slate-400 line-through">
                ₦{displayOriginalPrice.toLocaleString()}
              </span>
            )}
          </div>
          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            In Stock
          </span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2">
          
          {/* Add to Cart Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(effectiveProduct, 1);
            }}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all active:scale-95"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add Cart</span>
          </button>

          {/* Quick Buy WhatsApp Button */}
          <button
            onClick={handleQuickWhatsAppBuy}
            className="flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black shadow-md whatsapp-glow transition-all active:scale-95"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Quick Buy</span>
          </button>

        </div>
      </div>
    </div>
  );
};
