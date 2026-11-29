export type Role = 'department' | 'superadmin';

export type ReportStatus =
  | 'Submitted'
  | 'AI Checked'
  | 'Volunteer Reviewed'
  | 'Department Notified'
  | 'In Progress'
  | 'Resolved'
  | 'Disputed'
  | 'Overdue';

export type VolunteerVerdict = 'Verified' | 'Incorrect' | 'Needs More Information';

export interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: Role | 'volunteer' | 'AI' | 'Citizen';
  action: string;
  note?: string;
}

export interface Report {
  id: string;
  title: string;
  description: string;
  photoUrl: string;
  region: 'Sukabumi City' | 'Sukabumi Regency';
  kecamatan: string;
  kelurahan: string;
  gps: string;
  submittedAt: string;
  citizenName: string;
  status: ReportStatus;
  aiCategory: string;
  aiDepartmentId: string;
  aiConfidence: number;
  aiDuplicateFlag?: string;
  assignedDepartmentId: string;
  assignedStaff?: string;
  volunteerVerdict?: VolunteerVerdict;
  volunteerNote?: string;
  volunteerId?: string;
  departmentNote?: string;
  afterRepairPhotoUrl?: string;
  isOverdue?: boolean;
  isDisputed?: boolean;
  auditTrail: AuditEntry[];
}

export interface Department {
  id: string;
  name: string;
  indonesianName: string;
  categoryGroup: 'Government' | 'Marine & Coastal';
  responsibility: string;
  type: string;
  coverage: string;
  kecamatanCovered: string[];
  issueCategories: string[];
  officeAddress: string;
  gps: string;
  operatorName: string;
  operatorPhone: string;
  officialEmail: string;
  status: 'Active' | 'Pending' | 'Suspended';
  pendingCount: number;
  inProgressCount: number;
  resolvedCount: number;
  overdueCount: number;
}

export interface VolunteerAccount {
  id: string;
  fullName: string;
  ktpNumber: string; // Private - never shown publicly
  phone: string; // Private
  email: string; // Private
  homeAddress: string; // Private
  region: 'Sukabumi City' | 'Sukabumi Regency';
  kecamatan: string;
  kelurahan: string;
  status: 'Active' | 'Pending' | 'Suspended';
  reportsReviewed: number;
  joinedAt: string;
}

export interface Announcement {
  id: string;
  type: 'Emergency' | 'Official News' | 'Job Vacancy';
  title: string;
  body: string;
  author: string;
  departmentName: string;
  createdAt: string;
  region: string;
}
