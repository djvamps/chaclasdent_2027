import {
  Sparkles,
  ShieldCheck,
  Smile,
  Stethoscope,
  HeartPulse,
  Clock,
} from "lucide-react";
import type { ServiceItem, Specialist, NavLink } from "@/types";

export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/tu-pagina",
  instagram: "https://instagram.com/tu-usuario",
  tiktok: "https://tiktok.com/@tu-usuario",
  youtube: "https://youtube.com/@tu-canal",
};

export const CLINIC_INFO = {
  name: "ChaclasDent",
  initials: "CD",
  phone: "+962 280 194",
  phoneHref: "tel:+051962280194",
  email: "chacladent@gmail.com",
  emailHref: "mailto:support@example.com",
  address: "Av. Nicolás Ayllon 801 - 3 piso , Chaclacayo, Peru",
  hours: "Lun - Sáb: 8:00 AM - 8:00 PM",
  patientCount: "12,000+",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3902.9872555684583!2d-76.7719472!3d-11.9753835!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105e8fadf475b1d%3A0xfea784f3fa1164b3!2sAv.%20Nicol%C3%A1s%20Ayll%C3%B3n%20801%2C%20Chaclacayo%2015472!5e0!3m2!1ses!2spe!4v1797613729638!5m2!1ses!2spe",
  mapExternalUrl: "https://maps.app.goo.gl/kfinwuiGqoh82X3h7",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Acerca de", href: "#about" },
  { label: "Servicios", href: "#servicios" },
  { label: "Especialistas", href: "#especialistas" },
  { label: "Ubicación", href: "#ubicacion" },
  { label: "Contacto", href: "#contacto" },
];

export const HERO_AVATARS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80",
];

export const ABOUT_HIGHLIGHTS = [
  "Diagnóstico digital 3D",
  "Esterilización certificada",
  "Planes de financiamiento",
  "Atención personalizada",
];

export const SERVICES: ServiceItem[] = [
  {
    icon: Sparkles,
    title: "Blanqueamiento Dental",
    desc: "Recupera el brillo natural de tu sonrisa en una sola sesión con tecnología LED segura y sin sensibilidad.",
  },
  {
    icon: ShieldCheck,
    title: "Implantes Dentales",
    desc: "Soluciones permanentes y biocompatibles para reemplazar piezas perdidas con apariencia 100% natural.",
  },
  {
    icon: Smile,
    title: "Ortodoncia Invisible",
    desc: "Alineadores transparentes diseñados digitalmente para corregir tu sonrisa con total discreción y comodidad.",
  },
  {
    icon: Stethoscope,
    title: "Limpieza y Prevención",
    desc: "Profilaxis ultrasónica y chequeos digitales para mantener tus encías y dientes saludables todo el año.",
  },
  {
    icon: HeartPulse,
    title: "Endodoncia sin Dolor",
    desc: "Tratamientos de conducto precisos con anestesia computarizada y microscopía de alta resolución.",
  },
  {
    icon: Clock,
    title: "Urgencias 24/7",
    desc: "Atención prioritaria inmediata para aliviar el dolor y atender traumatismos dentales cuando más lo necesitas.",
  },
];

export const TEAM: Specialist[] = [
  {
    name: "Dra. Valeria Mendoza",
    role: "Implantología y Estética",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Dr. MiguelSan Canales",
    role: "Ortodoncia Digital",
    img: "/images/dr-carlos-herrera-portrait.jpg",
  },
  {
    name: "Dra. Lucía Paredes",
    role: "Odontopediatría",
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80",
  },
];

export const BOOKING_OPTIONS = [
  "Consulta General",
  "Blanqueamiento Dental",
  "Implantes Dentales",
  "Ortodoncia Invisible",
];

export interface TikTokTestimonial {
  id: string;
  patientName: string;
  treatment: string;
  quote: string;
  thumbnail: string;
  tiktokVideoId: string;
  tiktokUrl: string;
}

export const TIKTOK_TESTIMONIALS: TikTokTestimonial[] = [
  {
    id: "t1",
    patientName: "Valeria R.",
    treatment: "Blanqueamiento Dental",
    quote: "Cero sensibilidad y el cambio se notó desde la primera sesión.",
    thumbnail: "/testimonials/chaclas1.jpg",
    tiktokVideoId: "7722692809752431893",
    tiktokUrl: "https://www.tiktok.com/@chaclasdent/video/7722692809752431893",
  },
  {
    id: "t2",
    patientName: "Belen C.",
    treatment: "Ortodoncia Invisible",
    quote: "Controles rápidos y alineadores súper cómodos.",
    thumbnail: "/testimonials/chaclas2.jpg",
    tiktokVideoId: "7721898495384374548",
    tiktokUrl: "https://www.tiktok.com/@chaclasdent/video/7721898495384374548",
  },
  {
    id: "t3",
    patientName: "Marco M.",
    treatment: "Endodoncia sin Dolor",
    quote: "Entré con nervios y salí sin molestias, todo bien explicado.",
    thumbnail: "/testimonials/chaclas3.jpg",
    tiktokVideoId: "7689980796467367188",
    tiktokUrl: "https://www.tiktok.com/@chaclasdent/video/7689980796467367188",
  },
];
