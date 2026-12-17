export type Language = 'id' | 'en';

export interface LocalizedText {
  readonly id: string;
  readonly en: string;
}

export type ProjectCategoryKey = 'all' | 'community' | 'business' | 'personal';

export type IconName =
  | 'arrow-right'
  | 'arrow-up-right'
  | 'award'
  | 'bot'
  | 'briefcase'
  | 'check'
  | 'chevron-left'
  | 'code'
  | 'copy'
  | 'download'
  | 'globe'
  | 'graduation-cap'
  | 'layout'
  | 'mail'
  | 'megaphone'
  | 'menu'
  | 'message-square'
  | 'moon'
  | 'palette'
  | 'shield'
  | 'sun'
  | 'users'
  | 'x';

export interface ProfileData {
  readonly fullName: string;
  readonly creativeAlias: string;
  readonly roleTitle: LocalizedText;
  readonly headline: LocalizedText;
  readonly heroTagline: LocalizedText;
  readonly heroSummary: LocalizedText;
  readonly aboutParagraphs: readonly LocalizedText[];
  readonly locationLabel: LocalizedText;
  readonly availabilityLabel: LocalizedText;
  readonly profileImage: {
    readonly src: string;
    readonly alt: LocalizedText;
    readonly isPlaceholder: boolean;
  };
  readonly cv: {
    readonly available: boolean;
    readonly filePath: string;
    readonly label: LocalizedText;
    readonly unavailableNote: LocalizedText;
  };
  readonly footerQuote: LocalizedText;
  readonly siteMeta: {
    readonly defaultTitle: LocalizedText;
    readonly defaultDescription: LocalizedText;
    readonly ogImagePath: string;
  };
}

export interface ProjectItem {
  readonly slug: string;
  readonly indexLabel: string;
  readonly title: string;
  readonly categoryKey: Exclude<ProjectCategoryKey, 'all'>;
  readonly categoryLabel: LocalizedText;
  readonly yearLabel: string;
  readonly roleLabel: LocalizedText;
  readonly projectTypeLabel: LocalizedText;
  readonly liveUrl: string;
  readonly previewImage: {
    readonly src: string;
    readonly alt: LocalizedText;
    readonly isPlaceholder: boolean;
  };
  readonly shortDescription: LocalizedText;
  readonly overview: LocalizedText;
  readonly objectives: readonly LocalizedText[];
  readonly features: readonly LocalizedText[];
  readonly contributions: readonly LocalizedText[];
  readonly technologies: {
    readonly confirmed: readonly LocalizedText[];
    readonly editableNote: LocalizedText;
  };
  readonly credibilityNote?: LocalizedText;
}

export interface SkillGroup {
  readonly id: string;
  readonly icon: IconName;
  readonly title: LocalizedText;
  readonly items: readonly LocalizedText[];
}

export interface ExperienceItem {
  readonly id: string;
  readonly role: LocalizedText;
  readonly organizationType: LocalizedText;
  readonly period: LocalizedText;
  readonly summary: LocalizedText;
  readonly responsibilities: readonly LocalizedText[];
  readonly note: LocalizedText;
}

export interface EducationItem {
  readonly id: string;
  readonly isPlaceholder: boolean;
  readonly institution: LocalizedText;
  readonly degree: LocalizedText;
  readonly major: LocalizedText;
  readonly startYear: string;
  readonly graduationYear: string;
  readonly description: LocalizedText;
}

export interface CertificateItem {
  readonly id: string;
  readonly isPlaceholder: boolean;
  readonly title: LocalizedText;
  readonly issuer: LocalizedText;
  readonly issueDate: LocalizedText;
  readonly imageSrc?: string;
  readonly verificationUrl?: string;
}

export interface ContactChannel {
  readonly id: string;
  readonly icon: IconName;
  readonly label: string;
  readonly value: string;
  readonly href?: string;
  readonly isPlaceholder: boolean;
  readonly note: LocalizedText;
}
