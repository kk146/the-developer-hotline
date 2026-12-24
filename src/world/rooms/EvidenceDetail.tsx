import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, ExternalLink } from 'lucide-react';
import { CONTACT_DATA } from '@/data/contact';
import type { EvidenceItem } from './roomContent';

function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const channel = CONTACT_DATA.channels.find((c) => c.id === 'email');
  const to = channel?.href.replace(/^mailto:/, '') ?? '';
  const field =
    'mt-1 w-full rounded-lg border border-[#C58F9B]/60 bg-white/80 px-3 py-2 text-sm text-[#30211E] focus-visible:outline-2 focus-visible:outline-[#551F36]';

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name || 'a visitor'}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}${email ? ` (${email})` : ''}`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={onSubmit} className="mt-4 space-y-3" aria-label="Contact form">
      <label className="block text-xs font-medium uppercase tracking-wider text-[#5a4640]">
        Your name
        <input required value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="name" />
      </label>
      <label className="block text-xs font-medium uppercase tracking-wider text-[#5a4640]">
        Your email
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} autoComplete="email" />
      </label>
      <label className="block text-xs font-medium uppercase tracking-wider text-[#5a4640]">
        Message
        <textarea required rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className={field} />
      </label>
      <button
        type="submit"
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#551F36] px-5 py-2 text-sm font-medium text-[#F7F0E8] hover:bg-[#6b2845]"
      >
        Compose email <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
      <p className="text-xs text-[#5a4640]">
        No backend is used: this opens your email app addressed to {to || 'the address in src/data/contact.ts'}.
        {channel?.isPlaceholder && ' (That address is currently a placeholder.)'}
      </p>
    </form>
  );
}

interface Props {
  item: EvidenceItem;
  headingLevel?: 2 | 3;
  showSummary?: boolean;
}

/** Full text rendering of an evidence item. Used by the inspector and the text index. */
export function EvidenceDetail({ item, headingLevel = 2, showSummary = true }: Props) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className="text-[#30211E]">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a6d3b]">{item.tag}</p>
      <Heading className="mt-1 font-display text-3xl font-bold leading-tight text-[#30211E]">{item.title}</Heading>
      {item.badge && (
        <span
          className={`mt-2 inline-block rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
            item.placeholder ? 'border-[#8a6d3b] text-[#8a6d3b]' : 'border-[#551F36] text-[#551F36]'
          }`}
        >
          {item.badge}
        </span>
      )}
      {showSummary && item.sections.length === 0 && <p className="mt-3 text-sm leading-relaxed text-[#5a4640]">{item.summary}</p>}

      {item.sections.map((s) => (
        <section key={s.heading} className="mt-4">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#551F36]">{s.heading}</h3>
          {s.lines.length === 1 ? (
            <p className="mt-1 text-sm leading-relaxed text-[#3d2e29]">{s.lines[0]}</p>
          ) : s.lines.length > 1 ? (
            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-relaxed text-[#3d2e29]">
              {s.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

      {item.images && item.images.length > 0 && (
        <div className="mt-4 space-y-3">
          {item.images.map((img) => (
            <figure key={img.src}>
              <img src={img.src} alt={img.alt} className="w-full rounded-lg border border-[#D6B77A]/60" loading="lazy" />
              {img.caption && <figcaption className="mt-1 text-xs text-[#5a4640]">{img.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      {item.videos && item.videos.length > 0 && (
        <div className="mt-4 space-y-3">
          {item.videos.map((vid) => (
            <figure key={vid.src}>
              <video
                src={vid.src}
                controls
                playsInline
                preload="metadata"
                className="w-full rounded-lg border border-[#D6B77A]/60 bg-black"
              />
              {vid.caption && <figcaption className="mt-1 text-xs text-[#5a4640]">{vid.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      {item.form === 'contact' && <ContactForm />}

      {(item.openRoute || (item.links && item.links.length > 0)) && (
        <div className="mt-5 flex flex-wrap gap-2">
          {item.openRoute && (
            <Link
              to={item.openRoute}
              className="inline-flex items-center gap-2 rounded-full bg-[#551F36] px-5 py-2 text-sm font-medium text-[#F7F0E8] hover:bg-[#6b2845]"
            >
              Explore case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          {item.links?.map((l) => (
            <a
              key={l.href + l.label}
              href={l.href}
              {...(l.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              {...(l.download ? { download: true } : {})}
              className="inline-flex items-center gap-2 rounded-full border border-[#551F36] px-4 py-2 text-sm font-medium text-[#551F36] hover:bg-[#551F36] hover:text-[#F7F0E8]"
            >
              {l.download ? <Download className="h-4 w-4" aria-hidden="true" /> : <ExternalLink className="h-4 w-4" aria-hidden="true" />}
              {l.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
