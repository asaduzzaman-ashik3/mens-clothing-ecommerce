'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Share2, MessageCircle, AtSign, Play, Mail, Phone, MapPin, ArrowRight, Zap } from 'lucide-react';
import { SITE_CONFIG } from '@/constants/config';
import { ROUTES } from '@/constants/routes';

const FOOTER_LINKS = {
  'Shop By Category': [
    { label: 'All Products', href: ROUTES.PRODUCTS },
    { label: 'T-Shirts', href: ROUTES.CATEGORY('t-shirts') },
    { label: 'Shirts', href: ROUTES.CATEGORY('shirts') },
    { label: 'Jeans', href: ROUTES.CATEGORY('jeans') },
    { label: 'Pants', href: ROUTES.CATEGORY('pants') },
    { label: 'Sale', href: ROUTES.SALE },
  ],
  'More Categories': [
    { label: 'Blazers', href: ROUTES.CATEGORY('blazers') },
    { label: 'Jackets', href: ROUTES.CATEGORY('jackets') },
    { label: 'Trousers', href: ROUTES.CATEGORY('trousers') },
  ],
  'Support': [
    { label: 'Contact Us', href: ROUTES.CONTACT },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Return Policy', href: '#' },
  ],
};

const SOCIAL_LINKS = [
  { icon: Share2, href: SITE_CONFIG.socialLinks.facebook, label: 'Facebook' },
  { icon: MessageCircle, href: SITE_CONFIG.socialLinks.instagram, label: 'Instagram' },
  { icon: AtSign, href: SITE_CONFIG.socialLinks.twitter, label: 'Twitter' },
  { icon: Play, href: SITE_CONFIG.socialLinks.youtube, label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="footer">
      {/* Main Footer */}
      <div className="container footer-inner">
        <div className="footer-grid">

          {/* Brand Column */}
          <div className="footer-brand-col">
            <Link href="/" style={{ display: 'inline-block', marginBottom: '16px' }}>
              <Image
                src="/images/logo/company-logo.png"
                alt="HYPER TOUCH"
                width={180}
                height={54}
                unoptimized
                style={{ objectFit: 'contain', height: '50px', width: 'auto' }}
              />
            </Link>
            <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)', lineHeight: 1.7, maxWidth: '280px', marginBottom: '20px' }}>
              Your destination for elevated men's fashion and bespoke apparel. Engineered for style, comfort, and distinction.
            </p>

            {/* Contact Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { icon: Phone, text: SITE_CONFIG.phone },
                { icon: Mail, text: SITE_CONFIG.email },
                { icon: MapPin, text: SITE_CONFIG.address },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <Icon size={14} style={{ color: 'var(--color-primary)', marginTop: '3px', flexShrink: 0 }} />
                  <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{text}</span>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  style={{
                    width: '38px', height: '38px', borderRadius: 'var(--radius-md)',
                    background: 'var(--color-bg-secondary)',
                    border: '1.5px solid var(--color-border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--color-text-secondary)',
                    textDecoration: 'none', transition: 'all var(--transition-fast)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = 'var(--color-primary)';
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--color-primary)';
                    (e.currentTarget as HTMLAnchorElement).style.color = 'white';
                    (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = 'var(--color-bg-secondary)';
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--color-border)';
                    (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-secondary)';
                    (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title} className="footer-links-col">
              <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--color-text-primary)', marginBottom: '18px', fontFamily: 'var(--font-display)', letterSpacing: '-0.01em' }}>
                {title}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      style={{
                        fontSize: '13px', color: 'var(--color-text-secondary)',
                        textDecoration: 'none', transition: 'color var(--transition-fast)',
                        display: 'flex', alignItems: 'center', gap: '6px',
                      }}
                      onMouseEnter={(e) => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-primary)'}
                      onMouseLeave={(e) => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-secondary)'}
                    >
                      <ArrowRight size={12} style={{ opacity: 0.5 }} />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: '1px solid var(--color-border)', padding: '16px 24px' }}>
        <div className="container footer-bottom">
          <p style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
            © {new Date().getFullYear()} HYPER TOUCH. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            {['Privacy Policy', 'Terms', 'Cookies'].map((item) => (
              <Link
                key={item}
                href="#"
                style={{ fontSize: '12px', color: 'var(--color-text-muted)', textDecoration: 'none' }}
                onMouseEnter={(e) => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-primary)'}
                onMouseLeave={(e) => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-muted)'}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .footer-inner {
          padding: 48px 24px 40px;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 40px;
        }
        .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
          padding: 0;
        }
        @media (max-width: 768px) {
          .footer-inner {
            padding: 32px 16px 28px;
          }
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 28px;
          }
          .footer-brand-col {
            grid-column: span 2;
          }
          .footer-links-col:nth-child(n+3) {
            display: none;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 24px;
          }
          .footer-brand-col {
            grid-column: span 2;
          }
        }
      `}</style>
    </footer>
  );
}
