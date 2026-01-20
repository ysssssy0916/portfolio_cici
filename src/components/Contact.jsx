import React, { useMemo, useState } from 'react';
import { Mail, Copy, Download, Calendar, CheckCircle2 } from 'lucide-react';

export default function Contact({ darkMode }) {
  const email = 's56yu@uwaterloo.ca';

  const scheduleUrl =
    'https://outlook.office.com/bookwithme/user/91dae71ca5514319a0927d341b6d7908@uwaterloo.ca/meetingtype/fpOvnWe1hkabVrBUDaEylg2?bookingcode=a640e2ac-a496-4d86-a8ca-d78c5af9e32c&anonymous&ismsaljsauthenabled&ep=mlink';

  const resumeHref = '/Siyang_Yu_Resume.pdf';

  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const [form, setForm] = useState({ name: '', fromEmail: '', message: '', website: '' });
  const [errors, setErrors] = useState({ name: '', fromEmail: '', message: '' });

  const colors = useMemo(() => {
    return {
      bg: darkMode ? 'bg-zinc-800/50' : 'bg-zinc-50',
      title: darkMode ? 'text-amber-200' : 'text-amber-600',
      text: darkMode ? 'text-zinc-300' : 'text-zinc-700',
      muted: darkMode ? 'text-zinc-400' : 'text-zinc-600',
      panel: darkMode ? 'bg-zinc-900/40 border-zinc-700' : 'bg-white border-zinc-200',
      btnPrimary: darkMode
        ? 'bg-amber-200 text-zinc-900 hover:bg-amber-100'
        : 'bg-amber-600 text-white hover:bg-amber-700',
      btnGhost: darkMode
        ? 'border-zinc-600 text-zinc-200 hover:bg-zinc-800'
        : 'border-zinc-300 text-zinc-800 hover:bg-zinc-200',
    };
  }, [darkMode]);

  const validate = () => {
    const next = { name: '', fromEmail: '', message: '' };
    if (!form.name.trim()) next.name = 'Please add your name.';
    if (!form.fromEmail.trim()) next.fromEmail = 'Please add your email.';
    else if (!/^\S+@\S+\.\S+$/.test(form.fromEmail.trim())) next.fromEmail = 'Please enter a valid email.';
    if (!form.message.trim()) next.message = 'Please add a short message.';
    setErrors(next);
    return !next.name && !next.fromEmail && !next.message;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.fromEmail,
          message: form.message,
          website: form.website, // honeypot
        }),
      });

      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) throw new Error(data?.error || 'Failed to send');

      setSent(true);
      setTimeout(() => setSent(false), 3000);
      setForm({ name: '', fromEmail: '', message: '', website: '' });
      setErrors({ name: '', fromEmail: '', message: '' });
    } catch (err) {
      alert(err.message || 'Failed to send');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className={`min-h-screen flex items-center px-6 py-20 ${colors.bg}`}>
      <div className="max-w-5xl mx-auto w-full">
        <div className="text-center mb-10">
          <h2 className={`text-5xl md:text-7xl font-black mb-6 ${colors.title}`}>GET IN TOUCH</h2>

          <p className={`text-xl ${colors.text}`}>
            I’m open to collaboration, internships/co-op opportunities, and coffee chats.
          </p>
          <p className={`text-sm mt-2 ${colors.muted}`}>Fastest response: email or scheduling link.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 justify-center items-stretch mb-10">
          <a
            href={`mailto:${email}`}
            className={`flex items-center justify-center gap-2 px-6 py-4 rounded-full text-lg font-semibold transition-all ${colors.btnPrimary}`}
          >
            <Mail size={18} />
            Email Me
          </a>

          <button
            onClick={handleCopy}
            className={`flex items-center justify-center gap-2 px-6 py-4 rounded-full text-lg font-semibold border transition-all ${colors.btnGhost}`}
            type="button"
          >
            {copied ? <CheckCircle2 size={18} /> : <Copy size={18} />}
            {copied ? 'Copied' : 'Copy Email'}
          </button>

          <a
            href={resumeHref}
            download
            className={`flex items-center justify-center gap-2 px-6 py-4 rounded-full text-lg font-semibold border transition-all ${colors.btnGhost}`}
          >
            <Download size={18} />
            Download Resume
          </a>

          <a
            href={scheduleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-center gap-2 px-6 py-4 rounded-full text-lg font-semibold border transition-all ${colors.btnGhost}`}
          >
            <Calendar size={18} />
            Schedule 15-min Chat
          </a>
        </div>

        <div className={`border rounded-2xl p-6 md:p-8 ${colors.panel}`}>
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
                Send a message
              </h3>
              <p className={`text-sm mt-1 ${colors.muted}`}>Short is perfect. I’ll reply as soon as I can.</p>
            </div>

            {sent && (
              <div className={`flex items-center gap-2 text-sm font-semibold ${colors.title}`}>
                <CheckCircle2 size={18} />
                Sent ✓
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Honeypot */}
            <input
              value={form.website}
              onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="md:col-span-1">
              <label className={`block text-sm font-medium mb-1 ${colors.muted}`}>Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className={`w-full rounded-xl px-4 py-3 border outline-none ${
                  darkMode
                    ? 'bg-zinc-900/60 border-zinc-700 text-white focus:border-amber-200'
                    : 'bg-white border-zinc-300 text-zinc-900 focus:border-amber-600'
                }`}
                placeholder="Your name"
              />
              {errors.name && <div className="text-sm text-red-400 mt-1">{errors.name}</div>}
            </div>

            <div className="md:col-span-1">
              <label className={`block text-sm font-medium mb-1 ${colors.muted}`}>Email</label>
              <input
                value={form.fromEmail}
                onChange={(e) => setForm((p) => ({ ...p, fromEmail: e.target.value }))}
                className={`w-full rounded-xl px-4 py-3 border outline-none ${
                  darkMode
                    ? 'bg-zinc-900/60 border-zinc-700 text-white focus:border-amber-200'
                    : 'bg-white border-zinc-300 text-zinc-900 focus:border-amber-600'
                }`}
                placeholder="you@email.com"
              />
              {errors.fromEmail && <div className="text-sm text-red-400 mt-1">{errors.fromEmail}</div>}
            </div>

            <div className="md:col-span-2">
              <label className={`block text-sm font-medium mb-1 ${colors.muted}`}>Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                rows={5}
                className={`w-full rounded-xl px-4 py-3 border outline-none resize-none ${
                  darkMode
                    ? 'bg-zinc-900/60 border-zinc-700 text-white focus:border-amber-200'
                    : 'bg-white border-zinc-300 text-zinc-900 focus:border-amber-600'
                }`}
                placeholder="What would you like to chat about?"
              />
              {errors.message && <div className="text-sm text-red-400 mt-1">{errors.message}</div>}
            </div>

            <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
              <div className={`text-sm ${colors.muted}`}>This message will be sent directly to my inbox.</div>

              <button
                type="submit"
                disabled={submitting}
                className={`px-6 py-3 rounded-full text-lg font-semibold transition-all ${
                  submitting ? 'opacity-70 cursor-not-allowed' : ''
                } ${colors.btnPrimary}`}
              >
                {submitting ? 'Sending…' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>

        <div className={`text-sm text-center mt-8 ${colors.muted}`}>{email}</div>
      </div>
    </section>
  );
}
