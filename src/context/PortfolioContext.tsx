import React, { createContext, useContext, useEffect, useState } from 'react';
import { defaultPortfolioData } from '../data/portfolioData';
import {
  AboutInfo,
  CertificateItem,
  PersonalInfo,
  PortfolioData,
  ProjectItem,
  SkillItem,
  SocialLinks,
  TimelineItem,
} from '../types/portfolio';

const STORAGE_KEY = 'sketchbook_portfolio_data_v3';

interface PortfolioContextValue {
  data: PortfolioData;
  updatePersonal: (patch: Partial<PersonalInfo>) => void;
  updateAbout: (patch: Partial<AboutInfo>) => void;
  updateSocials: (patch: Partial<SocialLinks>) => void;
  addSkill: (skill: Omit<SkillItem, 'id'>) => void;
  updateSkill: (id: string, patch: Partial<SkillItem>) => void;
  deleteSkill: (id: string) => void;
  addProject: (project: Omit<ProjectItem, 'id'>) => void;
  updateProject: (id: string, patch: Partial<ProjectItem>) => void;
  deleteProject: (id: string) => void;
  addTimelineItem: (item: Omit<TimelineItem, 'id'>) => void;
  updateTimelineItem: (id: string, patch: Partial<TimelineItem>) => void;
  deleteTimelineItem: (id: string) => void;
  addCertificate: (cert: Omit<CertificateItem, 'id'>) => void;
  updateCertificate: (id: string, patch: Partial<CertificateItem>) => void;
  deleteCertificate: (id: string) => void;
  importData: (rawJson: string) => { ok: boolean; error?: string };
  resetToDefaults: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<PortfolioData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<PortfolioData>;
        return {
          ...defaultPortfolioData,
          ...parsed,
          personal: { ...defaultPortfolioData.personal, ...(parsed.personal || {}) },
          about: { ...defaultPortfolioData.about, ...(parsed.about || {}) },
          socials: { ...defaultPortfolioData.socials, ...(parsed.socials || {}) },
          skills: Array.isArray(parsed.skills) ? parsed.skills : defaultPortfolioData.skills,
          projects: Array.isArray(parsed.projects) ? parsed.projects : defaultPortfolioData.projects,
          timeline: Array.isArray(parsed.timeline) ? parsed.timeline : defaultPortfolioData.timeline,
          certificates: Array.isArray(parsed.certificates)
            ? parsed.certificates
            : defaultPortfolioData.certificates,
        };
      }
    } catch {
      // Fallback safely to default data if storage is corrupted or unavailable
    }
    return defaultPortfolioData;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [data]);

  const updatePersonal = (patch: Partial<PersonalInfo>) => {
    setData((prev) => ({
      ...prev,
      personal: { ...prev.personal, ...patch },
    }));
  };

  const updateAbout = (patch: Partial<AboutInfo>) => {
    setData((prev) => ({
      ...prev,
      about: { ...prev.about, ...patch },
    }));
  };

  const updateSocials = (patch: Partial<SocialLinks>) => {
    setData((prev) => ({
      ...prev,
      socials: { ...prev.socials, ...patch },
    }));
  };

  const addSkill = (skill: Omit<SkillItem, 'id'>) => {
    setData((prev) => ({
      ...prev,
      skills: [...prev.skills, { ...skill, id: createId('sk') }],
    }));
  };

  const updateSkill = (id: string, patch: Partial<SkillItem>) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const deleteSkill = (id: string) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  };

  const addProject = (project: Omit<ProjectItem, 'id'>) => {
    setData((prev) => ({
      ...prev,
      projects: [{ ...project, id: createId('proj') }, ...prev.projects],
    }));
  };

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const deleteProject = (id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const addTimelineItem = (item: Omit<TimelineItem, 'id'>) => {
    setData((prev) => ({
      ...prev,
      timeline: [{ ...item, id: createId('tl') }, ...prev.timeline],
    }));
  };

  const updateTimelineItem = (id: string, patch: Partial<TimelineItem>) => {
    setData((prev) => ({
      ...prev,
      timeline: prev.timeline.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    }));
  };

  const deleteTimelineItem = (id: string) => {
    setData((prev) => ({
      ...prev,
      timeline: prev.timeline.filter((t) => t.id !== id),
    }));
  };

  const addCertificate = (cert: Omit<CertificateItem, 'id'>) => {
    setData((prev) => ({
      ...prev,
      certificates: [{ ...cert, id: createId('cert') }, ...prev.certificates],
    }));
  };

  const updateCertificate = (id: string, patch: Partial<CertificateItem>) => {
    setData((prev) => ({
      ...prev,
      certificates: prev.certificates.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  };

  const deleteCertificate = (id: string) => {
    setData((prev) => ({
      ...prev,
      certificates: prev.certificates.filter((c) => c.id !== id),
    }));
  };

  const importData = (rawJson: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<PortfolioData>;
      if (!parsed || typeof parsed !== 'object' || !parsed.personal || !parsed.projects) {
        return { ok: false, error: 'JSON must include personal and projects sections.' };
      }
      setData({
        ...defaultPortfolioData,
        ...parsed,
        personal: { ...defaultPortfolioData.personal, ...parsed.personal },
        about: { ...defaultPortfolioData.about, ...(parsed.about || {}) },
        socials: { ...defaultPortfolioData.socials, ...(parsed.socials || {}) },
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Invalid JSON format. Please check your syntax.' };
    }
  };

  const resetToDefaults = () => {
    setData(defaultPortfolioData);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        data,
        updatePersonal,
        updateAbout,
        updateSocials,
        addSkill,
        updateSkill,
        deleteSkill,
        addProject,
        updateProject,
        deleteProject,
        addTimelineItem,
        updateTimelineItem,
        deleteTimelineItem,
        addCertificate,
        updateCertificate,
        deleteCertificate,
        importData,
        resetToDefaults,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
}
