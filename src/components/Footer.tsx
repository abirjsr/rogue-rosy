import { useState, type FormEvent } from 'react';
import type { InfoTopicId } from '../data/catalog';
import { isValidEmail } from '../utils/storeLogic';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onScrollToTop?: () => void;
  onOpenShopAll: () => void;
  onOpenSubscribe: () => void;
  onOpenInfo: (topic: InfoTopicId) => void;
}

const NEWSLETTER_KEY = 'rogue_rosy_newsletter_email';

export function Footer({
  onNavigateSection,
  onScrollToTop,
  onOpenShopAll,
  onOpenSubscribe,
  onOpenInfo,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>(() => {
    try {
      return localStorage.getItem(NEWSLETTER_KEY) ? 'success' : 'idle';
    } catch {
      return 'idle';
    }
  });
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    try {
      localStorage.setItem(NEWSLETTER_KEY, email.trim());
    } catch {
      // ignore storage errors
    }
    setErrorMsg('');
    setStatus('success');
    setEmail('');
  };

  return (
    <footer className="relative z-20 w-full overflow-hidden bg-[#e01a1a] pt-[77px] pb-[140px] md:pb-[180px] px-[5%] md:px-[3%]">
      <div className="max-w-[1260px] mx-auto">
        {/* Top 3-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-10 md:gap-8">
          <div>
            <button
              type="button"
              onClick={() => {
                if (onScrollToTop) {
                  onScrollToTop();
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              aria-label="Scroll to top of Rogue & Rosy"
              className="w-[140px] h-[140px] md:w-[150px] md:h-[150px] -ml-4 bg-transparent border-0 p-0"
            >
              <img
                src="/assets/brand-logo.png"
                alt="Rogue & Rosy"
                className="w-full h-full object-contain rogue-logo-white"
              />
            </button>
          </div>

          <div>
            <h3 className="font-cool text-[20px] font-normal text-white mb-[18px] mt-0">
              Menu
            </h3>
            <ul className="list-none m-0 p-0 flex flex-col gap-1.5">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('Products')}
                  className="bg-transparent border-0 p-0 py-1 font-body text-[17px] font-medium text-white hover:translate-x-1 hover:text-[#ecff00] transition-all"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenShopAll}
                  className="bg-transparent border-0 p-0 py-1 font-body text-[17px] font-medium text-white hover:translate-x-1 hover:text-[#ecff00] transition-all"
                >
                  Collections
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSubscribe}
                  className="bg-transparent border-0 p-0 py-1 font-body text-[17px] font-medium text-white hover:translate-x-1 hover:text-[#ecff00] transition-all"
                >
                  Subscribe &amp; Save
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-cool text-[20px] font-normal text-white mb-[18px] mt-0">
              Company
            </h3>
            <ul className="list-none m-0 p-0 flex flex-col gap-1.5">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('Story')}
                  className="bg-transparent border-0 p-0 py-1 font-body text-[17px] font-medium text-white hover:translate-x-1 hover:text-[#ecff00] transition-all"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('shipping')}
                  className="bg-transparent border-0 p-0 py-1 font-body text-[17px] font-medium text-white hover:translate-x-1 hover:text-[#ecff00] transition-all"
                >
                  Shipping &amp; Returns
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('faq')}
                  className="bg-transparent border-0 p-0 py-1 font-body text-[17px] font-medium text-white hover:translate-x-1 hover:text-[#ecff00] transition-all"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('privacy')}
                  className="bg-transparent border-0 p-0 py-1 font-body text-[17px] font-medium text-white hover:translate-x-1 hover:text-[#ecff00] transition-all"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('terms')}
                  className="bg-transparent border-0 p-0 py-1 font-body text-[17px] font-medium text-white hover:translate-x-1 hover:text-[#ecff00] transition-all"
                >
                  Terms &amp; Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row: newsletter + circular back-to-top */}
        <div className="flex flex-col md:flex-row md:items-end mt-12 md:mt-10 gap-12 md:gap-0">
          <div className="w-full max-w-[400px]">
            <p className="font-body text-[22px] font-medium text-white mb-4 mt-0">
              Subscribe to our news
            </p>
            <p className="font-body text-[16px] leading-[1.4] tracking-[-0.02em] text-white mb-0 mt-0">
              The stories you&rsquo;ll be talking about tomorrow &mdash;
              <br />
              delivered straight to your inbox today
            </p>

            <div className="mt-[60px] md:mt-[72px]">
              {status === 'success' ? (
                <div
                  role="status"
                  className="border-b border-[#ecff00] pb-3 font-body text-[16px] font-semibold text-[#ecff00]"
                >
                  Thank you! Your submission has been received!
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Email Form"
                  className="flex items-center border-b border-white pb-2"
                >
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') {
                        setStatus('idle');
                        setErrorMsg('');
                      }
                    }}
                    placeholder="Your Email Address..."
                    required
                    aria-invalid={status === 'error'}
                    className="flex-1 min-w-0 bg-transparent border-0 text-white placeholder:text-white font-body text-[15px] focus:outline-none py-1 pr-3"
                  />
                  <button
                    type="submit"
                    className="bg-transparent border-0 text-white font-body text-[15px] font-medium hover:text-[#ecff00] transition-colors px-2 py-1 whitespace-nowrap"
                  >
                    Submit
                  </button>
                </form>
              )}

              {status === 'error' && errorMsg && (
                <p role="alert" className="mt-2 font-body text-[14px] font-semibold text-[#ecff00] m-0">
                  {errorMsg}
                </p>
              )}
            </div>
          </div>

          <a
            href="#Top"
            onClick={(e) => {
              e.preventDefault();
              if (onScrollToTop) {
                onScrollToTop();
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            aria-label="Back to top"
            className="md:ml-[20%] w-[100px] h-[100px] rounded-full border border-white flex items-center justify-center shrink-0 hover:bg-[#ecff00] hover:border-[#ecff00] group transition-colors"
          >
            <img
              src="/assets/footer-arrow-up.svg"
              alt=""
              aria-hidden="true"
              className="w-5 h-5 invert group-hover:invert-0 transition-transform duration-200 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
