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
    <footer className="footer-redesign-wrapper relative min-h-[500px] flex flex-col justify-center bg-transparent">
      {/* Background Layers removed in favor of UnifiedBackground */}

      <div className="footer-glow-top" />

      <div className="max-w-7xl w-full mx-auto relative z-10 px-6">
        <div className="footer-grid-three-col">

          {/* Column 1: Brand & Identity */}
          <div className="flex flex-col items-center justify-center text-center space-y-6">
            <Link to="home" smooth={true} className="cursor-pointer inline-flex items-center transition-transform hover:scale-110 duration-500">
              <img src={logo} alt="TrainZ" className="h-14 w-auto filter drop-shadow-[0_0_20px_rgba(255,0,33,0.8)]" />
            </Link>

            <div className="space-y-4 flex flex-col items-center">
              <p className="text-neon-red font-roboto-slab text-base font-bold leading-relaxed max-w-xs px-2 drop-shadow-[0_0_10px_rgba(255,0,51,0.2)]">
                TrainZ – The Ultimate Survival Tech Challenge at Converges2026.
              </p>

              <div className="space-y-2">
                <p className="footer-status-tag-red font-bold">
                  <span className="w-1.5 h-[1.5px] bg-red-600"></span>
                  RCPIT, Shirpur
                </p>
                <p className="footer-status-tag-red font-bold">
                  <span className="w-1.5 h-[1.5px] bg-red-600"></span>
                  6th & 7th March
                </p>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Nodes */}
          <div className="flex flex-col items-center justify-center text-center">
            <h4 className="footer-heading-v2-red">Navigation</h4>
            <div className="footer-nav-2col mx-auto justify-items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  smooth={true}
                  className="footer-nav-link-v2-red"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Social Uplink */}
          <div className="flex flex-col items-center justify-center text-center">
            <h4 className="footer-heading-v2-red">Transmission</h4>
            <div className="footer-social-row justify-center mb-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn-v2"
                  title={social.label}
                  whileHover={{ scale: 1.25, color: '#FF0033' }}
                >
                  <social.icon />
                </motion.a>
              ))}
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-center gap-3">
                <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse shadow-[0_0_12px_rgba(255,0,51,0.9)]" />
                <span className="tech-readout text-[10px] text-red-600 font-bold tracking-[0.4em]">SYSTEM_STABLE_V6</span>
              </div>
            </div>
          </div>
        </div>

        <hr className="divider-glow-v2 opacity-50" />

        <div className="footer-bottom-v2 flex flex-col items-center gap-4">
          <p className="tracking-[0.3em] font-bold text-red-600/30">
            © {currentYear} TRAINZ | ORGANIZED BY DATA POLARIS | CONVERGES2026 | ALL RIGHTS RESERVED
          </p>
        </div>
      </div>
    </footer>
  );
}
