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
} from "lucide-react";
 
// ---------- Data (as provided) ----------
export const WhyChooseUsData = [
  { name: "Fast and Reliable", icon: Zap },
  { name: "Affordable", icon: DollarSign },
  { name: "24/7 Support", icon: Headphones },
];
 
export const ServicesWeOfferData = [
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
 
export const WhoCanUseData = [
  { name: "Business", icon: Briefcase, services: ["SMS", "Email", "Voice"] },
  { name: "Personal", icon: User, services: ["SMS", "Email", "Voice"] },
  { name: "Government", icon: Landmark, services: ["SMS", "Email", "Voice"] },
];
 
export const ServiceDetail = {
  image: reseller,
  title: "Reseller",
  shortIntro:
    "Do you want to provide your customers with SMS-related services in your own unique way?",
  description:
    "Then SPELL SMS re-seller service is for you. SPELL SMS has designed the Reseller Solution to provide our clients with an opportunity to resell SMS credits to their customers for individual and business purposes with the full help of our collaboration team, as well as great pricing that helps you to benefit. Becoming an SPELL SMS re-seller is most common among system integrators, technology service providers, technology product developers, application developers, and distributors.",
  phone: "01-5910781",
  email: "info@spellsms.com",
};