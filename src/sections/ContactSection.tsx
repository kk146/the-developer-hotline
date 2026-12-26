import { useState, type FormEvent } from 'react';
import {
  Briefcase,
  Check,
  Copy,
  ExternalLink,
  GitBranch,
  Mail,
  Send,
} from 'lucide-react';
import { usePortfolioContent } from '@/context/PortfolioContentProvider';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { Button } from '@/components/ui/Button';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';

export function ContactSection() {
  const { content } = usePortfolioContent();
  const CONTACT_DATA = content.contact;
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const emailChannel = CONTACT_DATA.channels.find((c) => c.id === 'email');

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleComposeSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const targetEmail = emailChannel?.value ?? 'hello@kokilamishra.dev';
    const mailSubject = encodeURIComponent(
      subject.trim() || `Developer Hotline Inquiry from ${senderName.trim() || 'Visitor'}`,
    );
    const mailBody = encodeURIComponent(
      `${message.trim()}\n\n— ${senderName.trim() || 'Sent via The Developer Hotline'}`,
    );
    window.location.href = `mailto:${targetEmail}?subject=${mailSubject}&body=${mailBody}`;
  };

  const getIcon = (id: string) => {
    if (id === 'email') return Mail;
    if (id === 'linkedin') return Briefcase;
    return GitBranch;
  };

  return (
    <div className="space-y-8">
      <PlaceholderNotice
        title="Update Your Live Contact Links"
        message={CONTACT_DATA.responseNote}
        fileHint="src/data/contact.ts"
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Direct Channels */}
        <div className="space-y-4 lg:col-span-6">
          <EditorialCard accent="blush" className="p-6">
            <h2 className="font-display text-3xl font-bold text-burgundy-deep">
              {CONTACT_DATA.headline}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink">
              {CONTACT_DATA.subheadline}
            </p>
          </EditorialCard>

          <div className="space-y-3">
            {CONTACT_DATA.channels.map((channel) => {
              const Icon = getIcon(channel.id);
              const isEmail = channel.id === 'email';
              const isCopied = copiedId === channel.id;

              return (
                <EditorialCard key={channel.id} interactive className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/60 bg-cream text-burgundy">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-dark">
                          {channel.label}
                        </p>
                        <a
                          href={channel.href}
                          target={isEmail ? undefined : '_blank'}
                          rel={isEmail ? undefined : 'noopener noreferrer'}
                          className="mt-0.5 inline-flex items-center gap-1.5 font-display text-xl font-bold text-burgundy-deep hover:text-burgundy"
                        >
                          <span>{channel.value}</span>
                          {!isEmail && (
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </a>
                        <p className="mt-1 text-xs text-ink-muted">
                          {channel.description}
                        </p>
                      </div>
                    </div>

                    {isEmail && (
                      <button
                        type="button"
                        onClick={() => void handleCopy(channel.id, channel.value)}
                        aria-label="Copy email address"
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/60 bg-cream px-3 py-1.5 font-mono text-[11px] text-burgundy-deep transition-colors hover:bg-blush/60 cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </EditorialCard>
              );
            })}
          </div>
        </div>

        {/* Right: Zero-Backend Direct Message Draft (opens visitor's email client) */}
        <EditorialCard className="p-6 lg:col-span-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-dark">
            Switchboard Dispatch
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-burgundy-deep">
            Send a Direct Note
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
            Compose your message below—submitting opens your default email app
            pre-addressed to Kokila without requiring a backend form server.
          </p>

          <form onSubmit={handleComposeSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[11px] uppercase tracking-wider text-burgundy-deep"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Alex Rivera"
                className="mt-1.5 w-full rounded-xl border border-gold/60 bg-ivory px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle/70 focus:border-burgundy focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono text-[11px] uppercase tracking-wider text-burgundy-deep"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Software Engineering Opportunity / Project Discussion"
                className="mt-1.5 w-full rounded-xl border border-gold/60 bg-ivory px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle/70 focus:border-burgundy focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-wider text-burgundy-deep"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hi Kokila, I explored The Developer Hotline and would love to connect..."
                className="mt-1.5 w-full rounded-xl border border-gold/60 bg-ivory px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle/70 focus:border-burgundy focus:outline-none"
              />
            </div>

            <Button type="submit" variant="primary" className="w-full sm:w-auto">
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Open Draft in Email Client</span>
            </Button>
          </form>
        </EditorialCard>
      </div>
    </div>
  );
}
