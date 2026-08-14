import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';
import { useCartStore } from '../store/useCartStore';

export const ContactSection: React.FC = () => {
  const { addToast } = useCartStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) {
      addToast('Please fill in your name and message.', 'warning');
      return;
    }

    // Launch WhatsApp with contact form details
    const text = 
`💬 *CUSTOMER INQUIRY - ${BUSINESS_INFO.name}*
--------------------------------
• Name: ${formData.name}
• Email: ${formData.email || 'N/A'}
• Phone: ${formData.phone || 'N/A'}
• Subject: ${formData.subject}

• Message:
${formData.message}
--------------------------------`;

    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    addToast('Opening WhatsApp with your inquiry message...', 'success');
    setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 bg-emerald-100/80 px-4 py-1.5 rounded-full border border-emerald-200">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Contact OMASOK Customer Support
          </h2>
          <p className="text-base text-slate-600">
            Have questions about product usage, wholesale distribution, or delivery status? Reach out directly!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Business Details & Google Maps Embed */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-xl space-y-6">
              <h3 className="text-xl font-extrabold text-slate-900">
                Business Information
              </h3>

              <div className="space-y-4 text-sm">
                
                {/* Phone & WhatsApp */}
                <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200">
                  <div className="p-2.5 rounded-xl bg-emerald-600 text-white shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-extrabold text-emerald-900 uppercase">WhatsApp & Call Line</span>
                    <a
                      href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block font-black text-slate-900 text-base hover:text-emerald-600 transition-colors"
                    >
                      {BUSINESS_INFO.formattedPhone}
                    </a>
                    <span className="text-xs text-slate-500 font-medium">Click to chat instantly</span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="p-2.5 rounded-xl bg-slate-800 text-white shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase">Email Address</span>
                    <p className="font-bold text-slate-900">{BUSINESS_INFO.email}</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="p-2.5 rounded-xl bg-slate-800 text-white shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase">Factory & Store Address</span>
                    <p className="font-bold text-slate-900">{BUSINESS_INFO.address}</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="p-2.5 rounded-xl bg-slate-800 text-white shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase">Business Hours</span>
                    <p className="font-bold text-slate-900">{BUSINESS_INFO.workingHours}</p>
                  </div>
                </div>

              </div>

            </div>

            {/* Google Maps Location Container */}
            <div className="bg-white p-4 rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden space-y-3">
              <div className="flex items-center justify-between px-2">
                <span className="text-xs font-extrabold uppercase text-slate-700 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  <span>Store & Factory Location Map</span>
                </span>
                <span className="text-[11px] text-slate-400 font-medium">Ikeja Industrial Zone, Lagos</span>
              </div>
              <div className="w-full h-64 rounded-2xl overflow-hidden border border-slate-200">
                <iframe
                  title="OMASOK Business Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.393437648358!2d3.3361!3d6.6018!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b9228fa486829%3A0xb304918efbd9d0!2sIkeja%2C%20Lagos!5e0!3m2!1sen!2sng!4v1650000000000!5m2!1sen!2sng"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Direct Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-xl space-y-6">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900">
                Send Us a Message
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Fill out the form below to send your message directly to our WhatsApp support team.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Segun Adebayo"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="e.g. 08163357304"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Email Address</label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Wholesale & Bulk Ordering">Wholesale & Bulk Ordering</option>
                    <option value="Product Usage Assistance">Product Usage Assistance</option>
                    <option value="Delivery Status">Delivery Status</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700">Your Message *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="How can we assist you today?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-xl whatsapp-glow transition-all active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send Message via WhatsApp</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
