import React, { useState } from 'react';
import { Copy, Download, Calendar, CheckCircle2 } from 'lucide-react';

export default function Contact({ darkMode }) {
  const email = 's56yu@uwaterloo.ca';
  const resumeHref = '/Siyang_Yu_Resume.pdf';
  const scheduleUrl =
    'https://outlook.office.com/bookwithme/user/91dae71ca5514319a0927d341b6d7908@uwaterloo.ca/meetingtype/fpOvnWe1hkabVrBUDaEylg2?bookingcode=a640e2ac-a496-4d86-a8ca-d78c5af9e32c';

  const [copied, setCopied] = useState(false);

  const colors = {
    bg: darkMode ? 'bg-zinc-800/50' : 'bg-zinc-50',
    title: darkMode ? 'text-amber-200' : 'text-amber-600',
    text: darkMode ? 'text-zinc-300' : 'text-zinc-700',
    muted: darkMode ? 'text-zinc-400' : 'text-zinc-600',
    btn: darkMode
      ? 'border-zinc-600 text-zinc-200 hover:bg-zinc-800'
      : 'border-zinc-300 text-zinc-800 hover:bg-zinc-200',
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section id="contact" className={`min-h-screen flex items-center px-6 py-20 ${colors.bg}`}>
      <div className="max-w-4xl mx-auto w-full text-center">
        <h2 className={`text-5xl md:text-7xl font-black mb-6 ${colors.title}`}>
          GET IN TOUCH
        </h2>

        <p className={`text-xl ${colors.text}`}>
          I’m open to collaboration, internships/co-op opportunities, and coffee chats.
        </p>
        <p className={`text-sm mt-2 ${colors.muted}`}>
          Fastest response: email or scheduling link.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center mt-10">
          <button
            onClick={handleCopy}
            className={`flex items-center justify-center gap-2 px-6 py-4 rounded-full text-lg font-semibold border transition-all ${colors.btn}`}
          >
            {copied ? <CheckCircle2 size={18} /> : <Copy size={18} />}
            {copied ? 'Copied' : 'Copy Email'}
          </button>

          <a
            href={resumeHref}
            download
            className={`flex items-center justify-center gap-2 px-6 py-4 rounded-full text-lg font-semibold border transition-all ${colors.btn}`}
          >
            <Download size={18} />
            Download Resume
          </a>

          <a
            href={scheduleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-center gap-2 px-6 py-4 rounded-full text-lg font-semibold border transition-all ${colors.btn}`}
          >
            <Calendar size={18} />
            Schedule 15-min Chat
          </a>
        </div>

        <div className={`text-sm mt-10 ${colors.muted}`}>
          Happy to Connect! :)
        </div>
      </div>
    </section>
  );
}
