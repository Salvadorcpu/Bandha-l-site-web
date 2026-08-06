import { HardHat, Monitor, Code2, Megaphone, ShoppingBag, Wrench } from "lucide-react";
import type { DomaineId } from "@/lib/marketing-data";

export const domaineIcons: Record<DomaineId, typeof HardHat> = {
  BTP: HardHat,
  INFORMATIQUE: Monitor,
  DEVELOPPEMENT: Code2,
  MARKETING: Megaphone,
  COMMERCE: ShoppingBag,
  SERVICES: Wrench,
};
