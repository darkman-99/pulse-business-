import { FormEvent, useRef, useState } from 'react';
import {
  ContactFieldErrors,
  formatSuccessStatus,
  saveContactSubmission,
  validateContactInput,
} from '../utils/contactForm';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [statusMessage, setStatusMessage] = useState('');

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage('');

    const validation = validateContactInput({ name, email, message });
    if (!validation.valid) {
      setErrors(validation.errors);
      if (validation.errors.name) {
        nameRef.current?.focus();
      } else if (validation.errors.email) {
        emailRef.current?.focus();
      } else if (validation.errors.message) {
        messageRef.current?.focus();
      }
      return;
    }

    setErrors({});
    const storage = typeof window !== 'undefined' ? window.localStorage : undefined;
    saveContactSubmission(validation.sanitized, storage);
    setStatusMessage(formatSuccessStatus(validation.sanitized.name));
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-[clamp(3.5rem,7vw,5.5rem)] scroll-mt-20">
      <div className="w-[min(100%-2rem,1120px)] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-[#131a2a] border border-[rgba(255,255,255,0.09)] rounded-[14px] p-[clamp(1.5rem,4vw,2.75rem)]">
          <div>
            <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2rem)] tracking-[-0.015em] [word-spacing:0.02em] text-[#f3f6fc] mb-3">
              Get in touch
            </h2>
            <p className="text-[#9aa6bd] max-w-[44ch]">
              Have a question about team plans, custom onboarding, or integrations? Send a message
              and we&apos;ll get back within one business day.
            </p>
          </div>

          <form id="contact-form" className="grid gap-4" onSubmit={handleSubmit} noValidate>
            <div className="grid gap-1.5">
              <label htmlFor="name" className="text-[0.9rem] font-medium text-[#f3f6fc]">
                Name
              </label>
              <input
                ref={nameRef}
                id="name"
                name="name"
                type="text"
                placeholder="Alex Rivera"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
                required
                className="w-full min-h-[44px] px-3.5 py-3 rounded-[10px] border border-[rgba(255,255,255,0.09)] bg-[#0b0f19] text-[#f3f6fc] placeholder:text-[#9aa6bd]/55 text-[0.95rem] focus:outline-2 focus:outline-[#4f8cff] focus:outline-offset-1 focus:border-transparent"
              />
              {errors.name && (
                <p id="name-error" role="alert" className="text-xs text-rose-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="email" className="text-[0.9rem] font-medium text-[#f3f6fc]">
                Email
              </label>
              <input
                ref={emailRef}
                id="email"
                name="email"
                type="email"
                placeholder="alex@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                required
                className="w-full min-h-[44px] px-3.5 py-3 rounded-[10px] border border-[rgba(255,255,255,0.09)] bg-[#0b0f19] text-[#f3f6fc] placeholder:text-[#9aa6bd]/55 text-[0.95rem] focus:outline-2 focus:outline-[#4f8cff] focus:outline-offset-1 focus:border-transparent"
              />
              {errors.email && (
                <p id="email-error" role="alert" className="text-xs text-rose-400">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="message" className="text-[0.9rem] font-medium text-[#f3f6fc]">
                Message
              </label>
              <textarea
                ref={messageRef}
                id="message"
                name="message"
                placeholder="Tell us what you're building..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                required
                className="w-full min-h-[110px] resize-y px-3.5 py-3 rounded-[10px] border border-[rgba(255,255,255,0.09)] bg-[#0b0f19] text-[#f3f6fc] placeholder:text-[#9aa6bd]/55 text-[0.95rem] focus:outline-2 focus:outline-[#4f8cff] focus:outline-offset-1 focus:border-transparent"
              />
              {errors.message && (
                <p id="message-error" role="alert" className="text-xs text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 rounded-[10px] font-semibold text-[0.95rem] bg-[#4f8cff] text-white hover:bg-[#3875ea] active:scale-[0.99] transition-[background-color,transform] duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8cff]"
            >
              Send Message
            </button>

            <p
              id="form-status"
              role="status"
              aria-live="polite"
              className="text-[0.9rem] text-[#6ee7b7] min-h-[1.25rem]"
            >
              {statusMessage}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
