import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, X } from 'lucide-react';
import { BRAND } from '../config/siteConfig';
import { FooterModalType } from './Footer';

interface InfoModalProps {
  activeModal: FooterModalType;
  onClose: () => void;
}

export function InfoModal({ activeModal, onClose }: InfoModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    if (activeModal) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onClose]);

  useEffect(() => {
    if (!activeModal) {
      setSubmitted(false);
      setFormError(null);
      setCopied(false);
    }
  }, [activeModal]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!name.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!emailValid) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 6) {
      setFormError('Please share a brief message (at least 6 characters).');
      return;
    }

    setFormError(null);
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#111111] border border-white/15 p-7 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <h2
                id="modal-title"
                className="font-display text-2xl font-bold tracking-tight text-white"
              >
                {activeModal === 'privacy' ? 'Privacy & Voice Control' : 'Contact Bol.Do'}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="w-9 h-9 rounded-lg border border-white/10 bg-[#141414] text-[#A1A1A1] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {activeModal === 'privacy' ? (
              <div className="pt-5 space-y-4 text-sm text-[#A1A1A1] leading-relaxed">
                <p className="text-white/95">
                  Bol.Do is built around intentional, user-controlled voice interaction.
                </p>
                <p>
                  On this website, microphone access is never requested automatically. Browser
                  speech recognition is invoked only when you explicitly tap the microphone
                  button in the voice demonstration.
                </p>
                <p>
                  All service updates shown on this website (Amazon, Flipkart, Zepto, and
                  Rapido) are simulated prototype demonstrations and do not access your
                  personal accounts or live delivery history.
                </p>
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-xl bg-[#FFD600] text-[#080808] font-display text-sm font-semibold hover:bg-[#ffe147] transition-colors cursor-pointer"
                  >
                    Got it
                  </button>
                </div>
              </div>
            ) : (
              <div className="pt-5 space-y-5">
                <div className="flex items-center justify-between gap-3 rounded-xl bg-[#141414] border border-white/10 px-4 py-3 text-sm">
                  <div>
                    <p className="text-xs text-[#A1A1A1]">Direct email</p>
                    <p className="text-white font-medium">{BRAND.contactEmail}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 text-xs text-white hover:border-[#FFD600]/60 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#FFD600]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {submitted ? (
                  <div className="rounded-xl bg-[#141414] border border-[#FFD600]/40 p-5 space-y-2">
                    <p className="font-display font-semibold text-white">
                      Message noted for the prototype team.
                    </p>
                    <p className="text-sm text-[#A1A1A1] leading-relaxed">
                      Thanks for reaching out about Bol.Do. For direct follow-ups, you can
                      also write to {BRAND.contactEmail}.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs text-[#A1A1A1] mb-1.5">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl bg-[#141414] border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-[#A1A1A1]/60 focus:border-[#FFD600] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs text-[#A1A1A1] mb-1.5">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl bg-[#141414] border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-[#A1A1A1]/60 focus:border-[#FFD600] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-msg" className="block text-xs text-[#A1A1A1] mb-1.5">
                        Message
                      </label>
                      <textarea
                        id="contact-msg"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share feedback or ask about the Android prototype..."
                        className="w-full rounded-xl bg-[#141414] border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-[#A1A1A1]/60 focus:border-[#FFD600] focus:outline-none resize-none"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs text-[#FFD600]">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[#FFD600] text-[#080808] font-display text-sm font-semibold hover:bg-[#ffe147] transition-colors cursor-pointer"
                    >
                      Send message
                    </button>
                  </form>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
