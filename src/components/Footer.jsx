import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import logo from '../assets/logo.png';
import { FaInstagram, FaLinkedin, FaWhatsapp, FaEnvelope } from 'react-icons/fa';

const navLinks = [
  { name: 'Home', to: 'home' },
  { name: 'About', to: 'about' },
  { name: 'Rounds', to: 'rounds' },
  { name: 'Timeline', to: 'timeline' },
  { name: 'Prizes', to: 'prizes' },
  { name: 'Organizers', to: 'organizers' },
  { name: 'FAQ', to: 'faq' },
  { name: 'Contact', to: 'contact' },
];

const socialLinks = [
  { icon: FaInstagram, link: 'https://instagram.com/data_polaris', label: 'Instagram' },
  { icon: FaLinkedin, link: 'https://linkedin.com/company/club-data-polaris/', label: 'LinkedIn' },
  { icon: FaWhatsapp, link: 'https://chat.whatsapp.com/DYS9BFXhNcEHTHS4T2H8Qp?mode=ems_wa_t', label: 'WhatsApp' },
  { icon: FaEnvelope, link: 'mailto:datapolaris.cse.rcpit@gmail.com', label: 'Email' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-redesign-wrapper relative flex flex-col justify-center bg-transparent py-4 font-roboto-slab">
      {/* Background Layers removed in favor of UnifiedBackground */}

      <div className="footer-glow-top" />

      <div className="max-w-7xl w-full mx-auto relative z-10 px-6 text-center">
        <div className="flex flex-col items-center gap-2">

          {/* Logo */}
          <Link to="home" smooth={true} className="cursor-pointer inline-flex items-center transition-transform hover:scale-110 duration-500">
            <img src={logo} alt="TrainZ" className="h-14 w-auto filter drop-shadow-[0_0_20px_rgba(255,0,33,0.8)]" />
          </Link>

          {/* Tagline */}
          <p className="text-neon-red font-roboto-slab text-base font-bold leading-relaxed max-w-md drop-shadow-[0_0_10px_rgba(255,0,51,0.2)]">
            TrainZ – The Ultimate Survival Tech Challenge at Converges2026.
          </p>

          {/* Info */}
          <div className="flex items-center gap-6 text-white text-sm font-roboto-slab">
            <span>RCPIT, Shirpur</span>
            <span className="text-neon-red">•</span>
            <span>6th & 7th March 2026</span>
          </div>
        </div>

        <hr className="divider-glow-v2 opacity-50" />

        <div className="footer-bottom-v2 flex flex-col items-center gap-1">
          <p className="tracking-[0.3em] font-black text-white text-xs">
            © {currentYear} TrainZ | Organized by Data Polaris | Converges2k26 | All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
