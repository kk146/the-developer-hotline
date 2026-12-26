import {
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { usePortfolioContent } from '@/context/PortfolioContentProvider';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'programming-languages': Code2,
  'frontend-development': Layout,
  'backend-development': Server,
  databases: Database,
  'cs-fundamentals': Cpu,
  'cloud-devops': Cloud,
  'developer-tools': Wrench,
  'ai-emerging-tech': Brain,
};

export function SkillsSection() {
  const { content } = usePortfolioContent();
  const SKILL_CATEGORIES = content.skills;
  return (
    <div className="space-y-8">
      <PlaceholderNotice
        title="Honest Skill Inventory (No Fabricated Percentages)"
        message="Skills are organized clearly by engineering discipline rather than arbitrary progress bars. Add, edit, or refine any skill as your stack evolves."
        fileHint="src/data/skills.ts"
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {SKILL_CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICONS[category.id] ?? Code2;
          return (
            <EditorialCard key={category.id} interactive className="p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/60 bg-cream text-burgundy">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-2xl font-bold text-burgundy-deep">
                    {category.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-ink-subtle">
                    {category.description}
                  </p>
                </div>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-gold/50 bg-cream/85 px-3 py-1.5 font-mono text-xs font-medium text-burgundy-deep"
                  >
                    {skill}
                  </li>
                ))}
              </ul>

              {category.focusNote && (
                <p className="mt-4 border-t border-gold/30 pt-3 text-xs italic text-ink-subtle">
                  Note: {category.focusNote}
                </p>
              )}
            </EditorialCard>
          );
        })}
      </div>
    </div>
  );
}
