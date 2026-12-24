import { useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Briefcase,
  Download,
  ExternalLink,
  FolderKanban,
  Gift,
  GraduationCap,
  Image as ImageIcon,
  Plus,
  RotateCcw,
  Trash2,
  Trophy,
  Upload,
  User,
  Users,
  Video,
  Wrench,
  FileText,
} from 'lucide-react';
import { PageTransition } from '@/components/layout/PageTransition';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { Badge } from '@/components/ui/Badge';
import {
  usePortfolioContent,
  type PortfolioContent,
} from '@/context/PortfolioContentProvider';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { ProjectStatusType } from '@/types/project';

type TabId =
  | 'certifications'
  | 'hackathons'
  | 'communities'
  | 'goodies'
  | 'projects'
  | 'about'
  | 'skills'
  | 'experience'
  | 'education'
  | 'links';

const TABS: { id: TabId; label: string; icon: typeof Award; previewRoute: string }[] = [
  { id: 'certifications', label: 'Certificates', icon: Award, previewRoute: '/certifications' },
  { id: 'hackathons', label: 'Hackathons', icon: Trophy, previewRoute: '/certifications' },
  { id: 'communities', label: 'Communities', icon: Users, previewRoute: '/certifications' },
  { id: 'goodies', label: 'Event Goodies', icon: Gift, previewRoute: '/certifications' },
  { id: 'projects', label: 'Projects', icon: FolderKanban, previewRoute: '/projects' },
  { id: 'about', label: 'About Me', icon: User, previewRoute: '/about' },
  { id: 'skills', label: 'Skills', icon: Wrench, previewRoute: '/skills' },
  { id: 'experience', label: 'Experience', icon: Briefcase, previewRoute: '/experience' },
  { id: 'education', label: 'Education', icon: GraduationCap, previewRoute: '/education' },
  { id: 'links', label: 'Resume / GitHub / Contact', icon: FileText, previewRoute: '/contact' },
];

const inputCls =
  'mt-1 w-full rounded-xl border border-gold/55 bg-white/90 px-3 py-2 text-sm text-ink focus-visible:outline-2 focus-visible:outline-burgundy';
const labelCls = 'block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted';

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function readFileAsDataUrl(file: File, onLoad: (url: string) => void) {
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') onLoad(reader.result);
  };
  reader.readAsDataURL(file);
}

