import React, { useState } from 'react';
import { Loader2, Send } from 'lucide-react';
import { SectionBackdrop } from './site.jsx';
import { CONTACT, SITE } from './content.js';

const CONTACT_FORM_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbydnxBOSy-mWkYah0lr2h6eUoxgfBafKBGbxkAb4LrKmNmEG1STUHQhoFEcKQO1RNiV/exec';

// Must match FORM_GUARD_TOKEN in the Apps Script backend. Not a secret —
// just filters out generic bots replaying the old payload shape, which is
// what's been spamming this endpoint directly (see 2026-08 incident).
const FORM_GUARD_TOKEN = 'kp-guard-2026-08';


/* The English strings. The Russian page passes its own copy object. */
const EN = {
  ...CONTACT,
  fillAll: 'Fill in all fields before sending.',
  sent: "Got it! I'll reply shortly.",
  failed: 'Message failed to send. Try again in a bit.',
  wrong: 'Something went wrong. Please try again.',
  name: 'Name',
  namePh: 'Your name',
  email: 'Email',
  emailPh: 'you@company.com',
  topic: 'What is this about',
  message: 'Message',
  messagePh: 'What is it, and who carries it today?',
  sending: 'Sending',
  send: 'Send',
  orEmail: 'Or email'
};

export default function ContactForm({ copy = EN }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: copy.reasons[0],
    message: '',
    website: '' // honeypot — real users never see/fill this field
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const updateField = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const isValid =
    formData.name.trim() &&
    /\S+@\S+\.\S+/.test(formData.email) &&
    formData.message.trim();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid || submitting) {
      setFeedback({ type: 'error', message: copy.fillAll });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          projectType: formData.projectType,
          message: formData.message.trim(),
          website: formData.website,
          formGuard: FORM_GUARD_TOKEN
        })
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data?.error || copy.failed);
      }

      setFeedback({ type: 'success', message: copy.sent });
      setFormData({
        name: '',
        email: '',
        projectType: copy.reasons[0],
        message: '',
        website: ''
      });
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error.message || copy.wrong
      });
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass =
    'w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-base text-white outline-none transition-all placeholder:text-slate-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 min-h-[44px]';
  const labelClass = 'text-xs font-bold uppercase tracking-wider text-slate-500';

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden bg-slate-950 py-16 sm:py-20 md:py-28">
      <SectionBackdrop image="/horizon-bg.webp" position="object-bottom" opacity="opacity-90" fade="up" />
      <div className="container relative mx-auto max-w-4xl px-4 sm:px-6">
        <div className="glass-cool rounded-3xl p-6 sm:p-8 md:p-12">
          <div className="mb-8 text-center">
            <h2 className="text-xl font-bold leading-snug text-white sm:text-2xl md:text-3xl">
              {copy.heading}
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">{copy.sub}</p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Honeypot — hidden from real users, bots that autofill every field trip it */}
            <div
              style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}
              aria-hidden="true"
            >
              <label htmlFor="website">Leave this field empty</label>
              <input
                type="text"
                id="website"
                name="website"
                tabIndex="-1"
                autoComplete="off"
                value={formData.website}
                onChange={updateField('website')}
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <label className={labelClass} htmlFor="name">
                  {copy.name}
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={updateField('name')}
                  className={fieldClass}
                  placeholder={copy.namePh}
                />
              </div>
              <div className="space-y-2">
                <label className={labelClass} htmlFor="email">
                  {copy.email}
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={updateField('email')}
                  className={fieldClass}
                  placeholder={copy.emailPh}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className={labelClass} htmlFor="projectType">
                {copy.topic}
              </label>
              <select
                id="projectType"
                value={formData.projectType}
                onChange={updateField('projectType')}
                className={`${fieldClass} text-slate-300`}
              >
                {copy.reasons.map((reason) => (
                  <option key={reason}>{reason}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className={labelClass} htmlFor="message">
                {copy.message}
              </label>
              <textarea
                id="message"
                rows="5"
                value={formData.message}
                onChange={updateField('message')}
                className={`${fieldClass} resize-y`}
                placeholder={copy.messagePh}
              />
            </div>

            {feedback && (
              <div
                role="status"
                className={`rounded-xl border px-4 py-3 text-sm ${
                  feedback.type === 'success'
                    ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-200'
                    : 'border-red-500/40 bg-red-500/10 text-red-200'
                }`}
              >
                {feedback.message}
              </div>
            )}

            <button
              disabled={submitting || !isValid}
              className="flex min-h-[44px] w-full transform items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 py-4 text-base font-bold text-white shadow-lg transition-all hover:from-indigo-500 hover:to-purple-500 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> {copy.sending}
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" /> {copy.send}
                </>
              )}
            </button>

            <p className="text-center text-sm text-slate-500">
              {copy.orEmail}{' '}
              <a href={`mailto:${SITE.email}`} className="text-slate-300 hover:text-white">
                {SITE.email}
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
