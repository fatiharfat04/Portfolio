export type SkillCategory =
  | 'Programming Languages'
  | 'Frontend Development'
  | 'Backend Development'
  | 'Tools & Technologies'
  | 'Other Skills';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Proficient';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  icon: string;
  level?: SkillLevel;
}

export type ProjectCategory =
  | 'Web Development'
  | 'UI/UX'
  | 'Mobile App'
  | 'Other';

export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  techStack: string[];
  category: ProjectCategory;
  thumbnail: string;
  year: string;
  githubUrl: string;
  liveUrl: string;
}

export type TimelineType = 'experience' | 'education';

export interface TimelineItem {
  id: string;
  type: TimelineType;
  roleOrMajor: string;
  organization: string;
  period: string;
  description: string;
}

export interface CertificateItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  image: string;
  credentialUrl?: string;
}

export interface StatHighlight {
  id: string;
  value: string;
  label: string;
}

export interface PersonalInfo {
  name: string;
  heroGreeting: string;
  heroSubtitle: string;
  heroDescription: string;
  heroSketchNote: string;
  heroImage: string;
  location: string;
  availability: string;
  stats: StatHighlight[];
  footerNote: string;
}

export interface AboutInfo {
  profileImage: string;
  headline: string;
  bio: string[];
  university: string;
  degree: string;
  studyPeriod: string;
  gpa: string;
  interests: string[];
  funFacts: string[];
}

export interface SocialLinks {
  email: string;
  github: string;
  linkedin: string;
  instagram: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  about: AboutInfo;
  skills: SkillItem[];
  projects: ProjectItem[];
  timeline: TimelineItem[];
  certificates: CertificateItem[];
  socials: SocialLinks;
}
