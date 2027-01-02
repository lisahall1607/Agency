'use client';

import { useRef, useState } from 'react';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export default function AuditForm() {
  const [contactStatus, setContactStatus] = useState<FormStatus>('idle');
  const contactFormRef = useRef<HTMLFormElement>(null);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactFormRef.current) return;
    setContactStatus('sending');

    const formData = new FormData(contactFormRef.current);
    const data = Object.fromEntries(formData);

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          name: data.name,
          email: data.email,
          company: data.company || '',
          website: data.website || '',
          budget: data.budget || '',
          timeline: data.timeline || '',
          message: data.message,
        }),
      });
      if (!response.ok) throw new Error('Failed to send');
      setContactStatus('success');
      contactFormRef.current.reset();
      setTimeout(() => setContactStatus('idle'), 3000);
    } catch {
      setContactStatus('error');
      setTimeout(() => setContactStatus('idle'), 3000);
    }
  };

  const contactBtnText: Record<FormStatus, string> = {
    idle: 'Get a free website audit',
    sending: 'Sending...',
    success: 'Request sent',
    error: 'Error - Please try again',
  };
  const statusStyle = (status: FormStatus): React.CSSProperties => {
    if (status === 'success') return { color: '#047857' };
    if (status === 'error') return { color: '#b91c1c' };
    return {};
  };

  return (
    <form ref={contactFormRef} onSubmit={handleContactSubmit} className="contact-form">
      <div className="form-row">
        <div className="form-group">
          <input type="text" id="name" name="name" autoComplete="name" placeholder=" " required />
          <label htmlFor="name">Name</label>
          <span className="focus-line" aria-hidden="true" />
        </div>
        <div className="form-group">
          <input type="email" id="email" name="email" autoComplete="email" placeholder=" " required />
          <label htmlFor="email">Email</label>
          <span className="focus-line" aria-hidden="true" />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <input type="text" id="company" name="company" autoComplete="organization" placeholder=" " required />
          <label htmlFor="company">Company</label>
          <span className="focus-line" aria-hidden="true" />
        </div>
        <div className="form-group">
          <input
            type="text"
            id="website"
            name="website"
            inputMode="url"
            autoComplete="url"
            placeholder="https://yoursite.com"
            spellCheck={false}
            required
          />
          <label htmlFor="website">Website URL</label>
          <span className="focus-line" aria-hidden="true" />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group is-select">
          <select id="budget" name="budget" required defaultValue="">
            <option value="" disabled>Select a range</option>
            <option value="Under $3,000">Under $3,000</option>
            <option value="$3,000–$7,000">$3,000–$7,000</option>
            <option value="$7,000–$15,000">$7,000–$15,000</option>
            <option value="$15,000+">$15,000+</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
          <label htmlFor="budget">Budget range</label>
          <span className="focus-line" aria-hidden="true" />
        </div>
        <div className="form-group is-select">
          <select id="timeline" name="timeline" required defaultValue="">
            <option value="" disabled>Select a timeline</option>
            <option value="Ready to start">Ready to start</option>
            <option value="Within a month">Within a month</option>
            <option value="1–3 months">1–3 months</option>
            <option value="Just exploring">Just exploring</option>
          </select>
          <label htmlFor="timeline">Timeline</label>
          <span className="focus-line" aria-hidden="true" />
        </div>
      </div>
      <div className="form-group">
        <textarea id="message" name="message" rows={5} required placeholder="What should the audit look at?"></textarea>
        <label htmlFor="message">Message</label>
        <span className="focus-line" aria-hidden="true" />
      </div>
      <p className="form-note">We&apos;ll reply by email. No calls needed.</p>
      <button
        type="submit"
        className={`btn btn-primary${contactStatus === 'success' ? ' is-success' : ''}`}
        disabled={contactStatus === 'sending'}
        style={statusStyle(contactStatus)}
        aria-live="polite"
      >
        <span className="btn-label">{contactBtnText[contactStatus]}</span>
        <span className="btn-check" aria-hidden="true" />
      </button>
    </form>
  );
}
