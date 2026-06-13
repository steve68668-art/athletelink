// Shared domain types for AthleteLink

export type Division = "D1" | "D2" | "D3" | "NAIA";
export type Selectivity =
  | "elite"
  | "highly_selective"
  | "selective"
  | "moderate"
  | "accessible";

export type CrmStatus =
  | "not_contacted"
  | "email_sent"
  | "followed_up"
  | "coach_replied"
  | "interested"
  | "offer_received"
  | "committed";

export const CRM_STATUSES: { key: CrmStatus; label: string }[] = [
  { key: "not_contacted", label: "Not Contacted" },
  { key: "email_sent", label: "Email Sent" },
  { key: "followed_up", label: "Followed Up" },
  { key: "coach_replied", label: "Coach Replied" },
  { key: "interested", label: "Interested" },
  { key: "offer_received", label: "Offer Received" },
  { key: "committed", label: "Committed" },
];

export interface School {
  id: number;
  slug: string;
  name: string;
  division: Division;
  state: string;
  city: string;
  acceptanceRate: number; // percent
  tuitionIntl: number; // USD / year
  avgGpa: number;
  avgSat: number;
  selectivity: Selectivity;
  majors: string[];
}

export interface Metric {
  label: string;
  value: string;
}

export interface LinkItem {
  title?: string;
  platform?: string;
  url: string;
}

export interface Athlete {
  id: string;
  slug: string;
  full_name: string;
  grad_year: number | null;
  country: string | null;
  sport: string | null;
  position: string | null;
  height_cm: number | null;
  weight_kg: number | null;
  gpa: number | null;
  sat: number | null;
  act: number | null;
  det: number | null;
  bio: string | null;
  metrics: Metric[];
  awards: string[];
  academic_honors: string[];
  email: string | null;
  phone: string | null;
  video_links: LinkItem[];
  social_links: LinkItem[];
  is_public: boolean;
}

export interface CrmEntry {
  id: string;
  athlete_id: string;
  school_id: number | null;
  school_name: string;
  coach_name: string | null;
  coach_email: string | null;
  status: CrmStatus;
  email_sent_at: string | null;
  follow_up_at: string | null;
  notes: string | null;
  sort_order: number;
}

export type EmailKind = "intro" | "follow_up" | "camp_inquiry";

export type MatchCategory = "reach" | "target" | "safety";

export interface SchoolMatch {
  school: School;
  category: MatchCategory;
  academicFit: number; // 0–100
  athleticFit: number; // 0–100
  overall: number; // 0–100
}
