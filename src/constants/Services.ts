import reseller from "../assets/about.jpg"
import {
  Zap,
  DollarSign,
  Headphones,
  MessageSquare,
  Mail,
  Phone,
  Briefcase,
  User,
  Landmark,
  type LucideIcon,
} from "lucide-react";
 
interface WhyChooseUsData {
  name: string;
  icon: LucideIcon;
}
export const WhyChooseUsData: WhyChooseUsData[] = [
  { name: "Fast and Reliable", icon: Zap },
  { name: "Affordable", icon: DollarSign },
  { name: "24/7 Support", icon: Headphones },
];

interface ServicesWeOfferData {
  name: string;
  icon: LucideIcon;
  description: string;
}

export const ServicesWeOfferData: ServicesWeOfferData[] = [
  {
    name: "SMS",
    icon: MessageSquare,
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae, quod.",
  },
  {
    name: "Email",
    icon: Mail,
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae, quod.",
  },
  {
    name: "Voice",
    icon: Phone,
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae, quod.",
  },
];
 
interface WhoCanUseData {
  name: string;
  icon: LucideIcon;
  services: string[];
}

export const WhoCanUseData: WhoCanUseData[] = [
  { name: "Business", icon: Briefcase, services: ["SMS", "Email", "Voice"] },
  { name: "Personal", icon: User, services: ["SMS", "Email", "Voice"] },
  { name: "Government", icon: Landmark, services: ["SMS", "Email", "Voice"] },
];
 
interface ServiceDetail {
  image: string;
  name: string;
  title: string;
  description: string;
  phone: string;
  email: string;
  features: {
    title: string;
    description: string;
  }[];
}
export const ServiceDetail: ServiceDetail = {
  image: reseller,
  name: "Reseller",
  title:
    "Do you want to provide your customers with SMS-related services in your own unique way?",
  description:
    "Then SPELL SMS re-seller service is for you. SPELL SMS has designed the Reseller Solution to provide our clients with an opportunity to resell SMS credits to their customers for individual and business purposes with the full help of our collaboration team, as well as great pricing that helps you to benefit. Becoming an SPELL SMS re-seller is most common among system integrators, technology service providers, technology product developers, application developers, and distributors.",
  phone: "01-5910781",
  email: "info@spellsms.com",
  features: [
  {
    title: "100% White Label Panel",
    description:
      "Customize the SMS platform with your own brand identity, logo, and settings to provide a complete white-label experience.",
  },
  {
    title: "Multi Level Reseller",
    description:
      "Create multiple reseller levels and manage your reseller network with flexible pricing and control.",
  },
  {
    title: "99.99% Uptime Guaranteed",
    description:
      "Experience reliable SMS services with high availability and minimal downtime.",
  },
  {
    title: "Secure with SSL Certificate",
    description:
      "All transactions and user data are protected with SSL encryption for secure communication.",
  },
  {
    title: "Crystal Clear Delivery Report",
    description:
      "Get detailed and accurate delivery reports to track every SMS sent to your customers.",
  },
  {
    title: "Training Support",
    description:
      "Receive complete training and guidance to efficiently manage and use the SMS reseller platform.",
  },
  {
    title: "Developer API",
    description:
      "Integrate SMS services easily with your applications using powerful and flexible APIs.",
  },
  {
    title: "Best Price",
    description:
      "Get competitive SMS pricing with affordable packages designed for maximum business growth.",
  },
  {
    title: "Delivery Quality Management",
    description:
      "Monitor and optimize message delivery performance with advanced quality management features.",
  },
  {
    title: "100% Responsive UI",
    description:
      "Access and manage your SMS platform smoothly across desktop, tablet, and mobile devices.",
  },
],
};