
import {MapPin,Mail,Phone, type LucideIcon} from "lucide-react"
interface AboutUsData {
  title: string;
  description: string;
}
interface ContactData {
  title: string;
  info: string;
  icon: LucideIcon;
}
export const AboutUsData: AboutUsData[] = [
  {
    title:"Fast & Secure SMS Service Provider, here in Nepal",
    description:"Spell SMS is a leading, bulk SMS service provider in Nepal. Our reputation is built, on the technical expertise, industry experience, quality support and service reliability. Spell SMS, has in-house development team, dedicated towards developing the most user friendly and technically strong platform, for the clients to use. Spell SMS is one of the major products of SPELL INNOVATION, which in itself is a pioneer Information Technology company. We provide a standard platform, to allow our clients to quickly deploy, short and important notice or information, using a powerful tool i.e., SMS marketing."
  }
    ,{
    title: "Nepal's Fast & Secure SMS Provider",
    description:
      "SPELL SMS is a leading Bulk SMS service provider in Nepal. Our reputation is built on technical expertise, industry experience, quality support and service reliability. SPELL SMS has In-House development team, dedicated towards developing the most user friendly and technically strong platform for the clients to use.Spell SMS is the major product brand of SPELL INNOVATION which is a pioneer Information Technology company. We provide a standard platform to allow our clients to quickly deploy short and important messages using SMS communications. ",
  },
];


export const ContactData: ContactData[] = [
   {
    title:"Where We Are",
      info: "Pipal Bot, Mid Baneshwor",
      icon: MapPin,
    },
  {
    title:"Phone",
      info: "01-5910781, 9848048781",
      icon: Phone,
    },
 {
  title:"Email",
      info: "info@spellsms.com",
      icon: Mail,
    },

];
