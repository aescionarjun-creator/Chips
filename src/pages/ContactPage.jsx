import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2, ChevronDown } from 'lucide-react';

export default function ContactPage() {
  const { addToast } = useStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Order Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      addToast('Please fill all required fields', 'error');
      return;
    }
    setSubmitted(true);
    addToast('Thank you! Your message has been received by our Crunch Care team.', 'success');
  };

  const faqs = [
    {
      q: 'What makes CrispCraft kettle chips different from regular potato chips?',
      a: 'We batch-fry our extra-thick potato and plantain slices in small 40kg artisanal kettles using pure cold-pressed groundnut & coconut oils. Continuous-fry mass chips are thin and soaked in palm oil; our kettle process yields a deep, hearty 120-decibel acoustic crunch with zero trans fats.'
    },
    {
      q: 'How long do the chips stay fresh once delivered?',
      a: 'Unopened pouches stay farm-crisp for 9 months thanks to our nitrogen-flushed, multi-barrier foil pouches. Once opened, reseal tightly using the zip-lock to maintain peak crunch.'
    },
    {
      q: 'Do you offer free delivery?',
      a: 'Yes! All orders above ₹399 qualify for complimentary express delivery across 20,000+ pincodes in India.'
    },
    {
      q: 'Can I place bulk orders for weddings, cafes, or corporate gifting?',
      a: 'Absolutely. Select "Corporate & Bulk Gifting" in the subject dropdown above or reach out via WhatsApp at +91 98765 43210 for custom tins and bespoke flavor curation.'
    }
  ];

  return (
    <div className="contact-page-wrapper" style={{ background: 'var(--bg-secondary)', minHeight: '80vh', padding: '40px 0 64px' }}>
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="section-tag">Get in Touch</span>
          <h1 className="section-title">We’d Love to Hear From You</h1>
          <p className="section-subtitle">
            Questions about orders, flavor suggestions, or bulk gifting? Our Crunch Care team is here to assist.
          </p>
        </div>

        {/* Contact Grid: Info Cards + Form */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', marginBottom: '56px' }}>
          {/* Info Side */}
          <div>
            <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '32px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-xs)', height: '100%', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>CrispCraft Headquarters</h2>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'var(--accent-gold-light)', color: 'var(--accent-gold-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.98rem', fontWeight: 700 }}>Artisanal Kitchen & Experience Store</h4>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginTop: '2px' }}>
                    CrispCraft Hub, Plot 42, Food Park Phase 2, Indiranagar, Bengaluru, Karnataka - 560038
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'var(--accent-gold-light)', color: 'var(--accent-gold-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Phone size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.98rem', fontWeight: 700 }}>Phone & WhatsApp Support</h4>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    +91 98765 43210 (Mon-Sat, 9 AM – 7 PM IST)
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'var(--accent-gold-light)', color: 'var(--accent-gold-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Mail size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.98rem', fontWeight: 700 }}>Email Inquiries</h4>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    support@crispcraft.com / care@crispcraft.com
                  </p>
                </div>
              </div>

              {/* Direct WhatsApp CTA */}
              <div style={{ marginTop: 'auto', background: '#f0fdf4', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid #bbf7d0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '1.4rem' }}>💬</span>
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#166534' }}>Chat on WhatsApp</div>
                    <div style={{ fontSize: '0.78rem', color: '#15803d' }}>Instant reply for active order queries</div>
                  </div>
                </div>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm"
                  style={{ background: '#16a34a', color: '#fff' }}
                >
                  Chat Now
                </a>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div>
            <div style={{ background: '#ffffff', borderRadius: 'var(--radius-xl)', padding: '32px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-xs)' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '6px' }}>Send Us a Note</h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                We typically respond within 2-4 business hours.
              </p>

              {submitted ? (
                <div style={{ textAlign: 'center', padding: '36px 12px' }}>
                  <CheckCircle2 size={48} style={{ color: 'var(--accent-green)', margin: '0 auto 12px' }} />
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '6px' }}>Message Dispatched!</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                    Our customer care team is reviewing your note and will get back to you shortly.
                  </p>
                  <button onClick={() => setSubmitted(false)} className="btn btn-secondary btn-sm">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input
                        type="text"
                        required
                        className="form-input"
                        placeholder="Aditya Verma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Email Address *</label>
                      <input
                        type="email"
                        required
                        className="form-input"
                        placeholder="aditya@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div className="form-group">
                      <label className="form-label">Phone (Optional)</label>
                      <input
                        type="tel"
                        className="form-input"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Subject</label>
                      <select
                        className="form-select"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                      >
                        <option value="Order Inquiry">Order Status & Inquiry</option>
                        <option value="Corporate Gifting">Corporate & Bulk Gifting</option>
                        <option value="Flavor Suggestion">Flavor Suggestion</option>
                        <option value="Distributor Partnership">Distributor Partnership</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Your Message *</label>
                    <textarea
                      rows={4}
                      required
                      className="form-textarea"
                      placeholder="How can we help make your crunch experience extraordinary?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                    <span>Send Message</span>
                    <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="section-header">
            <span className="section-tag">Common Inquiries</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                style={{
                  background: '#ffffff',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)',
                  overflow: 'hidden'
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{
                    width: '100%',
                    padding: '18px 20px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    textAlign: 'left',
                    fontWeight: 700,
                    fontSize: '0.98rem'
                  }}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    style={{
                      transform: openFaq === i ? 'rotate(180deg)' : 'none',
                      transition: 'transform 200ms ease',
                      flexShrink: 0
                    }}
                  />
                </button>
                {openFaq === i && (
                  <div style={{ padding: '0 20px 20px', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
