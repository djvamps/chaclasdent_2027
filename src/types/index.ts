import type { LucideIcon } from "lucide-react";

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface Specialist {
  name: string;
  role: string;
  img: string;
}

export interface NavLink {
  label: string;
  href: string;
}
