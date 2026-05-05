import {
  BarChart3,
  Code2,
  Compass,
  Gauge,
  Layers3,
  LineChart,
  Megaphone,
  PenTool,
  Rocket,
  SearchCheck,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const navItems = [
  { label: "Work", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export const painPoints = [
  "Your website looks polished, but it does not turn attention into qualified conversations.",
  "Visitors cannot quickly understand your value, proof, or next best action.",
  "The design feels generic, so your expertise blends in with every other option.",
];

export const services = [
  {
    title: "Conversion Websites",
    description:
      "Landing pages and portfolio systems built around clear messaging, trust, and action.",
    icon: Rocket,
  },
  {
    title: "Frontend Development",
    description:
      "Responsive Next.js interfaces with clean component architecture and fast load times.",
    icon: Code2,
  },
  {
    title: "UI/UX Design",
    description:
      "Premium layouts, interaction patterns, and visual systems that feel easy to use.",
    icon: PenTool,
  },
  {
    title: "CRO Strategy",
    description:
      "Benefit-driven copy, CTA placement, and user journeys shaped to improve conversion.",
    icon: LineChart,
  },
  {
    title: "Performance Tuning",
    description:
      "Lean pages, optimized assets, and technical choices that protect speed and ranking.",
    icon: Gauge,
  },
  {
    title: "SEO Foundations",
    description:
      "Semantic structure, metadata, accessible markup, and clean content hierarchy.",
    icon: SearchCheck,
  },
];

export const stats = [
  { value: "35+", label: "Projects delivered" },
  { value: "5+", label: "Years building" },
  { value: "98%", label: "Client satisfaction" },
  { value: "3x", label: "Sharper lead clarity" },
];

export const trustSignals = ["Next.js", "Tailwind CSS", "CRO", "SEO", "UI/UX"];

export const projects = [
  {
    title: "SaaS Growth Landing Page",
    description:
      "A focused product page with improved hierarchy, trust sections, and high-intent CTAs.",
    tags: ["Next.js", "CRO", "Design"],
  },
  {
    title: "Consultant Portfolio System",
    description:
      "A personal brand website structured around credibility, offers, and booked calls.",
    tags: ["Portfolio", "SEO", "UI"],
  },
  {
    title: "Agency Case Study Hub",
    description:
      "A modular project showcase designed to make proof, process, and outcomes scannable.",
    tags: ["Content", "UX", "Frontend"],
  },
];

export const testimonials = [
  {
    quote:
      "Safvan turned our scattered ideas into a clean website that finally explains what we do and why it matters.",
    name: "Aarav Patel",
    role: "Founder, Growth Studio",
  },
  {
    quote:
      "The new portfolio feels premium and loads quickly. We saw more serious inquiries within the first week.",
    name: "Maya Shah",
    role: "Creative Director",
  },
  {
    quote:
      "Sharp design sense, strong technical execution, and a process that made every decision feel clear.",
    name: "Rohan Mehta",
    role: "Product Lead",
  },
];

export const process = [
  {
    title: "Discover",
    description:
      "Clarify goals, audience, offers, proof points, and the conversion path visitors should follow.",
    icon: Compass,
  },
  {
    title: "Design",
    description:
      "Shape the page structure, copy flow, and interface details around trust and momentum.",
    icon: Layers3,
  },
  {
    title: "Build",
    description:
      "Develop a responsive, accessible Next.js website with reusable components and clean code.",
    icon: BarChart3,
  },
  {
    title: "Launch",
    description:
      "Polish performance, SEO, and handoff details so the site is ready for real visitors.",
    icon: ShieldCheck,
  },
];

export const benefits = [
  {
    title: "Clearer Positioning",
    description:
      "Visitors understand who you help, what you deliver, and why they should trust you.",
    icon: Megaphone,
  },
  {
    title: "Better Lead Quality",
    description:
      "Strategic CTAs and proof reduce hesitation before prospects reach out.",
    icon: Sparkles,
  },
  {
    title: "Premium Perception",
    description:
      "A polished interface raises confidence before the first conversation.",
    icon: ShieldCheck,
  },
];

export const faqs = [
  {
    question: "What kind of projects does Safvan work on?",
    answer:
      "Safvan focuses on modern portfolio websites, conversion landing pages, SaaS-style interfaces, and frontend builds where design quality and business outcomes both matter.",
  },
  {
    question: "Can the website be customized after launch?",
    answer:
      "Yes. The code is component-based, so sections, copy, projects, testimonials, and calls to action can be updated without rebuilding the whole site.",
  },
  {
    question: "Is SEO included?",
    answer:
      "The foundation is included: semantic HTML, heading hierarchy, metadata, Open Graph tags, fast-loading structure, and accessible markup.",
  },
  {
    question: "How quickly can a project start?",
    answer:
      "Start timing depends on scope and availability, but the final CTA is designed to encourage visitors to reach out while decision intent is high.",
  },
];
