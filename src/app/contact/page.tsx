'use client';

import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import toast from 'react-hot-toast';
import { Phone, Mail, MapPin, Clock, Share2, MessageCircle, AtSign, Send, CheckCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/constants/config';

const CONTACT_INFO = [
  { icon: Phone, label: 'Phone', value: SITE_CONFIG.phone, href: `tel:${SITE_CONFIG.phone}` },
  { icon: Mail, label: 'Email', value: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}` },
  { icon: MapPin, label: 'Address', value: SITE_CONFIG.address, href: '#' },
  { icon: Clock, label: 'Business Hours', value: 'Mon-Sat: 9AM–9PM, Sun: 10AM–6PM', href: '#' },
];

interface ContactInputFieldProps {
  name: keyof ContactFormState;
  label: string;
  placeholder: string;
  type?: string;
  value: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function ContactInputField({
  name,
  label,
  placeholder,
  type = 'text',
  value,
  error,
  onChange,
}: ContactInputFieldProps) {
  return (
    <div>
      <label className="label" htmlFor={name}>
        {label} <span style={{ color: '#ef4444' }}>*</span>
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`input ${error ? 'input-error' : ''}`}
      />
      {error && (
        <p style={{ fontSize: '12px', color: '#ef4444', marginTop: '4px', fontWeight: '500' }}>
          {error}
        </p>
      )}
    </div>
  );
}

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormState>({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Partial<ContactFormState>>({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const validate = () => {
    const errs: Partial<ContactFormState> = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email is required';
    if (!form.subject) errs.subject = 'Please select a subject';
    if (!form.message.trim()) errs.message = 'Message is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) { toast.error('Please fix the errors below'); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
    toast.success('Message sent! We\'ll get back to you shortly.', { duration: 5000 });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name as keyof ContactFormState]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <div style={{ background: 'linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 100%)', padding: '72px 0', textAlign: 'center' }}>
          <div className="container">
            <h1 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: '900', color: 'white', fontFamily: 'var(--font-display)', marginBottom: '12px', letterSpacing: '-0.03em' }}>
              Get In Touch
            </h1>
            <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.85)', maxWidth: '460px', margin: '0 auto' }}>
              We'd love to hear from you. Our team is always here to help.
            </p>
          </div>
        </div>

        <section className="section-sm">
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '40px', alignItems: 'start' }}>

              {/* Contact Info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h2 style={{ fontSize: '22px', fontWeight: '800', fontFamily: 'var(--font-display)', marginBottom: '4px', color: 'var(--color-text-primary)' }}>Contact Information</h2>
                <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', marginBottom: '8px', lineHeight: 1.7 }}>
                  Reach out to us through any of the following channels and we'll respond within 24 hours.
                </p>

                {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                  <a key={label} href={href} style={{ display: 'flex', gap: '14px', padding: '16px', borderRadius: 'var(--radius-lg)', background: 'var(--color-surface)', border: '1px solid var(--color-border)', textDecoration: 'none', transition: 'all var(--transition-fast)' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--color-primary)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'var(--shadow-md)'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--color-border)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none'; }}
                  >
                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(249,115,22,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={18} style={{ color: 'var(--color-primary)' }} />
                    </div>
                    <div>
                      <p style={{ fontSize: '12px', fontWeight: '700', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>{label}</p>
                      <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--color-text-primary)' }}>{value}</p>
                    </div>
                  </a>
                ))}

                {/* Social Media */}
                <div style={{ padding: '16px', borderRadius: 'var(--radius-lg)', background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
                  <p style={{ fontSize: '13px', fontWeight: '700', color: 'var(--color-text-secondary)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Follow Us</p>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {[Share2, MessageCircle, AtSign].map((Icon, i) => (
                      <a key={i} href="#" style={{
                        width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--color-bg-secondary)',
                        border: '1.5px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'var(--color-text-secondary)', textDecoration: 'none', transition: 'all var(--transition-fast)',
                      }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'var(--color-primary)'; (e.currentTarget as HTMLAnchorElement).style.color = 'white'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--color-primary)'; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'var(--color-bg-secondary)'; (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-secondary)'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--color-border)'; }}
                      >
                        <Icon size={17} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: '32px' }}>
                {sent ? (
                  <div style={{ textAlign: 'center', padding: '48px 0' }}>
                    <CheckCircle size={56} style={{ color: '#22c55e', marginBottom: '16px' }} />
                    <h3 style={{ fontSize: '22px', fontWeight: '800', fontFamily: 'var(--font-display)', marginBottom: '12px' }}>Message Sent!</h3>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '15px', marginBottom: '24px' }}>
                      Thanks for reaching out, {form.name}! We'll get back to you within 24 hours.
                    </p>
                    <button onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }} className="btn btn-outline">
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <h2 style={{ fontSize: '20px', fontWeight: '800', fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)' }}>Send Us a Message</h2>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <ContactInputField name="name" label="Full Name" placeholder="John Doe" value={form.name} error={errors.name} onChange={handleChange as any} />
                      <ContactInputField name="email" label="Email Address" placeholder="john@example.com" type="email" value={form.email} error={errors.email} onChange={handleChange as any} />
                      <ContactInputField name="phone" label="Phone (Optional)" placeholder="+880 17..." value={form.phone} error={errors.phone} onChange={handleChange as any} />
                      <div>
                        <label className="label" htmlFor="subject">Subject <span style={{ color: '#ef4444' }}>*</span></label>
                        <select id="subject" name="subject" value={form.subject} onChange={handleChange} className={`input ${errors.subject ? 'input-error' : ''}`}>
                          <option value="">Select a subject</option>
                          <option>Order Inquiry</option>
                          <option>Product Question</option>
                          <option>Return / Refund</option>
                          <option>Shipping Issue</option>
                          <option>Partnership</option>
                          <option>Other</option>
                        </select>
                        {errors.subject && <p style={{ fontSize: '12px', color: '#ef4444', marginTop: '4px', fontWeight: '500' }}>{errors.subject}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="label" htmlFor="message">Message <span style={{ color: '#ef4444' }}>*</span></label>
                      <textarea id="message" name="message" value={form.message} onChange={handleChange} placeholder="Tell us how we can help you..." rows={5} className={`input ${errors.message ? 'input-error' : ''}`} style={{ resize: 'vertical', lineHeight: 1.6 }} />
                      {errors.message && <p style={{ fontSize: '12px', color: '#ef4444', marginTop: '4px', fontWeight: '500' }}>{errors.message}</p>}
                    </div>

                    <button type="submit" disabled={loading} className="btn btn-primary btn-lg btn-full" style={{ fontSize: '15px', fontWeight: '700' }}>
                      {loading ? (
                        <><div className="animate-spin" style={{ width: '18px', height: '18px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }} /> Sending...</>
                      ) : (
                        <><Send size={18} /> Send Message</>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <style>{`
        @media (max-width: 900px) {
          div[style*="grid-template-columns: 1fr 1.6fr"] { grid-template-columns: 1fr !important; }
          div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
