'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import toast from 'react-hot-toast';
import Image from 'next/image';
import Link from 'next/link';
import { Check, ChevronRight, CreditCard, Wallet, Banknote } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { ROUTES } from '@/constants/routes';
import type { ShippingAddress } from '@/types/order';
import type { PaymentMethod } from '@/types/order';

const PAYMENT_METHODS: { id: PaymentMethod; label: string; icon: string }[] = [
  { id: 'credit_card', label: 'Credit / Debit Card', icon: '💳' },
  { id: 'bkash', label: 'bKash', icon: '📱' },
  { id: 'nagad', label: 'Nagad', icon: '📱' },
  { id: 'cash_on_delivery', label: 'Cash on Delivery', icon: '💵' },
];

const INITIAL_FORM: ShippingAddress = {
  fullName: '', email: '', phone: '',
  address: '', city: '', area: '', postalCode: '',
  additionalInstructions: '',
};

interface InputFieldProps {
  name: keyof ShippingAddress;
  label: string;
  placeholder: string;
  type?: string;
  required?: boolean;
  value: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function InputField({
  name,
  label,
  placeholder,
  type = 'text',
  required = true,
  value,
  error,
  onChange,
}: InputFieldProps) {
  return (
    <div>
      <label className="label" htmlFor={name}>
        {label}
        {required && <span style={{ color: '#ef4444' }}> *</span>}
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

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const [form, setForm] = useState<ShippingAddress>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<ShippingAddress>>({});
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('credit_card');
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId] = useState(`LUX-${Math.random().toString(36).substring(2, 8).toUpperCase()}`);

  const validate = () => {
    const errs: Partial<ShippingAddress> = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email is required';
    if (!form.phone.trim() || !/^(\+880|0)1[3-9]\d{8}$/.test(form.phone.replace(/\s/g, ''))) errs.phone = 'Valid BD phone number required';
    if (!form.address.trim()) errs.address = 'Address is required';
    if (!form.city.trim()) errs.city = 'City is required';
    if (!form.area.trim()) errs.area = 'Area is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please fix the errors below');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setOrderPlaced(true);
    clearCart();
    toast.success('🎉 Order placed successfully!', { duration: 5000 });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ShippingAddress]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (orderPlaced) {
    return (
      <div className="section" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '560px' }}>
          <div style={{ width: '88px', height: '88px', borderRadius: '50%', background: 'rgba(34,197,94,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <Check size={44} style={{ color: '#22c55e' }} />
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: '900', fontFamily: 'var(--font-display)', marginBottom: '12px' }}>Order Confirmed! 🎉</h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '16px', lineHeight: 1.7, marginBottom: '24px' }}>
            Thank you, <strong>{form.fullName}</strong>! Your order <strong style={{ color: 'var(--color-primary)' }}>#{orderId}</strong> has been placed successfully.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', marginBottom: '32px' }}>
            A confirmation email will be sent to <strong>{form.email}</strong>.
          </p>
          <Link href={ROUTES.HOME} className="btn btn-primary btn-lg">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (cart.itemCount === 0) {
    return (
      <div className="section" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '16px', fontFamily: 'var(--font-display)' }}>Your cart is empty</h2>
          <Link href={ROUTES.PRODUCTS} className="btn btn-primary">Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="section-sm">
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '32px', fontSize: '13px', color: 'var(--color-text-muted)' }}>
          <Link href={ROUTES.CART} style={{ textDecoration: 'none', color: 'var(--color-primary)' }}>Cart</Link>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--color-text-primary)', fontWeight: '600' }}>Checkout</span>
        </div>

        <h1 style={{ fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: '900', fontFamily: 'var(--font-display)', marginBottom: '32px', color: 'var(--color-text-primary)' }}>
          Checkout
        </h1>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '28px', alignItems: 'start' }}>

            {/* Left — Form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

              {/* Customer Info */}
              <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: '800', fontFamily: 'var(--font-display)', marginBottom: '20px', color: 'var(--color-text-primary)' }}>
                  Customer Information
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <InputField name="fullName" label="Full Name" placeholder="John Doe" value={form.fullName} error={errors.fullName} onChange={handleChange} />
                  </div>
                  <InputField name="email" label="Email Address" placeholder="john@example.com" type="email" value={form.email} error={errors.email} onChange={handleChange} />
                  <InputField name="phone" label="Phone Number" placeholder="01700000000" type="tel" value={form.phone} error={errors.phone} onChange={handleChange} />
                </div>
              </div>

              {/* Shipping Info */}
              <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: '800', fontFamily: 'var(--font-display)', marginBottom: '20px', color: 'var(--color-text-primary)' }}>
                  Shipping Information
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <InputField name="address" label="Street Address" placeholder="House #, Road #, Area" value={form.address} error={errors.address} onChange={handleChange} />
                  </div>
                  <InputField name="city" label="City" placeholder="Dhaka" value={form.city} error={errors.city} onChange={handleChange} />
                  <InputField name="area" label="Area / Upazila" placeholder="Mirpur, Dhanmondi..." value={form.area} error={errors.area} onChange={handleChange} />
                  <InputField name="postalCode" label="Postal Code" placeholder="1212" required={false} value={form.postalCode} error={errors.postalCode} onChange={handleChange} />
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label className="label" htmlFor="additionalInstructions">Additional Instructions (Optional)</label>
                    <textarea
                      id="additionalInstructions"
                      name="additionalInstructions"
                      value={form.additionalInstructions}
                      onChange={handleChange}
                      placeholder="Landmark, floor number, delivery preferences..."
                      className="input"
                      rows={3}
                      style={{ resize: 'vertical', lineHeight: 1.6 }}
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: '800', fontFamily: 'var(--font-display)', marginBottom: '20px', color: 'var(--color-text-primary)' }}>
                  Payment Method
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {PAYMENT_METHODS.map((method) => (
                    <label
                      key={method.id}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 16px',
                        borderRadius: 'var(--radius-md)', cursor: 'pointer',
                        border: paymentMethod === method.id ? '2px solid var(--color-primary)' : '1.5px solid var(--color-border)',
                        background: paymentMethod === method.id ? 'rgba(249,115,22,0.04)' : 'transparent',
                        transition: 'all var(--transition-fast)',
                      }}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={paymentMethod === method.id}
                        onChange={() => setPaymentMethod(method.id)}
                        style={{ accentColor: 'var(--color-primary)', width: '16px', height: '16px' }}
                      />
                      <span style={{ fontSize: '20px' }}>{method.icon}</span>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--color-text-primary)' }}>{method.label}</span>
                      {paymentMethod === method.id && (
                        <Check size={16} style={{ marginLeft: 'auto', color: 'var(--color-primary)' }} />
                      )}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — Order Summary */}
            <div style={{ position: 'sticky', top: '100px' }}>
              <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '800', fontFamily: 'var(--font-display)', marginBottom: '20px', color: 'var(--color-text-primary)' }}>
                  Order Summary
                </h3>

                {/* Items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px', maxHeight: '280px', overflowY: 'auto' }}>
                  {cart.items.map((item) => {
                    const img = item.product.images.find((i) => i.isPrimary) ?? item.product.images[0];
                    return (
                      <div key={item.id} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <div style={{ position: 'relative', width: '52px', height: '52px', flexShrink: 0, borderRadius: 'var(--radius-sm)', overflow: 'hidden', background: 'var(--color-bg-secondary)' }}>
                          {img && <Image src={img.url} alt={img.alt} fill sizes="52px" style={{ objectFit: 'cover' }} loading="lazy" />}
                          <span style={{ position: 'absolute', top: '-4px', right: '-4px', background: 'var(--color-primary)', color: 'white', fontSize: '10px', fontWeight: '800', width: '16px', height: '16px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {item.quantity}
                          </span>
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p className="line-clamp-1" style={{ fontSize: '13px', fontWeight: '600', color: 'var(--color-text-primary)' }}>{item.product.name}</p>
                        </div>
                        <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--color-primary)', flexShrink: 0 }}>{formatPrice(item.totalPrice)}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="divider" style={{ marginBottom: '16px' }} />

                {/* Totals */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>Subtotal</span>
                    <span style={{ fontSize: '13px', fontWeight: '600' }}>{formatPrice(cart.subtotal)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>Shipping</span>
                    <span style={{ fontSize: '13px', fontWeight: '600', color: cart.shippingFee === 0 ? '#22c55e' : 'inherit' }}>
                      {cart.shippingFee === 0 ? 'FREE' : formatPrice(cart.shippingFee)}
                    </span>
                  </div>
                </div>

                <div className="divider" style={{ marginBottom: '16px' }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                  <span style={{ fontSize: '16px', fontWeight: '700' }}>Total</span>
                  <span style={{ fontSize: '22px', fontWeight: '900', color: 'var(--color-primary)', fontFamily: 'var(--font-display)' }}>
                    {formatPrice(cart.total)}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary btn-full btn-lg"
                  style={{ fontSize: '16px', fontWeight: '800', gap: '10px' }}
                >
                  {loading ? (
                    <>
                      <div className="animate-spin" style={{ width: '18px', height: '18px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }} />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CreditCard size={18} />
                      Place Order — {formatPrice(cart.total)}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>

      <style>{`
        @media (max-width: 900px) {
          div[style*="grid-template-columns: 1fr 380px"] {
            grid-template-columns: 1fr !important;
          }
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
