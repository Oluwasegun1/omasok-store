import { ShieldCheck, Award, Sparkles, CheckCircle } from 'lucide-react';


export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-pink-600 bg-pink-50 px-4 py-1.5 rounded-full border border-pink-200">
            About OMASOK Hygiene
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Nigeria's Trusted Hygiene & Tile Cleaning Specialist
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            At OMASOK, we believe every home, commercial property, and institution deserves sparkling, germ-free surfaces without spending a fortune.
          </p>
        </div>

        {/* 2 Column Brand Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left Column: Visual Brand Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-pink-600 via-purple-700 to-slate-900 p-8 sm:p-12 text-white space-y-6">
              
              <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center font-black text-2xl tracking-tighter border border-white/20">
                OM
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Formulated for Superior Germ Disinfection & Radiant Shine
              </h3>

              <p className="text-sm text-slate-200 leading-relaxed">
                Our flagship <strong>OMASOK Tiles Wash (Pink & Blue)</strong> and <strong>OMASOK Toilet Wash (Orange)</strong> feature proprietary Triple Action active agents engineered to break down tough mineral scaling, dirt grease, and 99.9% of harmful household pathogens.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20 text-xs font-bold">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>100% Active Formula</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-pink-400" />
                  <span>Long Lasting Aroma</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-amber-400" />
                  <span>Triple Action Power</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-sky-400" />
                  <span>Direct Factory Prices</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Values & Highlights */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="space-y-4">
              <h3 className="text-2xl font-extrabold text-slate-900">
                Why Families & Janitorial Experts Prefer OMASOK
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We manufacture and supply heavy-duty yet surface-safe cleaning solutions tailored to African tiled floors, terrazzo, ceramic surfaces, and modern washrooms.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="space-y-4">
              
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="p-3 rounded-xl bg-pink-100 text-pink-700 shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm">Shine & Brightness Restoration</h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Restores dull tiles, Removes soap scum, and brings back original mirror-like luster.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="p-3 rounded-xl bg-amber-100 text-amber-700 shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm">Triple Action Germ Extermination</h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Disinfects toilet bowls, tiles, and grout lines to eliminate germs and foul odors.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="p-3 rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm">Instant WhatsApp Ordering</h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Direct access to sales reps via WhatsApp. Fast home delivery and bulk wholesale packs.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
