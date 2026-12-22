import React, { useEffect, useState } from 'react';
import { Link2, Copy, MessageSquareText, CheckCircle2, AlertCircle } from 'lucide-react';
import { INVITATION } from './invitation';
import { PREFIXES, PrefixLabel, buildGuestLink, displayName } from './guestLink';

const { groomEnglish, brideEnglish } = INVITATION.couple;

const buildMessage = (guest: string, url: string) =>
  `Dear ${guest} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${url}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${groomEnglish} & ${brideEnglish}`;

export default function Admin() {
  const [prefix, setPrefix] = useState<PrefixLabel>('Mr.');
  const [guestName, setGuestName] = useState('');
  const [generated, setGenerated] = useState<{ url: string; message: string } | null>(null);
  const [toast, setToast] = useState<{ text: string; ok: boolean } | null>(null);

  useEffect(() => {
    document.title = 'Invitation Link Generator';
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const guest = guestName.trim() ? displayName(prefix, guestName) : '';

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guest) return;
    const url = buildGuestLink(window.location.origin, prefix, guestName);
    setGenerated({ url, message: buildMessage(guest, url) });
  };

  const handleCopy = async (kind: 'url' | 'message') => {
    if (!generated) return;
    try {
      await navigator.clipboard.writeText(generated[kind]);
      setToast({ text: kind === 'url' ? 'Link copied!' : 'Message copied!', ok: true });
    } catch {
      setToast({ text: 'Could not copy. Please select the text and copy it.', ok: false });
    }
  };

  const fieldClass =
    'w-full rounded-[10px] border border-[#8e4fb0]/45 bg-white px-4 py-3 text-[#432c55] placeholder:text-[#8d7a9b] focus:border-[#5b2380] focus:outline-none focus:ring-2 focus:ring-[#8e4fb0]/30 transition-colors';
  const labelClass = 'text-[0.9rem] font-semibold text-[#5b2380]';
  const panelClass = 'rounded-2xl border border-[#8e4fb0]/30 bg-white p-5 text-[#432c55]';

  return (
    <div className="admin-page h-[100dvh] overflow-y-auto bg-[#efe3f6] px-4 py-10">
      <div className="mx-auto max-w-xl rounded-[28px] border border-[#8e4fb0]/30 bg-[#fcf8fe] p-6 shadow-[0_40px_80px_-40px_rgba(84,32,120,0.5)] md:p-10">
        <h1 className="flex items-center justify-center gap-2 text-center text-xl font-semibold text-[#5b2380]">
          <Link2 className="h-5 w-5 shrink-0 text-[#8e4fb0]" aria-hidden="true" />
          Invitation Link Generator
        </h1>
        <p className="mb-8 mt-1 text-center text-sm text-[#6f5a80]">
          {groomEnglish} & {brideEnglish}
        </p>

        <form onSubmit={handleGenerate} className="space-y-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="prefix" className={labelClass}>Select Prefix</label>
            <select
              id="prefix"
              value={prefix}
              onChange={(e) => {
                setPrefix(e.target.value as PrefixLabel);
                setGenerated(null);
              }}
              className={fieldClass}
            >
              {PREFIXES.map((p) => (
                <option key={p.label} value={p.label}>{p.label}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="guest-name" className={labelClass}>Guest Name</label>
            <input
              id="guest-name"
              type="text"
              autoComplete="off"
              placeholder="e.g. Sanjaya"
              value={guestName}
              onChange={(e) => {
                setGuestName(e.target.value);
                setGenerated(null);
              }}
              className={fieldClass}
              required
            />
          </div>

          {guest && (
            <p className="text-center text-[#6f5a80]">
              Greeting: <strong id="greeting" className="text-[#5b2380]">Dear {guest} ❤️</strong>
            </p>
          )}

          <button
            type="submit"
            disabled={!guest}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-br from-[#8e4fb0] to-[#5b2380] py-4 font-bold text-white transition-transform hover:-translate-y-0.5 active:scale-95 disabled:pointer-events-none disabled:opacity-45"
          >
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            Generate Link
          </button>
        </form>

        {generated && (
          <div className="mt-8 space-y-4">
            <div className={panelClass}>
              <h2 className="mb-1 text-sm font-semibold text-[#8e4fb0]">Generated link</h2>
              <a
                id="generated-link"
                href={generated.url}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all font-semibold text-[#5b2380] underline underline-offset-4"
              >
                {generated.url}
              </a>
            </div>
            <div className={panelClass}>
              <h2 className="mb-2 text-sm font-semibold text-[#8e4fb0]">Message preview</h2>
              <p id="message" className="whitespace-pre-wrap break-words text-[0.95rem] leading-[1.7]">
                {generated.message}
              </p>
            </div>
          </div>
        )}

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={!generated}
            onClick={() => handleCopy('url')}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#8e4fb0]/60 px-5 py-3 font-semibold text-[#5b2380] transition-colors hover:bg-[#8e4fb0]/10 disabled:pointer-events-none disabled:opacity-45"
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            Copy Link Only
          </button>
          <button
            type="button"
            disabled={!generated}
            onClick={() => handleCopy('message')}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5b2380] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#6f319a] disabled:pointer-events-none disabled:opacity-45"
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            Copy Full Message
          </button>
        </div>
      </div>

      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-6 z-50 flex justify-center">
        {toast && (
          <span className={`inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-white shadow-lg ${toast.ok ? 'bg-[#3a1554]' : 'bg-red-700'}`}>
            {toast.ok ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
            {toast.text}
          </span>
        )}
      </div>
    </div>
  );
}
