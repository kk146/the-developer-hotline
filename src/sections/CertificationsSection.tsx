import { Award, Calendar, ExternalLink, Gift, ShieldCheck, Trophy, Users } from 'lucide-react';
import { usePortfolioContent } from '@/context/PortfolioContentProvider';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { Badge } from '@/components/ui/Badge';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';

export function CertificationsSection() {
  const { content } = usePortfolioContent();
  const {
    certifications: CERTIFICATIONS,
    communities: COMMUNITIES,
    eventGoodies: EVENT_GOODIES,
    hackathons: HACKATHONS,
  } = content;
  return (
    <div className="space-y-12">
      {/* Hackathons Showcase */}
      <section aria-labelledby="hackathons-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-dark">
              Hackathons &amp; Build Sprints
            </p>
            <h2 id="hackathons-heading" className="mt-1 font-display text-3xl font-bold text-burgundy-deep">
              Hackathons
            </h2>
          </div>
          <span className="font-mono text-[11px] text-ink-subtle">src/data/communities.ts</span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {HACKATHONS.map((hack) => (
            <EditorialCard
              key={hack.id}
              accent="burgundy"
              interactive
              className="flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="gold" className="font-mono text-[10px]">
                    <Trophy className="h-3 w-3" aria-hidden="true" />
                    {hack.organizer}
                  </Badge>
                  {hack.date && (
                    <Badge variant="outline" className="font-mono text-[10px]">
                      {hack.date}
                    </Badge>
                  )}
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-burgundy-deep">{hack.name}</h3>
                {hack.projectBuilt && (
                  <p className="mt-1 text-xs font-medium text-dusty-rose-dark">
                    Project: {hack.projectBuilt}
                  </p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{hack.summary}</p>

                {hack.highlights && hack.highlights.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-xs leading-relaxed text-ink-subtle">
                    {hack.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                {hack.imageUrl && (
                  <img
                    src={hack.imageUrl}
                    alt={hack.name}
                    loading="lazy"
                    className="mt-4 w-full rounded-xl border border-gold/40 object-cover"
                  />
                )}

                {hack.videoUrl && (
                  <video
                    src={hack.videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="mt-4 w-full rounded-xl border border-gold/40 bg-black"
                  />
                )}
              </div>

              {hack.linkUrl && (
                <div className="mt-5 border-t border-gold/30 pt-4">
                  <a
                    href={hack.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-burgundy px-4 py-1.5 text-xs font-semibold text-ivory transition-colors hover:bg-burgundy-deep"
                  >
                    <span>View Hackathon Details</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </EditorialCard>
          ))}
        </div>
      </section>
      {/* Communities Showcase */}
      <section aria-labelledby="communities-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-dark">
              Communities &amp; Ecosystems
            </p>
            <h2 id="communities-heading" className="mt-1 font-display text-3xl font-bold text-burgundy-deep">
              Communities I&apos;m Part Of
            </h2>
          </div>
          <span className="font-mono text-[11px] text-ink-subtle">src/data/communities.ts</span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COMMUNITIES.map((community) => (
            <EditorialCard
              key={community.id}
              accent={community.isEditablePlaceholder ? 'blush' : 'burgundy'}
              interactive
              className="flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="gold" className="font-mono text-[10px]">
                    {community.category}
                  </Badge>
                  <Badge variant={community.isEditablePlaceholder ? 'outline' : 'blush'} className="font-mono text-[10px]">
                    {community.isEditablePlaceholder ? 'Editable Slot' : community.role}
                  </Badge>
                </div>

                <div className="mt-4 flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/60 bg-cream text-burgundy">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-burgundy-deep">{community.name}</h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{community.summary}</p>

                {community.highlights && community.highlights.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-xs leading-relaxed text-ink-subtle">
                    {community.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>

              {community.profileUrl && (
                <div className="mt-5 border-t border-gold/30 pt-4">
                  <a
                    href={community.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-burgundy px-4 py-1.5 text-xs font-semibold text-ivory transition-colors hover:bg-burgundy-deep"
                  >
                    <span>View Community Profile</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </EditorialCard>
          ))}
        </div>
      </section>

      {/* Certificates Vault */}
      <section aria-labelledby="certificates-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-dark">
              Expandable Credential Archive
            </p>
            <h2 id="certificates-heading" className="mt-1 font-display text-3xl font-bold text-burgundy-deep">
              Certificates Vault
            </h2>
          </div>
          <span className="font-mono text-[11px] text-ink-subtle">src/data/certifications.ts</span>
        </div>

        <PlaceholderNotice
          title="Add Unlimited Certificates"
          message="Add as many certificates as you like across Digital Marketing, Salesforce Trailblazer, Virtual Events, and Software Engineering—each card supports a category, optional image/video, credential ID, and verification link."
          fileHint="src/data/certifications.ts"
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <EditorialCard
              key={cert.id}
              accent={cert.isEditablePlaceholder ? 'blush' : 'gold'}
              interactive
              className="flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="gold" className="font-mono text-[10px]">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {cert.issueDate}
                    </Badge>
                    {cert.category && (
                      <Badge variant="blush" className="font-mono text-[10px]">
                        {cert.category}
                      </Badge>
                    )}
                  </div>
                  {cert.isEditablePlaceholder ? (
                    <Badge variant="outline" className="font-mono text-[10px]">
                      Editable Template
                    </Badge>
                  ) : (
                    <Badge variant="blush" className="font-mono text-[10px]">
                      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                      Verified Credential
                    </Badge>
                  )}
                </div>

                <div className="mt-4 flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/60 bg-cream text-burgundy">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-burgundy-deep">{cert.name}</h3>
                    <p className="mt-0.5 text-sm font-medium text-dusty-rose-dark">Issued by {cert.issuer}</p>
                  </div>
                </div>

                {cert.imageUrl && (
                  <img
                    src={cert.imageUrl}
                    alt={cert.name}
                    loading="lazy"
                    className="mt-4 w-full rounded-xl border border-gold/40 object-cover"
                  />
                )}

                {cert.videoUrl && (
                  <video
                    src={cert.videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="mt-4 w-full rounded-xl border border-gold/40 bg-black"
                  />
                )}

                {cert.summary && (
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">{cert.summary}</p>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gold/30 pt-4">
                {cert.credentialId ? (
                  <span className="font-mono text-[11px] text-ink-subtle">ID: {cert.credentialId}</span>
                ) : (
                  <span />
                )}

                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-burgundy px-4 py-1.5 text-xs font-semibold text-ivory transition-colors hover:bg-burgundy-deep"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-ink-subtle">Add verificationUrl to enable link</span>
                )}
              </div>
            </EditorialCard>
          ))}
        </div>
      </section>

      {/* Events & Community Goodies Showcase */}
      <section aria-labelledby="goodies-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-dark">
              Community Swag &amp; Event Keepsakes
            </p>
            <h2 id="goodies-heading" className="mt-1 font-display text-3xl font-bold text-burgundy-deep">
              Event Goodies Showcase
            </h2>
          </div>
          <span className="font-mono text-[11px] text-ink-subtle">src/data/communities.ts</span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {EVENT_GOODIES.map((goodie) => (
            <EditorialCard
              key={goodie.id}
              accent="gold"
              interactive
              className="flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="gold" className="font-mono text-[10px]">
                    <Gift className="h-3 w-3" aria-hidden="true" />
                    {goodie.eventOrCommunity}
                  </Badge>
                  {goodie.receivedDate && (
                    <Badge variant="outline" className="font-mono text-[10px]">
                      {goodie.receivedDate}
                    </Badge>
                  )}
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-burgundy-deep">{goodie.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{goodie.description}</p>

                {goodie.imageUrl && (
                  <img
                    src={goodie.imageUrl}
                    alt={goodie.title}
                    loading="lazy"
                    className="mt-4 w-full rounded-xl border border-gold/40 object-cover"
                  />
                )}

                {goodie.videoUrl && (
                  <video
                    src={goodie.videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="mt-4 w-full rounded-xl border border-gold/40 bg-black"
                  />
                )}
              </div>
            </EditorialCard>
          ))}
        </div>
      </section>
    </div>
  );
}
