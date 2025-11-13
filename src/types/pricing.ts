export type PlanKey = "free" | "starter" | "professional";

export type Plan = {
  key: PlanKey;
  name: string;
  highlight: string;
  price: string;
  period: string;
  usage: string;
  extras: string[];
  cta: string;
  accent: string;
  popular: boolean;
};

export type PlanRowType = "boolean" | "text" | "list" | "quota";

export type PlanRow = {
  label: string;
  values: Record<PlanKey, boolean | string | string[]>;
  type: PlanRowType;
  suffix?: Record<PlanKey, string>;
};

export type PlanSection = {
  title: string;
  rows: PlanRow[];
};
