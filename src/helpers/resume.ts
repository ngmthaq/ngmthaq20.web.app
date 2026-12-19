import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';

import { db } from './firebase';

export type WorkExperience = {
  company: string;
  duration: string;
  position: string;
};

export type Award = {
  title: string;
  issuer: string;
  date: string;
};

export type Education = {
  school: string;
  duration: string;
  degree: string;
  descriptions: string[];
};

export type Project = {
  name: string;
  role: string;
  company: string;
  duration: string;
  description: string[];
  keyFeatures: string[];
  technologies: string[];
};

export type ResumeInfo = {
  jobTitle: string;
  gender: string;
  email: string;
  phone: string;
  name: string;
  englishName: string;
  github: string;
  linkedin: string;
  generalInformations: string[];
  workExperiences: WorkExperience[];
  awardsAndCertificates: Award[];
  educations: Education[];
  projects: Project[];
};

type Obj = Record<string, unknown>;

const isObject = (value: unknown): value is Obj =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const str = (value: unknown): string => {
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return '';
};

const strList = (value: unknown): string[] =>
  Array.isArray(value)
    ? value.filter(v => ['string', 'number', 'boolean'].includes(typeof v)).map(String)
    : [];

const objList = <T>(value: unknown, map: (o: Obj) => T): T[] =>
  Array.isArray(value) ? value.filter(isObject).map(map) : [];

export function emptyResume(): ResumeInfo {
  return {
    jobTitle: '',
    gender: '',
    email: '',
    phone: '',
    name: '',
    englishName: '',
    github: '',
    linkedin: '',
    generalInformations: [],
    workExperiences: [],
    awardsAndCertificates: [],
    educations: [],
    projects: [],
  };
}

export function normalizeResume(raw: unknown): ResumeInfo {
  if (!isObject(raw)) throw new Error('Resume JSON must be an object.');

  return {
    jobTitle: str(raw.jobTitle),
    gender: str(raw.gender),
    email: str(raw.email),
    phone: str(raw.phone),
    name: str(raw.name),
    englishName: str(raw.englishName),
    github: str(raw.github),
    linkedin: str(raw.linkedin),
    generalInformations: strList(raw.generalInformations),
    workExperiences: objList(raw.workExperiences, o => ({
      company: str(o.company),
      duration: str(o.duration),
      position: str(o.position),
    })),
    // Old data used the misspelled keys awardsAndcertificates and descrioptions.
    awardsAndCertificates: objList(raw.awardsAndCertificates ?? raw.awardsAndcertificates, o => ({
      title: str(o.title),
      issuer: str(o.issuer),
      date: str(o.date),
    })),
    educations: objList(raw.educations, o => ({
      school: str(o.school),
      duration: str(o.duration),
      degree: str(o.degree),
      descriptions: strList(o.descriptions ?? o.descrioptions),
    })),
    projects: objList(raw.projects, o => ({
      name: str(o.name),
      role: str(o.role),
      company: str(o.company),
      duration: str(o.duration),
      description: strList(o.description),
      keyFeatures: strList(o.keyFeatures),
      technologies: strList(o.technologies),
    })),
  };
}

// Years since the earliest start year in workExperiences, e.g. "2021 - 2022" -> 2021.
export function yearsOfExperience(info: ResumeInfo): number {
  const startYears = info.workExperiences
    .map(experience => Number(experience.duration.match(/\d{4}/)?.[0]))
    .filter(year => year > 0);
  if (startYears.length === 0) return 0;
  return new Date().getFullYear() - Math.min(...startYears);
}

// Replaces {years} in resume text with the computed years of experience.
export function fillYears(text: string, info: ResumeInfo): string {
  return text.replaceAll('{years}', String(yearsOfExperience(info)));
}

export async function getResume(): Promise<ResumeInfo | null> {
  const snapshot = await getDoc(doc(db, 'resume', 'main'));
  return snapshot.exists() ? normalizeResume(snapshot.data()) : null;
}

export async function saveResume(info: ResumeInfo): Promise<void> {
  await setDoc(doc(db, 'resume', 'main'), {
    ...normalizeResume(info),
    updatedAt: serverTimestamp(),
  });
}
