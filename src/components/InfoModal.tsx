import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { INFO_TOPICS, type InfoTopicId, type PressItem } from '../data/catalog';
import { validateContactForm, type ContactFormValues } from '../utils/storeLogic';
import { OffsetButton } from './OffsetButton';

export type ModalContent =
  | { kind: 'info'; topicId: InfoTopicId }
  | { kind: 'press'; item: PressItem }
  | { kind: 'contact' }
  | { kind: 'social'; network: string };

interface InfoModalProps {
  content: ModalContent | null;
  onClose: () => void;
}

export function InfoModal({ content, onClose }: InfoModalProps) {
  const [contact, setContact] = useState<ContactFormValues>({ name: '', email: '', message: '' });
  const [contactErrors, setContactErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setSent(false);
    setContactErrors({});
  }, [content]);

  useEffect(() => {
    if (!content) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [content, onClose]);

  if (!content) return null;

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateContactForm(contact);
    if (Object.keys(errs).length > 0) {
      setContactErrors(errs);
      return;
    }
    setContactErrors({});
    setContact({ name: '', email: '', message: '' });
    setSent(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      className="fixed inset-0 z-[92] flex items-center justify-center p-4 sm:p-6"
    >
      <button
        type="button"
        aria-label="Close dialog overlay"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 border-0 p-0 cursor-default"
      />

      <div
        data-lenis-prevent
        className="relative z-10 w-full max-w-[600px] max-h-[88vh] overflow-y-auto rounded-[20px] bg-[#e01a1a] border-2 border-[#ecff00] text-white p-6 sm:p-8 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 w-10 h-10 rounded-full border border-white/60 bg-transparent text-white flex items-center justify-center hover:bg-[#ecff00] hover:text-[#e01a1a] hover:border-[#ecff00] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {content.kind === 'info' && (() => {
          const topic = INFO_TOPICS[content.topicId];
          return (
            <div>
              <h2
                id="info-modal-title"
                className="font-display text-[44px] sm:text-[52px] font-bold uppercase leading-[1.05] text-[#ecff00] pr-12 m-0"
              >
                {topic.title}
              </h2>
              <div className="mt-6 flex flex-col gap-5">
                {topic.sections.map((sec) => (
                  <div key={sec.heading} className="border-t border-white/25 pt-4">
                    <h3 className="font-cool text-[19px] text-white m-0 mb-1.5">
                      {sec.heading}
                    </h3>
                    <p className="font-body text-[15px] leading-[1.55] text-white/95 m-0">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {content.kind === 'press' && (
          <div className="pr-2">
            <img
              src={content.item.logo}
              alt={content.item.publication}
              className="h-9 w-auto object-contain mb-4"
            />
            <p className="font-body text-[13px] font-bold uppercase tracking-[0.8px] text-[#ecff00] m-0">
              {content.item.issue}
            </p>
            <h2
              id="info-modal-title"
              className="font-cool text-[26px] sm:text-[30px] leading-[1.2] text-white mt-2 mb-4"
            >
              {content.item.articleHeadline}
            </h2>
            <blockquote className="m-0 mb-4 p-4 rounded-[12px] bg-[#c41414] border border-[#ecff00]/60 font-body text-[16px] font-bold uppercase text-white">
              {content.item.quote}
            </blockquote>
            <p className="font-body text-[15px] leading-[1.6] text-white/95 m-0">
              {content.item.excerpt}
            </p>
          </div>
        )}

        {content.kind === 'social' && (
          <div className="text-center py-4">
            <p className="font-cool text-[15px] uppercase tracking-[0.8px] text-[#ecff00] m-0">
              {content.network}
            </p>
            <h2
              id="info-modal-title"
              className="font-display text-[52px] font-bold uppercase leading-[1.05] text-white mt-1 mb-3"
            >
              @rogueandrosy
            </h2>
            <p className="font-body text-[15px] leading-[1.55] text-white/95 max-w-[380px] mx-auto mb-6">
              Tag us in your brunch boards, cocktail riffs, and late-night toast sessions on{' '}
              {content.network} at <strong>@rogueandrosy</strong>.
            </p>
            <OffsetButton onClick={onClose}>Got It</OffsetButton>
          </div>
        )}

        {content.kind === 'contact' && (
          <div>
            <h2
              id="info-modal-title"
              className="font-display text-[48px] font-bold uppercase leading-[1.05] text-[#ecff00] pr-12 m-0"
            >
              Say Hello
            </h2>
            <p className="font-body text-[15px] text-white/90 mt-2 mb-6">
              Wholesale inquiries, event orders, or just want to talk boozy jam? Drop us a note.
            </p>

            {sent ? (
              <div role="status" className="flex flex-col items-center text-center py-6 gap-3">
                <CheckCircle2 className="w-12 h-12 text-[#ecff00]" />
                <p className="font-cool text-[22px] text-white m-0">Message received!</p>
                <p className="font-body text-[14px] text-white/90 m-0">
                  Thanks for reaching out &mdash; our team will reply within 1&ndash;2 business days.
                </p>
                <div className="pt-3">
                  <OffsetButton onClick={onClose}>Close</OffsetButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} noValidate className="flex flex-col gap-4">
                <div>
                  <label htmlFor="ct-name" className="block font-cool text-[14px] uppercase mb-1">
                    Name
                  </label>
                  <input
                    id="ct-name"
                    type="text"
                    value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-[10px] bg-[#c41414] border border-white/50 px-3.5 py-2.5 text-white placeholder:text-white/60 font-body text-[15px] focus:border-[#ecff00] focus:outline-none"
                  />
                  {contactErrors.name && (
                    <p role="alert" className="mt-1 text-[12px] font-bold text-[#ecff00] m-0">
                      {contactErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="ct-email" className="block font-cool text-[14px] uppercase mb-1">
                    Email
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    value={contact.email}
                    onChange={(e) => setContact({ ...contact, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-[10px] bg-[#c41414] border border-white/50 px-3.5 py-2.5 text-white placeholder:text-white/60 font-body text-[15px] focus:border-[#ecff00] focus:outline-none"
                  />
                  {contactErrors.email && (
                    <p role="alert" className="mt-1 text-[12px] font-bold text-[#ecff00] m-0">
                      {contactErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="ct-msg" className="block font-cool text-[14px] uppercase mb-1">
                    Message
                  </label>
                  <textarea
                    id="ct-msg"
                    rows={4}
                    value={contact.message}
                    onChange={(e) => setContact({ ...contact, message: e.target.value })}
                    placeholder="Tell us about your event or question..."
                    className="w-full rounded-[10px] bg-[#c41414] border border-white/50 px-3.5 py-2.5 text-white placeholder:text-white/60 font-body text-[15px] focus:border-[#ecff00] focus:outline-none resize-y"
                  />
                  {contactErrors.message && (
                    <p role="alert" className="mt-1 text-[12px] font-bold text-[#ecff00] m-0">
                      {contactErrors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 pb-2">
                  <OffsetButton type="submit" className="w-full" faceClassName="w-full py-3.5">
                    Send Message
                  </OffsetButton>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
