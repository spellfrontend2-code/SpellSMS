interface NavItems {
  name: string;
  path: string;
}
export const NavItems: NavItems[] = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About",
    path: "/about",
  },
  {
    name: "Services",
    path: "/services",
  },
  {
    name: "Reseller",
    path: "/reseller",
  },
  {
    name: "Contact",
    path: "/contact",
  },
];

interface ServicesList {
  name: string;
  path: string;
  slug: string;
  title: string;
  description: string;
}

export const servicesList: ServicesList[] = [
  {
    name: "Bulk SMS",
    path: "/services/bulk-sms",
    slug: "bulk-sms",
    title: "Marketing with SMS",
    description:
      "Bulk SMS refers to the distribution of a large number of SMS messages to mobile phone users. It is widely used for alerts, reminders, marketing campaigns, and customer communication. By subscribing to Spell SMS, one of Nepal's leading bulk SMS service providers, you can expand your business and reach more customers with less time and effort.",
  },
  {
    name: "Bulk MMS",
    path: "/services/bulk-mms",
    slug: "bulk-mms",
    title: "Marketing with MMS",
    description:
      "Multimedia Messaging Service (MMS) enables businesses to send messages containing images, audio, videos, slideshows, and other multimedia content over mobile networks. Unlike traditional SMS, MMS helps you deliver richer and more engaging marketing campaigns.",
  },
  {
    name: "SMS Gateway API",
    path: "/services/sms-gateway-api",
    slug: "sms-gateway-api",
    title: "Automated SMS Marketing",
    description:
      "Our SMS Gateway API allows seamless integration between your applications and Spell SMS services. It provides a simple, reliable, and flexible way to automate SMS notifications, OTPs, alerts, reminders, and marketing campaigns while reaching customers in Nepal and around the world.",
  },
  {
    name: "SMS Voting",
    path: "/services/sms-voting",
    slug: "sms-voting",
    title: "Voting through SMS",
    description:
      "SMS Voting is a fast and convenient solution for conducting opinion polls, competitions, TV reality shows, beauty pageants, talent contests, and other interactive campaigns. Spell SMS provides a complete SMS voting platform with a user-friendly control panel for efficient vote collection and management.",
  },
  {
    name: "SMS Shortcodes",
    path: "/services/sms-shortcodes",
    slug: "sms-shortcodes",
    title: "Automated SMS System",
    description:
      "SMS Short Codes are memorable five-digit numbers that allow businesses to send and receive SMS messages easily. They are widely used for marketing campaigns, customer engagement, donations, voting, and value-added services. Spell SMS offers both Dedicated and Shared Short Code solutions.",
  },
  {
    name: "Voice SMS",
    path: "/services/voice-sms",
    slug: "voice-sms",
    title: "Automated Call That Contains a Message",
    description:
      "Voice SMS delivers automated phone calls with pre-recorded or text-to-speech messages directly to your customers. It provides a more personal communication experience, supports multiple languages, and is ideal for reminders, notifications, promotional campaigns, and customer engagement.",
  },
];

interface FooterData {
  name: string;
  path: string;
}

export const FooterData: FooterData[] = [
  {
    name: "About Us",
    path: "/about",
  },
  {
    name: "Contact Us",
    path: "/contact",
  },
  {
    name: "FAQ",
    path: "/faq",
  },
  {
    name: "Partnerships",
    path: "/reseller",
  },
  {
    name: "Privacy Policy",
    path: "/privacy-policy",
  },
 
];
