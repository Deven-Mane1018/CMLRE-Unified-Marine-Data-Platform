
import type { NavItem } from './types';
import { LayoutDashboard, Waves, Fish, Dna, Database } from 'lucide-react';

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'oceanography', label: 'Oceanography', icon: Waves },
  { id: 'fisheries', label: 'Fisheries', icon: Fish },
  { id: 'molecular', label: 'Molecular Data', icon: Dna },
  { id: 'database', label: 'Database', icon: Database },
];