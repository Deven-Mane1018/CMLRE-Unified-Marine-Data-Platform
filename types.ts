// Fix: Import `ComponentType` from 'react' to resolve "Cannot find namespace 'React'" error.
import type { ComponentType } from 'react';

export type ViewType = 'dashboard' | 'oceanography' | 'fisheries' | 'molecular' | 'database';

export interface NavItem {
  id: ViewType;
  label: string;
  icon: ComponentType<{ className?: string }>;
}