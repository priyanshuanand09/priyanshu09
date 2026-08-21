import type { LucideIcon } from "lucide-react";
import { Activity, Bot, Leaf, Sun } from "lucide-react";
import healthHerd1 from "@/assets/health-herd-1.jpeg.asset.json";
import healthHerd2 from "@/assets/health-herd-2.jpeg.asset.json";
import healthHerd3 from "@/assets/health-herd-3.jpeg.asset.json";

export type Project = {
  slug: string;
  title: string;
  subtitle?: string;
  year: string;
  short: string;
  story: string;
  overview: string;
  features: string[];
  technologies: string[];
  learnings: string[];
  achievements: { label: string; place?: string; icon?: "trophy" | "mic" }[];
  status?: string;
  imageSlots: { storageKey: string; label: string }[];
  images?: { url: string; alt: string }[];
  icon: LucideIcon;
};

export const projects: Project[] = [
  {
    slug: "health-herd",
    title: "Health Herd",
    year: "2035",
    icon: Activity,
    short:
      "IoT-based animal health and GPS tracking system for early alerts on livestock and pet wellbeing.",
    overview:
      "Health Herd is an IoT-based animal health monitoring and GPS tracking system designed to improve livestock and pet healthcare through real-time monitoring and intelligent insights.",
    story:
      "The idea behind Health Herd was to create an affordable solution that helps farmers and pet owners monitor their animals remotely while enabling early detection of health issues. The project combines sensors, IoT systems, GPS tracking, communication modules, and AI-assisted insights to provide real-time information about an animal's health and location.",
    features: [
      "Real-Time Temperature Monitoring",
      "Heart Rate Monitoring",
      "Activity Tracking and Movement Analysis",
      "GPS-Based Location Tracking",
      "AI-Assisted Health Insights",
      "SMS Alerts for Critical Notifications",
      "Website-Based Monitoring Dashboard",
    ],
    technologies: [
      "Arduino Uno",
      "Arduino Nano",
      "Temperature Sensor",
      "Heart Rate Sensor",
      "GPS Tracking Module",
      "GSM/SIM Communication Module",
      "IoT-Based Data Transmission",
      "Gemini AI",
      "Website Development",
    ],
    learnings: [
      "Sensor Integration",
      "Embedded Systems",
      "IoT Development",
      "Wireless Communication",
      "Dashboard Development",
    ],
    achievements: [
      { label: "Presented at Industry Academia Conclave", place: "NIT Jamshedpur", icon: "mic" },
    ],
    status: "Currently being improved and expanded through continued learning and experimentation.",
    imageSlots: [
      { storageKey: "health-herd-1", label: "Upload Health Herd Image 1" },
      { storageKey: "health-herd-2", label: "Upload Health Herd Image 2" },
      { storageKey: "health-herd-3", label: "Upload Health Herd Image 3" },
    ],
    images: [
      { url: healthHerd1.url, alt: "Health Herd prototype with dashboard" },
      { url: healthHerd2.url, alt: "Health Herd device showing animal detection" },
      { url: healthHerd3.url, alt: "Health Herd wearable belt prototype" },
    ],
  },
  {
    slug: "oscar",
    title: "OSCAR",
    subtitle: "Omni Present Smart Companion and Assistant Robot",
    year: "2024",
    icon: Bot,
    short:
      "A Bluetooth-controlled companion and assistant robot developed for learning, interaction, and robotics experimentation.",
    overview:
      "OSCAR is a Bluetooth-controlled companion and assistant robot developed to explore robotics, wireless communication, and human-robot interaction.",
    story:
      "The robot can be controlled through a smartphone and was built as an educational and assistive robotics project. OSCAR became a hands-on way to learn about embedded electronics, motor control, and the basics of human-robot interaction.",
    features: [
      "Smartphone Control",
      "Bluetooth Communication",
      "Wireless Operation",
      "Robotics Integration",
    ],
    technologies: ["Arduino", "Bluetooth Module", "Embedded Electronics"],
    learnings: [
      "Bluetooth Communication",
      "Robotics Fundamentals",
      "Embedded Electronics",
      "Hardware Integration",
    ],
    achievements: [{ label: "Runner-Up", place: "SRIJAN 2024", icon: "trophy" }],
    imageSlots: [{ storageKey: "oscar-img", label: "Upload OSCAR Project Image" }],
  },
  {
    slug: "smart-industrial-eco-hub",
    title: "Smart Industrial Eco Hub",
    year: "2024",
    icon: Sun,
    short:
      "A sustainable smart city model integrating renewable energy and environmental technologies.",
    overview:
      "A sustainable smart city prototype focused on renewable energy integration, environmental improvement, and future-ready infrastructure.",
    story:
      "The project explores how industrial zones and cities can be redesigned around clean energy and environmental responsibility. It brought together multiple renewable-energy ideas into a single working prototype.",
    features: [
      "Automatic Solar Tracking System",
      "Solar-Powered Industrial Air Filtration",
      "Wireless EV Charging Concept",
      "Piezoelectric Energy Generation",
      "Renewable Energy Integration",
    ],
    technologies: ["Solar Panels", "Servo-Based Tracking", "Piezoelectric Sensors", "Renewable Energy Systems"],
    learnings: [
      "Sustainable Design Concepts",
      "Renewable Energy Applications",
      "Smart City Technologies",
      "Project Presentation Skills",
    ],
    achievements: [
      { label: "Winner", place: "SRIJAN 2024", icon: "trophy" },
      { label: "Presented at Industry Academia Conclave 2024", icon: "mic" },
    ],
    imageSlots: [{ storageKey: "ecohub-img", label: "Upload Smart Industrial Eco Hub Project Image" }],
  },
  {
    slug: "smart-eco-plaza",
    title: "Smart Eco Plaza",
    year: "2024",
    icon: Leaf,
    short:
      "A smart city concept promoting renewable energy, sustainability, and future-ready infrastructure.",
    overview:
      "A smart city concept promoting renewable energy, sustainability, and environmental responsibility through innovative urban infrastructure ideas.",
    story:
      "Smart Eco Plaza imagines an urban plaza built around renewable energy, EV infrastructure, and small-scale energy-harvesting systems — a place where everyday movement contributes to the city's power.",
    features: [
      "Renewable Energy Solutions",
      "Sustainable Urban Planning",
      "EV Infrastructure Concepts",
      "Piezoelectric Energy Systems",
    ],
    technologies: ["Renewable Energy", "Piezoelectric Modules", "Urban Design Concepts"],
    learnings: [
      "Urban Sustainability Concepts",
      "Renewable Energy Planning",
      "Innovation Thinking",
      "Prototype Presentation",
    ],
    achievements: [
      { label: "Second Runner-Up", place: "OJASS Alpha 2024 · NIT Jamshedpur", icon: "trophy" },
    ],
    imageSlots: [{ storageKey: "ecoplaza-img", label: "Upload Smart Eco Plaza Project Image" }],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
