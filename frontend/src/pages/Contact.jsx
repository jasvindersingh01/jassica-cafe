import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { contactService } from '../services/api';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      setErrorMsg('');
      setSuccessMsg('');
      const res = await contactService.sendMessage(formData);
      if (res.data && res.data.success) {
        setSuccessMsg(res.data.message || 'Thank you for your message! Our team will reach back shortly.');
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Could not send message. Please call us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-dark-espresso">
            Location &amp; Inquiries
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Stop by for your daily morning brew, inquire about private dining events, or send our kitchen and management team a message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details & Hours (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-warm-border p-8 space-y-6 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-dark-espresso border-b border-warm-border pb-4">
                Cafe Information
              </h2>

              <div className="space-y-4 text-sm text-stone-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-dark-espresso shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-dark-espresso">Our Address</div>
                    <div>1428 Ocean Avenue, Santa Monica, CA 90401</div>
                    <div className="text-xs text-stone-500 mt-0.5">Near Santa Monica Pier &amp; Palisades Park</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-dark-espresso shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-dark-espresso">Phone Number</div>
                    <a href="tel:3105550192" className="text-dark-espresso hover:underline font-mono">
                      (310) 555-0192
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-dark-espresso shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-dark-espresso">General Inquiries</div>
                    <a href="mailto:hello@jassicacafe.com" className="text-dark-espresso hover:underline font-mono">
                      hello@jassicacafe.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-white border border-warm-border p-8 space-y-4 shadow-sm">
              <div className="flex items-center gap-2 border-b border-warm-border pb-3">
                <Clock className="w-5 h-5 text-dark-espresso" />
                <h3 className="font-serif text-xl font-bold text-dark-espresso">
                  Operating Hours
                </h3>
              </div>
              <div className="text-xs sm:text-sm font-mono space-y-2.5 text-stone-700">
                <div className="flex justify-between border-b border-warm-border pb-1.5">
                  <div className="text-stone-500">Mon &ndash; Thu:</div>
                  <div className="font-bold text-dark-espresso">7:00 AM &ndash; 9:30 PM</div>
                </div>
                <div className="flex justify-between border-b border-warm-border pb-1.5">
                  <div className="text-stone-500">Fri &ndash; Sat:</div>
                  <div className="font-bold text-dark-espresso">7:00 AM &ndash; 11:00 PM</div>
                </div>
                <div className="flex justify-between">
                  <div className="text-stone-500">Sun:</div>
                  <div className="font-bold text-dark-espresso">7:30 AM &ndash; 9:00 PM</div>
                </div>
              </div>
              <p className="text-[11px] text-stone-500 pt-2 italic">
                Walk-ins are welcomed throughout the day. Table reservations recommended for parties of 4+.
              </p>
            </div>
          </div>

          {/* Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-warm-border p-8 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-dark-espresso mb-2">
              Send a Message
            </h2>
            <p className="text-xs text-stone-500 mb-6">
              Have a question about our menu, catering, private celebrations, or feedback? Fill in the form below.
            </p>

            {successMsg && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-800 text-xs flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
                <div>{successMsg}</div>
              </div>
            )}

            {errorMsg && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                <div>{errorMsg}</div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Liam Walker"
                    className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2.5 text-sm text-dark-espresso focus:outline-none focus:border-dark-espresso"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="liam@example.com"
                    className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2.5 text-sm text-dark-espresso focus:outline-none focus:border-dark-espresso"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-1">
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(310) 555-0192"
                    className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2.5 text-sm text-dark-espresso focus:outline-none focus:border-dark-espresso"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-1">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Event catering, table booking question..."
                    className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2.5 text-sm text-dark-espresso focus:outline-none focus:border-dark-espresso"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark-espresso mb-1">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can our team help you?"
                  className="w-full bg-[#FAF7F2] border border-warm-border px-3.5 py-2.5 text-sm text-dark-espresso focus:outline-none focus:border-dark-espresso"
                />
              </div>

              <div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-primary text-on-primary font-bold text-xs uppercase tracking-widest px-8 py-3.5 hover:bg-[#EAA95E] transition-colors border border-primary-container shadow-sm flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <div>{submitting ? 'Sending...' : 'Send Message'}</div>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Embedded Map Section */}
        <div className="mt-16 bg-white border border-warm-border p-6 shadow-sm">
          <div className="mb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
            <div>
              <h3 className="font-serif text-xl font-bold text-dark-espresso">
                Find Us in Santa Monica
              </h3>
              <p className="text-xs text-stone-500">
                1428 Ocean Ave, Santa Monica, CA 90401 &bull; Underground and metered street parking available.
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=1428+Ocean+Ave,+Santa+Monica,+CA+90401"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-bold uppercase tracking-wider text-dark-espresso underline hover:text-stone-600"
            >
              Open in Google Maps &rarr;
            </a>
          </div>

          <div className="w-full h-80 bg-stone-100 overflow-hidden border border-warm-border relative">
            <iframe
              title="Jassica Cafe Map"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              src="https://maps.google.com/maps?q=1428+Ocean+Avenue,+Santa+Monica,+CA+90401&t=&z=15&ie=UTF8&iwloc=&output=embed"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
