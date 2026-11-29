import React from 'react';
import {
  Atom,
  BookOpen,
  Box,
  Braces,
  Code2,
  Coffee,
  Compass,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Layout,
  Palette,
  PenTool,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
  Users,
  Webhook,
  Zap,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Atom,
  BookOpen,
  Box,
  Braces,
  Code2,
  Coffee,
  Compass,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Layout,
  Palette,
  PenTool,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
  Users,
  Webhook,
  Zap,
};

export const SKILL_ICON_NAMES = Object.keys(ICON_MAP);

export const SkillIcon: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'w-5 h-5',
}) => {
  const Icon = ICON_MAP[name] || Code2;
  return <Icon className={className} aria-hidden="true" />;
};