function MediaField({
  label,
  value,
  accept,
  kind,
  placeholder,
  onChange,
}: {
  label: string;
  value?: string;
  accept: string;
  kind: 'image' | 'video';
  placeholder: string;
  onChange: (val: string) => void;
}) {
  const Icon = kind === 'image' ? ImageIcon : Video;
  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    readFileAsDataUrl(file, onChange);
    e.target.value = '';
  };

  return (
    <div className="space-y-1.5">
      <span className={labelCls}>{label}</span>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${inputCls} mt-0 flex-1`}
        />
        <label className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-gold/65 bg-cream px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-burgundy transition-colors hover:bg-blush/50">
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Upload {kind}</span>
          <input type="file" accept={accept} onChange={onFile} className="sr-only" />
        </label>
      </div>
      {value && kind === 'image' && (
        <img
          src={value}
          alt={label}
          className="mt-1.5 max-h-36 rounded-lg border border-gold/40 object-cover"
        />
      )}
      {value && kind === 'video' && (
        <video
          src={value}
          controls
          playsInline
          preload="metadata"
          className="mt-1.5 max-h-40 rounded-lg border border-gold/40 bg-black"
        />
      )}
    </div>
  );
}

export function DashboardPage() {
  useDocumentTitle('Portfolio Studio Dashboard');
  const { content, updateSection, replaceAll, resetDefaults, storageWarning } = usePortfolioContent();
  const [activeTab, setActiveTab] = useState<TabId>('certifications');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  const activeTabMeta = TABS.find((t) => t.id === activeTab)!;

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'developer-hotline-content-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported portfolio content backup (.json).');
  };

  const importBackup = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as PortfolioContent;
        if (parsed && Array.isArray(parsed.projects) && Array.isArray(parsed.certifications)) {
          replaceAll(parsed);
          showToast('Imported backup — all 3D rooms updated!');
        } else {
          showToast('Invalid backup file format.');
        }
      } catch {
        showToast('Could not read JSON backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <PageTransition className="space-y-6">
      {/* Header */}
      <EditorialCard accent="burgundy" className="p-6 sm:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Badge variant="gold" className="font-mono text-[10px] uppercase tracking-[0.2em]">
              Private Studio · Local Only (Kokila &amp; Antigravity)
            </Badge>
            <h1 className="mt-2 font-display text-3xl font-bold text-burgundy-deep sm:text-4xl">
              Kokila&apos;s Private Portfolio Studio
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-ink-muted">
              This dashboard only exists locally on your computer and is completely excluded from the public
              LinkedIn deployment. No public visitor can ever see or access it.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={activeTabMeta.previewRoute}
              className="inline-flex items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-xs font-semibold text-ivory transition-colors hover:bg-burgundy-deep"
            >
              <span>View in 3D Room</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={exportBackup}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gold/70 bg-cream px-3.5 py-2 text-xs font-medium text-burgundy-deep hover:bg-blush/50"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export JSON</span>
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gold/70 bg-cream px-3.5 py-2 text-xs font-medium text-burgundy-deep hover:bg-blush/50">
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Import JSON</span>
              <input type="file" accept="application/json" onChange={importBackup} className="sr-only" />
            </label>
            <button
              type="button"
              onClick={() => {
                resetDefaults();
                showToast('Reset portfolio content to default files.');
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-dusty-rose/60 bg-white px-3.5 py-2 text-xs font-medium text-ink-muted hover:text-burgundy"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {storageWarning && (
          <p className="mt-4 rounded-xl border border-amber-700/40 bg-amber-50 px-4 py-2.5 text-xs text-amber-950">
            {storageWarning}
          </p>
        )}
        {toast && (
          <p
            role="status"
            className="mt-4 rounded-xl border border-gold/60 bg-cream px-4 py-2 text-xs font-medium text-burgundy-deep"
          >
            {toast}
          </p>
        )}
      </EditorialCard>

      {/* Main Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Tabs */}
        <nav aria-label="Dashboard sections" className="lg:col-span-3">
          <div className="flex flex-row gap-1.5 overflow-x-auto rounded-2xl border border-gold/45 bg-white/80 p-2 lg:flex-col">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-burgundy text-ivory shadow-xs'
                      : 'text-ink-muted hover:bg-blush-soft hover:text-burgundy-deep'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Active Editor */}
        <div className="space-y-5 lg:col-span-9">
          {/* 1. CERTIFICATES */}
          {activeTab === 'certifications' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-bold text-burgundy-deep">
                  Certificates ({content.certifications.length})
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    updateSection('certifications', [
                      {
                        id: makeId('cert'),
                        name: 'New Certificate',
                        issuer: 'Issuing Organization',
                        issueDate: '2026',
                        category: 'Digital Marketing',
                        summary: '',
                        isEditablePlaceholder: false,
                      },
                      ...content.certifications,
                    ]);
                    showToast('Added new certificate card.');
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-xs font-semibold text-ivory hover:bg-burgundy-deep"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Certificate</span>
                </button>
              </div>

              {content.certifications.map((cert, idx) => {
                const patch = (partial: Partial<typeof cert>) => {
                  const next = content.certifications.map((c, i) =>
                    i === idx ? { ...c, ...partial, isEditablePlaceholder: false } : c,
                  );
                  updateSection('certifications', next);
                };
                return (
                  <EditorialCard key={cert.id} accent="gold" className="space-y-4 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-burgundy">
                        Certificate #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateSection(
                            'certifications',
                            content.certifications.filter((_, i) => i !== idx),
                          )
                        }
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-300 px-3 py-1 text-xs text-burgundy hover:bg-blush/50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <label className={labelCls}>
                        Certificate Name
                        <input
                          value={cert.name}
                          onChange={(e) => patch({ name: e.target.value })}
                          className={inputCls}
                        />
                      </label>
                      <label className={labelCls}>
                        Category (e.g. Digital Marketing, Trailblazer, Events)
                        <input
                          value={cert.category ?? ''}
                          onChange={(e) => patch({ category: e.target.value })}
                          className={inputCls}
                        />
                      </label>
                      <label className={labelCls}>
                        Issuer
                        <input
                          value={cert.issuer}
                          onChange={(e) => patch({ issuer: e.target.value })}
                          className={inputCls}
                        />
                      </label>
                      <label className={labelCls}>
                        Issue Date
                        <input
                          value={cert.issueDate}
                          onChange={(e) => patch({ issueDate: e.target.value })}
                          className={inputCls}
                        />
                      </label>
                      <label className={labelCls}>
                        Credential ID (optional)
                        <input
                          value={cert.credentialId ?? ''}
                          onChange={(e) => patch({ credentialId: e.target.value })}
                          className={inputCls}
                        />
                      </label>
                      <label className={labelCls}>
                        Verification URL (optional)
                        <input
                          value={cert.verificationUrl ?? ''}
                          onChange={(e) => patch({ verificationUrl: e.target.value })}
                          placeholder="https://..."
                          className={inputCls}
                        />
                      </label>
                    </div>

                    <label className={labelCls}>
                      Summary / Notes
                      <textarea
                        rows={2}
                        value={cert.summary ?? ''}
                        onChange={(e) => patch({ summary: e.target.value })}
                        className={inputCls}
                      />
                    </label>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <MediaField
                        label="Certificate Image (Upload or URL)"
                        value={cert.imageUrl}
                        accept="image/*"
                        kind="image"
                        placeholder="/certificates/my-cert.jpg or https://..."
                        onChange={(val) => patch({ imageUrl: val || undefined })}
                      />
                      <MediaField
                        label="Certificate / Event Video (Upload or URL)"
                        value={cert.videoUrl}
                        accept="video/*"
                        kind="video"
                        placeholder="/certificates/clip.mp4 or https://..."
                        onChange={(val) => patch({ videoUrl: val || undefined })}
                      />
                    </div>
                  </EditorialCard>
                );
              })}
            </div>
          )}

          {/* 1B. HACKATHONS */}
          {activeTab === 'hackathons' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-bold text-burgundy-deep">
                  Hackathons ({content.hackathons.length})
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    updateSection('hackathons', [
                      {
                        id: makeId('hackathon'),
                        name: 'New Hackathon',
                        organizer: 'Organizer / Institution',
                        date: '2026',
                        role: 'Participant & Builder',
                        projectBuilt: '',
                        summary: '',
                        highlights: [],
                        isEditablePlaceholder: false,
                      },
                      ...content.hackathons,
                    ]);
                    showToast('Added new hackathon entry.');
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-xs font-semibold text-ivory hover:bg-burgundy-deep"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Hackathon</span>
                </button>
              </div>

              {content.hackathons.map((hack, idx) => {
                const patch = (partial: Partial<typeof hack>) => {
                  const next = content.hackathons.map((h, i) =>
                    i === idx ? { ...h, ...partial, isEditablePlaceholder: false } : h,
                  );
                  updateSection('hackathons', next);
                };
                return (
                  <EditorialCard key={hack.id} accent="burgundy" className="space-y-4 p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-burgundy">Hackathon #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateSection(
                            'hackathons',
                            content.hackathons.filter((_, i) => i !== idx),
                          )
                        }
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-300 px-3 py-1 text-xs text-burgundy hover:bg-blush/50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <label className={labelCls}>
                        Hackathon Name
                        <input value={hack.name} onChange={(e) => patch({ name: e.target.value })} className={inputCls} />
                      </label>
                      <label className={labelCls}>
                        Organizer (e.g. IIT Bombay / BharatGen)
                        <input
                          value={hack.organizer}
                          onChange={(e) => patch({ organizer: e.target.value })}
                          className={inputCls}
                        />
                      </label>
                      <label className={labelCls}>
                        Date
                        <input value={hack.date ?? ''} onChange={(e) => patch({ date: e.target.value })} className={inputCls} />
                      </label>
                      <label className={labelCls}>
                        Role
                        <input value={hack.role ?? ''} onChange={(e) => patch({ role: e.target.value })} className={inputCls} />
                      </label>
                      <label className={labelCls}>
                        Project Built (optional)
                        <input
                          value={hack.projectBuilt ?? ''}
                          onChange={(e) => patch({ projectBuilt: e.target.value })}
                          className={inputCls}
                        />
                      </label>
                      <label className={labelCls}>
                        Project / Event Link (optional)
                        <input
                          value={hack.linkUrl ?? ''}
                          onChange={(e) => patch({ linkUrl: e.target.value || undefined })}
                          placeholder="https://..."
                          className={inputCls}
                        />
                      </label>
                    </div>
                    <label className={labelCls}>
                      Summary
                      <textarea rows={2} value={hack.summary} onChange={(e) => patch({ summary: e.target.value })} className={inputCls} />
                    </label>
                    <label className={labelCls}>
                      Highlights (one per line)
                      <textarea
                        rows={3}
                        value={(hack.highlights ?? []).join('\n')}
                        onChange={(e) =>
                          patch({
                            highlights: e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className={inputCls}
                      />
                    </label>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <MediaField
                        label="Hackathon Photo / Certificate (Upload or URL)"
                        value={hack.imageUrl}
                        accept="image/*"
                        kind="image"
                        placeholder="/hackathons/iit-bombay.jpg"
                        onChange={(val) => patch({ imageUrl: val || undefined })}
                      />
                      <MediaField
                        label="Demo / Pitch Video (Upload or URL)"
                        value={hack.videoUrl}
                        accept="video/*"
                        kind="video"
                        placeholder="/hackathons/demo.mp4"
                        onChange={(val) => patch({ videoUrl: val || undefined })}
                      />
                    </div>
                  </EditorialCard>
                );
              })}
            </div>
          )}

          {/* 2. COMMUNITIES */}
          {activeTab === 'communities' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-bold text-burgundy-deep">
                  Communities ({content.communities.length})
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    updateSection('communities', [
                      {
                        id: makeId('community'),
                        name: 'New Community',
                        role: 'Community Member',
                        category: 'Tech Community',
                        summary: '',
                        highlights: [],
                        isEditablePlaceholder: false,
                      },
                      ...content.communities,
                    ]);
                    showToast('Added new community.');
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-xs font-semibold text-ivory hover:bg-burgundy-deep"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Community</span>
                </button>
              </div>

              {content.communities.map((com, idx) => {
                const patch = (partial: Partial<typeof com>) => {
                  const next = content.communities.map((c, i) =>
                    i === idx ? { ...c, ...partial, isEditablePlaceholder: false } : c,
                  );
                  updateSection('communities', next);
                };
                return (
                  <EditorialCard key={com.id} accent="burgundy" className="space-y-4 p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-burgundy">Community #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateSection(
                            'communities',
                            content.communities.filter((_, i) => i !== idx),
                          )
                        }
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-300 px-3 py-1 text-xs text-burgundy hover:bg-blush/50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <label className={labelCls}>
                        Community Name
                        <input value={com.name} onChange={(e) => patch({ name: e.target.value })} className={inputCls} />
                      </label>
                      <label className={labelCls}>
                        Your Role
                        <input value={com.role} onChange={(e) => patch({ role: e.target.value })} className={inputCls} />
                      </label>
                      <label className={labelCls}>
                        Category
                        <input value={com.category} onChange={(e) => patch({ category: e.target.value })} className={inputCls} />
                      </label>
                    </div>
                    <label className={labelCls}>
                      Description
                      <textarea rows={2} value={com.summary} onChange={(e) => patch({ summary: e.target.value })} className={inputCls} />
                    </label>
                    <label className={labelCls}>
                      Highlights (one per line)
                      <textarea
                        rows={3}
                        value={(com.highlights ?? []).join('\n')}
                        onChange={(e) =>
                          patch({
                            highlights: e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className={inputCls}
                      />
                    </label>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <label className={labelCls}>
                        Community Profile URL (optional)
                        <input
                          value={com.profileUrl ?? ''}
                          onChange={(e) => patch({ profileUrl: e.target.value || undefined })}
                          placeholder="https://..."
                          className={inputCls}
                        />
                      </label>
                      <MediaField
                        label="Community Badge / Photo (optional)"
                        value={com.imageUrl}
                        accept="image/*"
                        kind="image"
                        placeholder="/communities/gdg.jpg"
                        onChange={(val) => patch({ imageUrl: val || undefined })}
                      />
                    </div>
                  </EditorialCard>
                );
              })}
            </div>
          )}

          {/* 3. EVENT GOODIES */}
          {activeTab === 'goodies' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-bold text-burgundy-deep">
                  Event Goodies &amp; Swag ({content.eventGoodies.length})
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    updateSection('eventGoodies', [
                      {
                        id: makeId('goodie'),
                        title: 'New Event Goodie / Swag',
                        eventOrCommunity: 'GDG / Trailblazer Event',
                        receivedDate: '2026',
                        description: '',
                        isEditablePlaceholder: false,
                      },
                      ...content.eventGoodies,
                    ]);
                    showToast('Added new event goodie item.');
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-xs font-semibold text-ivory hover:bg-burgundy-deep"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Goodie</span>
                </button>
              </div>

              {content.eventGoodies.map((g, idx) => {
                const patch = (partial: Partial<typeof g>) => {
                  const next = content.eventGoodies.map((item, i) =>
                    i === idx ? { ...item, ...partial, isEditablePlaceholder: false } : item,
                  );
                  updateSection('eventGoodies', next);
                };
                return (
                  <EditorialCard key={g.id} accent="gold" className="space-y-4 p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-burgundy">Goodie #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateSection(
                            'eventGoodies',
                            content.eventGoodies.filter((_, i) => i !== idx),
                          )
                        }
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-300 px-3 py-1 text-xs text-burgundy hover:bg-blush/50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <label className={labelCls}>
                        Goodie Title
                        <input value={g.title} onChange={(e) => patch({ title: e.target.value })} className={inputCls} />
                      </label>
                      <label className={labelCls}>
                        Event or Community
                        <input
                          value={g.eventOrCommunity}
                          onChange={(e) => patch({ eventOrCommunity: e.target.value })}
                          className={inputCls}
                        />
                      </label>
                      <label className={labelCls}>
                        Date Received
                        <input
                          value={g.receivedDate ?? ''}
                          onChange={(e) => patch({ receivedDate: e.target.value })}
                          className={inputCls}
                        />
                      </label>
                    </div>
                    <label className={labelCls}>
                      Story / Description
                      <textarea
                        rows={2}
                        value={g.description}
                        onChange={(e) => patch({ description: e.target.value })}
                        className={inputCls}
                      />
                    </label>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <MediaField
                        label="Goodie Photo (Upload or URL)"
                        value={g.imageUrl}
                        accept="image/*"
                        kind="image"
                        placeholder="/goodies/swag-photo.jpg"
                        onChange={(val) => patch({ imageUrl: val || undefined })}
                      />
                      <MediaField
                        label="Unboxing / Event Video (Upload or URL)"
                        value={g.videoUrl}
                        accept="video/*"
                        kind="video"
                        placeholder="/goodies/unboxing.mp4"
                        onChange={(val) => patch({ videoUrl: val || undefined })}
                      />
                    </div>
                  </EditorialCard>
                );
              })}
            </div>
          )}

          {/* 4. PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl font-bold text-burgundy-deep">
                  Projects ({content.projects.length}) — Spawns 3D Folders Automatically
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    const num = String(content.projects.length + 1).padStart(3, '0');
                    const slug = `project-${num}-${Date.now().toString(36).slice(-3)}`;
                    updateSection('projects', [
                      ...content.projects,
                      {
                        id: slug,
                        slug,
                        projectNumber: `CASE #${num}`,
                        title: `New Project ${num}`,
                        shortDescription: 'Describe your project clearly here.',
                        category: 'Web Application',
                        technologies: ['React', 'TypeScript'],
                        projectStatus: 'in-development',
                        featured: true,
                      },
                    ]);
                    showToast(`Added CASE #${num} — open /projects to see its new 3D folder!`);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-xs font-semibold text-ivory hover:bg-burgundy-deep"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Project</span>
                </button>
              </div>

              {content.projects.map((proj, idx) => {
                const patch = (partial: Partial<typeof proj>) => {
                  const next = content.projects.map((p, i) => (i === idx ? { ...p, ...partial } : p));
                  updateSection('projects', next);
                };
                return (
                  <EditorialCard key={proj.id} accent="burgundy" className="space-y-4 p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-burgundy">
                        {proj.projectNumber ?? `CASE #00${idx + 1}`} · /projects/{proj.slug}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateSection(
                            'projects',
                            content.projects.filter((_, i) => i !== idx),
                          )
                        }
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-300 px-3 py-1 text-xs text-burgundy hover:bg-blush/50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <label className={labelCls}>
                        Title
                        <input value={proj.title} onChange={(e) => patch({ title: e.target.value })} className={inputCls} />
                      </label>
                      <label className={labelCls}>
                        Category
                        <input value={proj.category} onChange={(e) => patch({ category: e.target.value })} className={inputCls} />
                      </label>
                      <label className={labelCls}>
                        Status
                        <select
                          value={proj.projectStatus}
                          onChange={(e) => patch({ projectStatus: e.target.value as ProjectStatusType })}
                          className={inputCls}
                        >
                          <option value="concept">Concept</option>
                          <option value="in-design">In Design</option>
                          <option value="in-development">In Development</option>
                          <option value="mvp-complete">MVP Complete</option>
                          <option value="completed">Completed</option>
                          <option value="live">Live</option>
                        </select>
                      </label>
                    </div>

                    <label className={labelCls}>
                      Short Description
                      <textarea
                        rows={2}
                        value={proj.shortDescription}
                        onChange={(e) => patch({ shortDescription: e.target.value })}
                        className={inputCls}
                      />
                    </label>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <label className={labelCls}>
                        Technologies (comma-separated)
                        <input
                          value={proj.technologies.join(', ')}
                          onChange={(e) =>
                            patch({
                              technologies: e.target.value
                                .split(',')
                                .map((t) => t.trim())
                                .filter(Boolean),
                            })
                          }
                          className={inputCls}
                        />
                      </label>
                      <label className={labelCls}>
                        GitHub URL (optional)
                        <input
                          value={proj.githubUrl ?? ''}
                          onChange={(e) => patch({ githubUrl: e.target.value || undefined })}
                          placeholder="https://github.com/..."
                          className={inputCls}
                        />
                      </label>
                      <label className={labelCls}>
                        Live Demo URL (optional)
                        <input
                          value={proj.liveDemoUrl ?? ''}
                          onChange={(e) => patch({ liveDemoUrl: e.target.value || undefined })}
                          placeholder="https://..."
                          className={inputCls}
                        />
                      </label>
                    </div>

                    <MediaField
                      label="Project Screenshot (Upload or URL)"
                      value={proj.screenshots?.[0]?.src}
                      accept="image/*"
                      kind="image"
                      placeholder="/projects/screenshot.png"
                      onChange={(val) =>
                        patch({
                          screenshots: val ? [{ src: val, alt: `${proj.title} screenshot` }] : [],
                        })
                      }
                    />
                  </EditorialCard>
                );
              })}
            </div>
          )}

          {/* 5. ABOUT ME */}
          {activeTab === 'about' && (
            <EditorialCard accent="gold" className="space-y-4 p-6">
              <h2 className="font-display text-2xl font-bold text-burgundy-deep">About Me</h2>
              <label className={labelCls}>
                Headline
                <input
                  value={content.about.headline}
                  onChange={(e) => updateSection('about', { ...content.about, headline: e.target.value })}
                  className={inputCls}
                />
              </label>
              <label className={labelCls}>
                Introduction
                <textarea
                  rows={3}
                  value={content.about.introduction}
                  onChange={(e) => updateSection('about', { ...content.about, introduction: e.target.value })}
                  className={inputCls}
                />
              </label>
              <label className={labelCls}>
                Background
                <textarea
                  rows={3}
                  value={content.about.background}
                  onChange={(e) => updateSection('about', { ...content.about, background: e.target.value })}
                  className={inputCls}
                />
              </label>
              <label className={labelCls}>
                Transition / Learning Journey
                <textarea
                  rows={3}
                  value={content.about.learningJourney}
                  onChange={(e) => updateSection('about', { ...content.about, learningJourney: e.target.value })}
                  className={inputCls}
                />
              </label>
              <label className={labelCls}>
                Career Direction
                <textarea
                  rows={2}
                  value={content.about.careerGoals}
                  onChange={(e) => updateSection('about', { ...content.about, careerGoals: e.target.value })}
                  className={inputCls}
                />
              </label>
              <label className={labelCls}>
                Technical Interests (one per line)
                <textarea
                  rows={4}
                  value={content.about.technicalInterests.join('\n')}
                  onChange={(e) =>
                    updateSection('about', {
                      ...content.about,
                      technicalInterests: e.target.value
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className={inputCls}
                />
              </label>
            </EditorialCard>
          )}

          {/* 6. SKILLS */}
          {activeTab === 'skills' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-burgundy-deep">
                  Skill Categories ({content.skills.length})
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    updateSection('skills', [
                      ...content.skills,
                      {
                        id: makeId('skill'),
                        title: 'New Skill Category',
                        description: 'Category description',
                        skills: ['Skill 1', 'Skill 2'],
                      },
                    ])
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-xs font-semibold text-ivory hover:bg-burgundy-deep"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Category</span>
                </button>
              </div>
              {content.skills.map((cat, idx) => (
                <EditorialCard key={cat.id} accent="gold" className="space-y-3 p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-burgundy">Category #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateSection(
                          'skills',
                          content.skills.filter((_, i) => i !== idx),
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-300 px-3 py-1 text-xs text-burgundy"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <label className={labelCls}>
                      Title
                      <input
                        value={cat.title}
                        onChange={(e) =>
                          updateSection(
                            'skills',
                            content.skills.map((c, i) => (i === idx ? { ...c, title: e.target.value } : c)),
                          )
                        }
                        className={inputCls}
                      />
                    </label>
                    <label className={labelCls}>
                      Skills (comma-separated)
                      <input
                        value={cat.skills.join(', ')}
                        onChange={(e) =>
                          updateSection(
                            'skills',
                            content.skills.map((c, i) =>
                              i === idx
                                ? {
                                    ...c,
                                    skills: e.target.value
                                      .split(',')
                                      .map((s) => s.trim())
                                      .filter(Boolean),
                                  }
                                : c,
                            ),
                          )
                        }
                        className={inputCls}
                      />
                    </label>
                  </div>
                  <label className={labelCls}>
                    Description
                    <input
                      value={cat.description}
                      onChange={(e) =>
                        updateSection(
                          'skills',
                          content.skills.map((c, i) => (i === idx ? { ...c, description: e.target.value } : c)),
                        )
                      }
                      className={inputCls}
                    />
                  </label>
                </EditorialCard>
              ))}
            </div>
          )}

          {/* 7. EXPERIENCE */}
          {activeTab === 'experience' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-burgundy-deep">
                  Experience ({content.experience.length})
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    updateSection('experience', [
                      {
                        id: makeId('exp'),
                        role: 'Role Title',
                        organization: 'Organization Name',
                        period: '2025 — Present',
                        summary: '',
                        responsibilities: [],
                        isEditablePlaceholder: false,
                      },
                      ...content.experience,
                    ])
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-xs font-semibold text-ivory hover:bg-burgundy-deep"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Experience</span>
                </button>
              </div>
              {content.experience.map((exp, idx) => {
                const patch = (partial: Partial<typeof exp>) =>
                  updateSection(
                    'experience',
                    content.experience.map((e, i) =>
                      i === idx ? { ...e, ...partial, isEditablePlaceholder: false } : e,
                    ),
                  );
                return (
                  <EditorialCard key={exp.id} accent="gold" className="space-y-3 p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-burgundy">Role #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateSection(
                            'experience',
                            content.experience.filter((_, i) => i !== idx),
                          )
                        }
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-300 px-3 py-1 text-xs text-burgundy"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <label className={labelCls}>
                        Role
                        <input value={exp.role} onChange={(e) => patch({ role: e.target.value })} className={inputCls} />
                      </label>
                      <label className={labelCls}>
                        Organization
                        <input
                          value={exp.organization}
                          onChange={(e) => patch({ organization: e.target.value })}
                          className={inputCls}
                        />
                      </label>
                      <label className={labelCls}>
                        Period
                        <input value={exp.period} onChange={(e) => patch({ period: e.target.value })} className={inputCls} />
                      </label>
                    </div>
                    <label className={labelCls}>
                      Summary
                      <textarea rows={2} value={exp.summary} onChange={(e) => patch({ summary: e.target.value })} className={inputCls} />
                    </label>
                    <label className={labelCls}>
                      Responsibilities (one per line)
                      <textarea
                        rows={3}
                        value={exp.responsibilities.join('\n')}
                        onChange={(e) =>
                          patch({
                            responsibilities: e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className={inputCls}
                      />
                    </label>
                  </EditorialCard>
                );
              })}
            </div>
          )}

          {/* 8. EDUCATION */}
          {activeTab === 'education' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-burgundy-deep">
                  Education ({content.education.length})
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    updateSection('education', [
                      {
                        id: makeId('edu'),
                        program: 'Degree / Program Name',
                        institution: 'University / Institution',
                        period: 'Year — Year',
                        details: '',
                        coursework: [],
                        isEditablePlaceholder: false,
                      },
                      ...content.education,
                    ])
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-burgundy px-4 py-2 text-xs font-semibold text-ivory hover:bg-burgundy-deep"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Education</span>
                </button>
              </div>
              {content.education.map((edu, idx) => {
                const patch = (partial: Partial<typeof edu>) =>
                  updateSection(
                    'education',
                    content.education.map((e, i) =>
                      i === idx ? { ...e, ...partial, isEditablePlaceholder: false } : e,
                    ),
                  );
                return (
                  <EditorialCard key={edu.id} accent="gold" className="space-y-3 p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-burgundy">Education #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateSection(
                            'education',
                            content.education.filter((_, i) => i !== idx),
                          )
                        }
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-300 px-3 py-1 text-xs text-burgundy"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <label className={labelCls}>
                        Program / Degree
                        <input value={edu.program} onChange={(e) => patch({ program: e.target.value })} className={inputCls} />
                      </label>
                      <label className={labelCls}>
                        Institution
                        <input value={edu.institution} onChange={(e) => patch({ institution: e.target.value })} className={inputCls} />
                      </label>
                      <label className={labelCls}>
                        Period
                        <input value={edu.period} onChange={(e) => patch({ period: e.target.value })} className={inputCls} />
                      </label>
                    </div>
                    <label className={labelCls}>
                      Details
                      <textarea rows={2} value={edu.details ?? ''} onChange={(e) => patch({ details: e.target.value })} className={inputCls} />
                    </label>
                  </EditorialCard>
                );
              })}
            </div>
          )}

          {/* 9. RESUME / GITHUB / CONTACT */}
          {activeTab === 'links' && (
            <div className="space-y-5">
              <EditorialCard accent="gold" className="space-y-3 p-5">
                <h2 className="font-display text-2xl font-bold text-burgundy-deep">Resume PDF</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className={labelCls}>
                    File Name
                    <input
                      value={content.resume.fileName}
                      onChange={(e) =>
                        updateSection('resume', { ...content.resume, fileName: e.target.value, isPlaceholder: false })
                      }
                      className={inputCls}
                    />
                  </label>
                  <label className={labelCls}>
                    PDF URL or Path
                    <input
                      value={content.resume.pdfUrl}
                      onChange={(e) =>
                        updateSection('resume', { ...content.resume, pdfUrl: e.target.value, isPlaceholder: false })
                      }
                      className={inputCls}
                    />
                  </label>
                </div>
                <label className={labelCls}>
                  Summary
                  <textarea
                    rows={2}
                    value={content.resume.summary}
                    onChange={(e) =>
                      updateSection('resume', { ...content.resume, summary: e.target.value, isPlaceholder: false })
                    }
                    className={inputCls}
                  />
                </label>
              </EditorialCard>

              <EditorialCard accent="gold" className="space-y-3 p-5">
                <h2 className="font-display text-2xl font-bold text-burgundy-deep">GitHub Profile</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className={labelCls}>
                    GitHub Username
                    <input
                      value={content.github.username}
                      onChange={(e) =>
                        updateSection('github', { ...content.github, username: e.target.value, isPlaceholder: false })
                      }
                      className={inputCls}
                    />
                  </label>
                  <label className={labelCls}>
                    GitHub Profile URL
                    <input
                      value={content.github.profileUrl}
                      onChange={(e) =>
                        updateSection('github', { ...content.github, profileUrl: e.target.value, isPlaceholder: false })
                      }
                      className={inputCls}
                    />
                  </label>
                </div>
              </EditorialCard>

              <EditorialCard accent="gold" className="space-y-3 p-5">
                <h2 className="font-display text-2xl font-bold text-burgundy-deep">Contact Channels</h2>
                {content.contact.channels.map((ch, idx) => (
                  <div key={ch.id} className="grid grid-cols-1 gap-3 rounded-xl border border-gold/35 p-3 sm:grid-cols-3">
                    <label className={labelCls}>
                      Label
                      <input
                        value={ch.label}
                        onChange={(e) =>
                          updateSection('contact', {
                            ...content.contact,
                            channels: content.contact.channels.map((c, i) =>
                              i === idx ? { ...c, label: e.target.value, isPlaceholder: false } : c,
                            ),
                          })
                        }
                        className={inputCls}
                      />
                    </label>
                    <label className={labelCls}>
                      Display Value
                      <input
                        value={ch.value}
                        onChange={(e) =>
                          updateSection('contact', {
                            ...content.contact,
                            channels: content.contact.channels.map((c, i) =>
                              i === idx ? { ...c, value: e.target.value, isPlaceholder: false } : c,
                            ),
                          })
                        }
                        className={inputCls}
                      />
                    </label>
                    <label className={labelCls}>
                      Link (mailto: or https://)
                      <input
                        value={ch.href}
                        onChange={(e) =>
                          updateSection('contact', {
                            ...content.contact,
                            channels: content.contact.channels.map((c, i) =>
                              i === idx ? { ...c, href: e.target.value, isPlaceholder: false } : c,
                            ),
                          })
                        }
                        className={inputCls}
                      />
                    </label>
                  </div>
                ))}
              </EditorialCard>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
