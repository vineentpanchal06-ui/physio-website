import {
  Activity,
  Bone,
  Dumbbell,
  HandHeart,
  HeartPulse,
  MoveVertical,
  type LucideIcon,
} from "lucide-react";

import type { ServiceIcon as ServiceIconName } from "@/content/services";
import { cn } from "@/lib/utils";

const icons: Record<ServiceIconName, LucideIcon> = {
  back: Activity,
  neck: MoveVertical,
  knee: Bone,
  sports: Dumbbell,
  "post-surgery": HeartPulse,
  geriatric: HandHeart,
};

export function ServiceIcon({
  name,
  className,
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = icons[name];

  return <Icon aria-hidden="true" strokeWidth={1.8} className={cn("h-6 w-6", className)} />;
}
