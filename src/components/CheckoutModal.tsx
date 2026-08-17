import { useState } from 'react';
import { X, Send, MapPin, Phone, User, FileText, CheckCircle2, ShieldCheck, ArrowLeft, Truck, Store } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import type { CartItem } from '../store/useCartStore';
import { BUSINESS_INFO } from '../data/products';

export const CheckoutModal: React.FC = () => {
  const {
    cart,
    isCheckoutOpen,
    setIsCheckoutOpen,
    customerInfo,
    setCustomerInfo,
    getSubtotal,
    generateWhatsAppLink,
    clearCart,
    addToast
  } = useCartStore();

  const [errors, setErrors] = useState<{ name?: string; phone?: string; address?: string }>({});

  if (!isCheckoutOpen) return null;

  const subtotal = getSubtotal();

  const validateForm = () => {
    const newErrors: { name?: string; phone?: string; address?: string } = {};

    if (!customerInfo.name.trim()) {
      newErrors.name = 'Please enter your full name.';
    }

    if (!customerInfo.phone.trim() || customerInfo.phone.trim().length < 8) {
      newErrors.phone = 'Please enter a valid phone number.';
    }

    if (customerInfo.deliveryMethod === 'Delivery' && !customerInfo.address.trim()) {
      newErrors.address = 'Please provide a delivery address.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCompleteWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      addToast('Please complete all required fields.', 'warning');
      return;
    }

    // Generate formatted URL
    const whatsappUrl = generateWhatsAppLink();

    // Show success notification & reset modal
    addToast('Redirecting to WhatsApp to submit your order...', 'success');
    
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setIsCheckoutOpen(false);
      clearCart();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      
      <div 
        className="relative bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden border border-slate-200 animate-scale-up my-6"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCheckoutOpen(false)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Back"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h2 className="text-xl font-extrabold flex items-center gap-2">
                <span>WhatsApp Checkout</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-black">Fast</span>
              </h2>
              <p className="text-xs text-slate-300">Complete customer info to format your WhatsApp order message</p>
            </div>
          </div>

          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleCompleteWhatsAppCheckout} className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Customer Form Inputs */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="text-sm font-black uppercase tracking-wider text-slate-800 flex items-center gap-2">
              <User className="w-4 h-4 text-emerald-600" />
              <span>Customer & Delivery Details</span>
            </h3>

            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="e.g. Segun Omasok"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ name: e.target.value })}
                  className={`w-full pl-10 pr-4 py-3 bg-slate-50 border ${
                    errors.name ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-200 focus:ring-emerald-500'
                  } rounded-2xl text-sm focus:outline-none focus:ring-2`}
                />
              </div>
              {errors.name && <p className="text-[11px] text-rose-500 font-semibold">{errors.name}</p>}
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                WhatsApp Phone Number <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="tel"
                  placeholder="e.g. 08163357304 or +234..."
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({ phone: e.target.value })}
                  className={`w-full pl-10 pr-4 py-3 bg-slate-50 border ${
                    errors.phone ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-200 focus:ring-emerald-500'
                  } rounded-2xl text-sm focus:outline-none focus:ring-2`}
                />
              </div>
              {errors.phone && <p className="text-[11px] text-rose-500 font-semibold">{errors.phone}</p>}
            </div>

            {/* Delivery vs Pickup Selector */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">Delivery Method</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setCustomerInfo({ deliveryMethod: 'Delivery' })}
                  className={`flex items-center justify-center gap-2 p-3 rounded-2xl border text-xs font-bold transition-all ${
                    customerInfo.deliveryMethod === 'Delivery'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Truck className="w-4 h-4 text-emerald-600" />
                  <span>Home / Office Delivery</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCustomerInfo({ deliveryMethod: 'Pickup' })}
                  className={`flex items-center justify-center gap-2 p-3 rounded-2xl border text-xs font-bold transition-all ${
                    customerInfo.deliveryMethod === 'Pickup'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Store className="w-4 h-4 text-emerald-600" />
                  <span>Store Self-Pickup</span>
                </button>
              </div>
            </div>

            {/* Delivery Address (If delivery selected) */}
            {customerInfo.deliveryMethod === 'Delivery' && (
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  Delivery Address <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <textarea
                    rows={2}
                    placeholder="Street address, city, state..."
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo({ address: e.target.value })}
                    className={`w-full pl-10 pr-4 py-3 bg-slate-50 border ${
                      errors.address ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-200 focus:ring-emerald-500'
                    } rounded-2xl text-sm focus:outline-none focus:ring-2`}
                  />
                </div>
                {errors.address && <p className="text-[11px] text-rose-500 font-semibold">{errors.address}</p>}
              </div>
            )}

            {/* Delivery Notes */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">Additional Notes / Instructions</label>
              <div className="relative">
                <FileText className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <textarea
                  rows={2}
                  placeholder="Preferred delivery time, landmark, special instructions..."
                  value={customerInfo.notes}
                  onChange={(e) => setCustomerInfo({ notes: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

          </div>

          {/* Right Column: Order Summary & WhatsApp Action */}
          <div className="lg:col-span-5 bg-slate-50 p-6 rounded-3xl border border-slate-200 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-800 flex items-center justify-between">
                <span>Order Summary</span>
                <span className="text-xs text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded">
                  {cart.length} items
                </span>
              </h3>

              {/* Items List Scroll */}
              <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                {cart.map(({ product, quantity }: CartItem) => (
                  <div key={product.id} className="flex items-center justify-between text-xs py-2 border-b border-slate-200/80">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{quantity}x</span>
                      <span className="text-slate-700 font-medium line-clamp-1 max-w-[180px]">
                        {product.name} ({product.size})
                      </span>
                    </div>
                    <span className="font-extrabold text-slate-900">
                      ₦{(product.price * quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              {/* Pricing Breakdown */}
              <div className="space-y-2 pt-2 border-t border-slate-200 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span className="font-bold text-slate-900">₦{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Estimated Delivery Fee:</span>
                  <span className="font-semibold text-emerald-700">Calculated on WhatsApp</span>
                </div>
                <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-300">
                  <span>Total Amount:</span>
                  <span className="text-emerald-700">₦{subtotal.toLocaleString()}</span>
                </div>
              </div>

              {/* WhatsApp Message Preview Notice */}
              <div className="p-3 rounded-2xl bg-white border border-slate-200 text-[11px] text-slate-600 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Formatted Message Ready</span>
                </div>
                <p>Clicking below opens WhatsApp with your pre-formatted order string sent directly to <strong>{BUSINESS_INFO.formattedPhone}</strong>.</p>
              </div>
            </div>

            {/* Submit Action */}
            <div className="space-y-3">
              <button
                type="submit"
                className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm flex items-center justify-center gap-2 shadow-xl whatsapp-glow transition-all active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>Complete Order on WhatsApp</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Direct Manufacturer Direct Order Guarantee</span>
              </div>
            </div>

          </div>

        </form>

      </div>

    </div>
  );
};
