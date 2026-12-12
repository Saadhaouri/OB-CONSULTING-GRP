import {
  ArrowRightLeft,
  Code2,
  GraduationCap,
  LayoutGrid,
  MonitorSmartphone,
  Table2,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon } from "@/content/services";

export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  code: Code2,
  erp: LayoutGrid,
  migration: ArrowRightLeft,
  software: Table2,
  website: MonitorSmartphone,
  support: GraduationCap,
};
