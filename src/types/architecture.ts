export type ArchitectureNodeType =
  | 'frontend'
  | 'backend'
  | 'api-layer'
  | 'database'
  | 'authentication'
  | 'external-services'
  | 'testing'
  | 'deployment';

export type ArchitectureLayer =
  | 'client'
  | 'edge'
  | 'application'
  | 'data'
  | 'ops';

export type ImplementationStage = 'implemented' | 'in-progress' | 'planned';

export interface ArchitectureNode {
  id: string;
  type: ArchitectureNodeType;
  label: string;
  layer: ArchitectureLayer;
  technology: string[];
  summary: string;
  purpose: string;
  howItWorks: string;
  communicatesWith: string[];
  engineeringDecisions: string[];
  status?: ImplementationStage;
}

export interface ArchitectureConnection {
  from: string;
  to: string;
  label?: string;
  protocol?: string;
}

export interface ProjectArchitectureConfig {
  overview?: string;
  nodes: ArchitectureNode[];
  connections: ArchitectureConnection[];
}
