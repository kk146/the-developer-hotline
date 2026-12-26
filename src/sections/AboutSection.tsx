import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Sparkles, Target, User } from 'lucide-react';
import { usePortfolioContent } from '@/context/PortfolioContentProvider';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { Badge } from '@/components/ui/Badge';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';

export function AboutSection() {
  const { content } = usePortfolioContent();
  const ABOUT_DATA = content.about;
  return (
    <div className="space-y-8">
      {ABOUT_DATA.isPlaceholderNotice && (
        <PlaceholderNotice
          title="Customizable Biography"
          message={ABOUT_DATA.isPlaceholderNotice}
          fileHint="src/data/about.ts"
        />
      )}

      {/* Editorial Opening Statement */}
      <EditorialCard accent="burgundy" className="overflow-hidden">
        <div className="pink-editorial-hero grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <Badge
              variant="gold"
              className="border-white/85 bg-white/80 font-mono text-[10px] uppercase tracking-widest text-rose-accent"
            >
              <User className="h-3 w-3" aria-hidden="true" />
              {ABOUT_DATA.ownerName}
            </Badge>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-burgundy-deep sm:text-4xl">
              {ABOUT_DATA.headline}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {ABOUT_DATA.introduction}
            </p>
          </div>

          <div className="rounded-3xl border border-white/85 bg-white/80 p-5 shadow-2xs backdrop-blur-sm lg:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-rose-accent">
              Current Focus
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink">
              {ABOUT_DATA.availabilityNote}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-accent to-burgundy px-4 py-2 text-xs font-semibold text-white transition-all hover:brightness-105"
              >
                <span>Inspect Case Files</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-pink-gloss/65 bg-blush-soft px-4 py-2 text-xs font-semibold text-burgundy-deep transition-colors hover:bg-blush"
              >
                <span>Contact</span>
              </Link>
            </div>
          </div>
        </div>
      </EditorialCard>

      {/* Background & Learning Journey */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <EditorialCard className="p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-dark">
            Background
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-burgundy-deep">
            My Journey into Engineering
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {ABOUT_DATA.background}
          </p>
        </EditorialCard>

        <EditorialCard className="p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-dark">
            Continuous Growth
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-burgundy-deep">
            Software Engineering Learning Path
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {ABOUT_DATA.learningJourney}
          </p>
        </EditorialCard>
      </div>

      {/* Technical Interests & Career Goals */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <EditorialCard className="p-6 lg:col-span-7">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-gold-dark" aria-hidden="true" />
            <h3 className="font-display text-2xl font-bold text-burgundy-deep">
              Technical Interests
            </h3>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {ABOUT_DATA.technicalInterests.map((interest) => (
              <Badge key={interest} variant="blush" className="px-3.5 py-1.5 text-xs">
                {interest}
              </Badge>
            ))}
          </div>
        </EditorialCard>

        <EditorialCard accent="blush" className="p-6 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-burgundy" aria-hidden="true" />
            <h3 className="font-display text-2xl font-bold text-burgundy-deep">
              Career Goals
            </h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink">
            {ABOUT_DATA.careerGoals}
          </p>
        </EditorialCard>
      </div>

      {/* Problem-Solving Approach */}
      <section aria-labelledby="problem-solving-heading" className="space-y-4">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-gold-dark" aria-hidden="true" />
          <h3
            id="problem-solving-heading"
            className="font-display text-3xl font-bold text-burgundy-deep"
          >
            How I Approach Problem Solving
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_DATA.problemSolvingApproach.map((item) => (
            <EditorialCard key={item.step} className="p-5">
              <span className="font-mono text-xs font-bold text-gold-dark">
                STEP {item.step}
              </span>
              <h4 className="mt-1.5 font-display text-xl font-bold text-burgundy-deep">
                {item.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </EditorialCard>
          ))}
        </div>
      </section>
    </div>
  );
}
