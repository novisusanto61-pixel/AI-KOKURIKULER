export enum EducationLevel {
  SD = 'SD',
  SMP = 'SMP',
  SMA = 'SMA',
}

export enum PedagogicalPractice {
  PjBL = 'Project Based Learning (PjBL)',
  Inquiry = 'Inquiry Learning',
  PBL = 'Problem Based Learning',
  StudyLit = 'Studi Literatur',
}

export enum GraduateDimension {
  Keimanan = 'Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia',
  Kewargaan = 'Berkebinekaan Global',
  Penalaran = 'Bernalar Kritis',
  Kreativitas = 'Kreatif',
  Kolaborasi = 'Gotong Royong',
  Kemandirian = 'Mandiri',
  Kesehatan = 'Kesehatan (Fisik & Mental)',
  Komunikasi = 'Komunikasi Efektif',
}

export interface RPKFormData {
  schoolName: string;
  teacherName: string;
  teacherNip: string;
  principalName: string;
  principalNip: string;
  educationLevel: EducationLevel;
  className: string;
  theme: string;
  learningObjective: string;
  meetingCount: number;
  durationPerMeeting: string;
  pedagogicalPractice: PedagogicalPractice;
  dimensions: GraduateDimension[];
}

export interface GenerateRPKResponse {
  htmlContent: string;
}
