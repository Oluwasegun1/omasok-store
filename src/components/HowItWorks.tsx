import React from 'react';
import { Search, ShoppingBag, MessageSquareShare, ArrowRight } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: '01',
      icon: Search,
      title: 'Browse OMASOK Cleaners',
      description: 'Explore our specialized Tile Wash and Toilet Wash formulas. Filter by size, surface type, or bulk bundles.',
      accent: 'from-pink-500 to-rose-600',
      shadow: 'shadow-pink-500/20'
    },
    {
      step: '02',
      icon: ShoppingBag,
      title: 'Add to Cart or Quick Buy',
      description: 'Select your preferred bottle sizes and quantities. Review your real-time total in your instant shopping cart.',
      accent: 'from-purple-500 to-indigo-600',
      shadow: 'shadow-purple-500/20'
    },
    {
      step: '03',
      icon: MessageSquareShare,
      title: 'Order via WhatsApp',
      description: 'Click "Complete Order on WhatsApp" to send your pre-formatted order directly to our sales agent for fast dispatch!',
      accent: 'from-emerald-500 to-teal-600',
      shadow: 'shadow-emerald-500/20'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 bg-emerald-100/80 px-4 py-1.5 rounded-full border border-emerald-200">
            Simple 3-Step Ordering
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How To Order Your OMASOK Products
          </h2>
          <p className="text-base text-slate-600">
            No registration or complicated payment gateway needed. Order directly from the manufacturer via WhatsApp in under 60 seconds!
          </p>
        </div>

        {/* 3-Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {steps.map((stepItem, index) => {
            const Icon = stepItem.icon;
            return (
              <div
                key={stepItem.step}
                className="relative bg-white rounded-3xl p-8 border border-slate-200/90 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between group"
              >
                {/* Step Number Pill */}
                <div className="flex items-center justify-between mb-8">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stepItem.accent} text-white flex items-center justify-center shadow-lg ${stepItem.shadow} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="text-4xl font-black text-slate-200 group-hover:text-emerald-500 transition-colors">
                    {stepItem.step}
                  </span>
                </div>

                {/* Text Content */}
                <div className="space-y-3">
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                    {stepItem.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {stepItem.description}
                  </p>
                </div>

                {/* Step Connector Indicator for Desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-20">
                    <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 shadow-sm">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}

        </div>

        {/* WhatsApp Fast Track Banner */}
        <div className="mt-12 p-6 rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-extrabold">Need Custom Bulk Delivery or Office Supplies?</h4>
            <p className="text-sm text-emerald-100">Contact our WhatsApp B2B sales team directly for distributor prices.</p>
          </div>
          <a
            href="https://wa.me/2348163357304?text=Hello%20OMASOK%20Sales!%20I%20want%20to%20inquire%20about%20bulk%20distributor%20pricing."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-2xl bg-white text-emerald-800 hover:bg-emerald-50 font-black text-sm shadow-md shrink-0 transition-transform transform hover:scale-105"
          >
            Chat for Wholesale
          </a>
        </div>

      </div>
    </section>
  );
};
