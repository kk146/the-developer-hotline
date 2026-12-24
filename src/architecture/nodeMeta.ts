import {
  Cloud,
  Cpu,
  Database,
  FlaskConical,
  Globe,
  Monitor,
  Server,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import type { ArchitectureNodeType, ImplementationStage } from '@/types/architecture';

export const NODE_TYPE_META: Record<
  ArchitectureNodeType,
  { label: string; icon: LucideIcon }
> = {
  frontend: { label: 'Frontend', icon: Monitor },
  backend: { label: 'Backend', icon: Server },
  'api-layer': { label: 'API Layer', icon: Cpu },
  database: { label: 'Database', icon: Database },
  authentication: { label: 'Authentication', icon: ShieldCheck },
  'external-services': { label: 'External Services', icon: Globe },
  testing: { label: 'Testing', icon: FlaskConical },
  deployment: { label: 'Deployment', icon: Cloud },
};

export const STAGE_BADGE_LABELS: Record<ImplementationStage, string> = {
  implemented: 'Implemented',
  'in-progress': 'In Progress',
  planned: 'Planned',
};
