import {
  Code, Brain, Workflow, Cloud, Lightbulb, Compass, Layout,
  Code2, Rocket, ShieldCheck, Users, Award, CheckCircle, Handshake,
  ShoppingCart, HeartPulse, Building2, GraduationCap, Factory,
  Briefcase, Landmark, LucideIcon
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  code: Code,
  brain: Brain,
  workflow: Workflow,
  cloud: Cloud,
  lightbulb: Lightbulb,
  compass: Compass,
  layout: Layout,
  "code-2": Code2,
  rocket: Rocket,
  "shield-check": ShieldCheck,
  users: Users,
  award: Award,
  "check-circle": CheckCircle,
  handshake: Handshake,
  "shopping-cart": ShoppingCart,
  "heart-pulse": HeartPulse,
  "building-2": Building2,
  "graduation-cap": GraduationCap,
  factory: Factory,
  briefcase: Briefcase,
  landmark: Landmark,
};

export function getIconComponent(iconName: string): LucideIcon {
  return iconMap[iconName] || Code;
}
