import {
  Camera,
  Download,
  Table,
  CheckCircle,
  Star,
  Volume2,
  Mic,
  MicOff,
  ArrowRightLeft,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap = {
  camera: Camera,
  download: Download,
  table: Table,
  check: CheckCircle,
  star: Star,
  volume: Volume2,
  mic: Mic,
  micOff: MicOff,
  swap: ArrowRightLeft,
} as const;

export type IconName = keyof typeof iconMap;

export function getIcon(name: IconName): LucideIcon {
  return iconMap[name];
}
