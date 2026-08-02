export type Phase = "before" | "day" | "after";

export type ServiceId =
  | "line"
  | "mobile_suica"
  | "paypay"
  | "rakuten_pay"
  | "au_pay"
  | "bank"
  | "instagram"
  | "x"
  | "game";

export type ServiceCategory =
  | "messenger"
  | "payment"
  | "transit"
  | "finance"
  | "sns"
  | "game";

export type ServiceDefinition = {
  id: ServiceId;
  name: string;
  category: ServiceCategory;
  description: string;
};

export type TaskTemplate = {
  id: string;
  serviceId: ServiceId | "common";
  phase: Phase;
  title: string;
  tips: string[];
  /** Days before transfer date this should be done (0 = transfer day). */
  daysBefore?: number;
};

export type ChecklistTask = TaskTemplate & {
  completed: boolean;
  dueDate?: string; // YYYY-MM-DD
};

export type AffiliatePlacement =
  | "home_hero"
  | "setup_carrier"
  | "checklist_before_done"
  | "accessories_case"
  | "accessories_film"
  | "trade_in"
  | "insurance";

export type AffiliateOffer = {
  id: string;
  placement: AffiliatePlacement;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  active: boolean;
};

export type AppState = {
  selectedServiceIds: ServiceId[];
  transferDate: string | null; // YYYY-MM-DD
  completedTaskIds: string[];
  notificationsEnabled: boolean;
};

export type ScheduledTask = ChecklistTask & {
  dueDate: string;
  status: "overdue" | "today" | "upcoming";
};

export const PHASE_LABELS: Record<Phase, string> = {
  before: "機種変更前",
  day: "当日",
  after: "機種変更後",
};

export const STORAGE_KEY = "phone-transfer-guide:v1";
