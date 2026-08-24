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
  | "game"
  | "authenticator";

export type ServiceCategory =
  | "messenger"
  | "payment"
  | "transit"
  | "finance"
  | "sns"
  | "game"
  | "security";

export type ServiceDefinition = {
  id: ServiceId;
  name: string;
  category: ServiceCategory;
  /** Short summary shown in service picker. */
  description: string;
  /** Detailed transfer notes and how-to for this service. */
  instructions: string;
  /** Official carrier/app transfer or help page. */
  officialUrl: string;
  /** Highlight as a recommended preset on first visit. */
  preset?: boolean;
};

export type TaskTemplate = {
  id: string;
  serviceId: ServiceId | "common";
  phase: Phase;
  title: string;
  tips: string[];
  /** Task-specific detailed instructions (falls back to service.instructions). */
  instructions?: string;
  /** Task-specific official URL (falls back to service.officialUrl). */
  officialUrl?: string;
  /** Days before transfer date this should be done (0 = transfer day). */
  daysBefore?: number;
};

export type CustomTaskInput = {
  appName: string;
  title: string;
  phase: Phase;
  /** Procedure / caution memo. */
  memo: string;
  /** Optional reference / official help URL. */
  referenceUrl: string;
  daysBefore?: number;
};

export type CustomTask = CustomTaskInput & {
  id: string;
  createdAt: string;
};

export type ChecklistTask = {
  id: string;
  serviceId: ServiceId | "common" | "custom";
  phase: Phase;
  title: string;
  tips: string[];
  instructions?: string;
  officialUrl?: string;
  daysBefore?: number;
  completed: boolean;
  dueDate?: string; // YYYY-MM-DD
  isCustom?: boolean;
  customAppName?: string;
};

export type AffiliatePlacement =
  | "home_hero"
  | "setup_plan"
  | "checklist_before_done"
  | "offers_buyback"
  | "offers_accessories"
  | "offers_unlimited"
  | "offers_easy_phone";

export type AffiliateOffer = {
  id: string;
  placement: AffiliatePlacement;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  /** A8などのインプレッション計測用ピクセルURL */
  pixelSrc?: string;
  /** A8バナー画像など（amp-ad static から変換） */
  imageSrc?: string;
  active: boolean;
};

export type AppState = {
  selectedServiceIds: ServiceId[];
  transferDate: string | null; // YYYY-MM-DD
  completedTaskIds: string[];
  customTasks: CustomTask[];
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

/** Major transfer targets shown as selected by default. */
export const DEFAULT_PRESET_SERVICE_IDS: ServiceId[] = [
  "line",
  "mobile_suica",
  "paypay",
  "bank",
  "game",
  "authenticator",
];
