import React, { useState } from 'react';
import {
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Instagram,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

interface ContactPageProps {
  onBackHome: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onBackHome }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Product Order & Pricing Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const formattedMessage = [
    `Hello Mandodari Ceylon! (${topic})`,
    `Name: ${name || 'Not provided'}`,
    email ? `Email: ${email}` : '',
    `Message: ${message || 'I would like to connect with your team.'}`,
  ]
    .filter(Boolean)
    .join('\n');

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    window.open(
      `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(formattedMessage)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const mailtoUrl = `mailto:${STORE_INFO.email}?subject=${encodeURIComponent(
    `${topic} — ${name || 'Mandodari Ceylon Visitor'}`
  )}&body=${encodeURIComponent(formattedMessage)}`;

  return (
    <div className="pt-[108px] bg-[#F6F1E7] min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#0D261E] text-white border-b border-[#C4A46A]/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#E6CB96] hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
          <p className="text-xs uppercase tracking-[0.28em] text-[#E6CB96] font-semibold">
            Atelier &amp; Client Concierge
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium mt-3">
            Contact Mandodari Ceylon
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#EFE9DD] max-w-2xl leading-relaxed">
            Reach our Peliyagoda atelier directly for retail orders, bespoke gifting, boutique
            wholesale, or international export inquiries.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-3xl bg-[#FAF7F2] border border-[#DDD3C1] space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[#8C6C3A] font-semibold">
                  Mandodari Ceylon (Pvt) Ltd
                </p>
                <h2 className="font-serif text-3xl text-[#112A22] mt-1">Peliyagoda Atelier</h2>
              </div>

              <div className="space-y-4 text-sm text-[#2A3530]">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#173D30] text-[#E6CB96] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#8C6C3A] font-semibold">
                      Address
                    </p>
                    <p className="mt-0.5 leading-relaxed">{STORE_INFO.address}</p>
                  </div>
                </div>

                <a
                  href={`tel:${STORE_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                  className="flex items-start gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#173D30] text-[#E6CB96] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#8C6C3A] font-semibold">
                      Phone &amp; WhatsApp
                    </p>
                    <p className="mt-0.5 font-medium group-hover:text-[#173D30]">
                      {STORE_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a href={`mailto:${STORE_INFO.email}`} className="flex items-start gap-3.5 group">
                  <div className="w-10 h-10 rounded-full bg-[#173D30] text-[#E6CB96] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#8C6C3A] font-semibold">
                      Email
                    </p>
                    <p className="mt-0.5 font-medium group-hover:text-[#173D30]">
                      {STORE_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#173D30] text-[#E6CB96] flex items-center justify-center shrink-0">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#8C6C3A] font-semibold">
                      Instagram
                    </p>
                    <p className="mt-0.5 font-medium group-hover:text-[#173D30]">
                      {STORE_INFO.instagramHandle}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-[#0D261E] text-white border border-[#C4A46A]/35">
              <p className="text-xs uppercase tracking-[0.24em] text-[#E6CB96] font-semibold">
                Fastest Response
              </p>
              <p className="font-serif text-2xl mt-1">Message Us on WhatsApp</p>
              <p className="text-xs text-[#E5DFD3] mt-2 leading-relaxed">
                For instant product prices, delivery quotes across Sri Lanka, or international
                orders, chat directly with our team.
              </p>
              <a
                href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#D7BC8A] hover:bg-[#E6CB96] text-[#0D261E] text-xs uppercase tracking-[0.18em] font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Right: Interactive Inquiry Form */}
          <form
            onSubmit={handleWhatsAppSubmit}
            className="lg:col-span-7 p-7 sm:p-10 rounded-3xl bg-[#FAF7F2] border border-[#DDD3C1] shadow-editorial space-y-6"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#8C6C3A] font-semibold">
                Send an Inquiry
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#112A22] mt-1">
                Orders, Gifting &amp; Wholesale
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs uppercase tracking-[0.18em] text-[#8C6C3A] font-semibold mb-2"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#C9BFA9] focus:border-[#173D30] focus:outline-none text-sm text-[#112A22]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs uppercase tracking-[0.18em] text-[#8C6C3A] font-semibold mb-2"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#C9BFA9] focus:border-[#173D30] focus:outline-none text-sm text-[#112A22]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="block text-xs uppercase tracking-[0.18em] text-[#8C6C3A] font-semibold mb-2"
              >
                Inquiry Type
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#C9BFA9] focus:border-[#173D30] focus:outline-none text-sm text-[#112A22]"
              >
                <option>Product Order &amp; Pricing Inquiry</option>
                <option>Custom Gift Box Request</option>
                <option>Wholesale / Boutique / Hotel Partnership</option>
                <option>International Export Inquiry</option>
                <option>General Question</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-msg"
                className="block text-xs uppercase tracking-[0.18em] text-[#8C6C3A] font-semibold mb-2"
              >
                Your Message *
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us which Mandodari Ceylon products you are interested in, quantities, or delivery city..."
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#C9BFA9] focus:border-[#173D30] focus:outline-none text-sm text-[#112A22] resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#173D30] hover:bg-[#225241] text-white text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
              >
                <Send className="w-4 h-4 text-[#E6CB96]" />
                Send via WhatsApp
              </button>

              <a
                href={mailtoUrl}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-[#173D30] text-[#112A22] hover:bg-[#173D30] hover:text-white text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" />
                Send via Email
              </a>
            </div>

            {sent && (
              <div className="flex items-center gap-2 text-xs font-medium text-[#173D30]">
                <CheckCircle2 className="w-4 h-4" />
                Your message has been prepared in WhatsApp. You can also reach us at{' '}
                {STORE_INFO.email}.
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
};
