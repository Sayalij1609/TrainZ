import { motion } from 'framer-motion';
import { FaInstagram, FaLinkedin, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaCalendarAlt, FaBullhorn } from 'react-icons/fa';

const contactData = [
  {
    name: "Instagram",
    info: "@data_polaris",
    link: "https://www.instagram.com/data_polaris?igsh=Zzdobm5tb2NiY2Vk",
    class: "card-instagram",
    icon: FaInstagram
  },
  {
    name: "LinkedIn",
    info: "Club Data Polaris",
    link: "https://www.linkedin.com/company/club-data-polaris/",
    class: "card-linkedin",
    icon: FaLinkedin
  },
  {
    name: "WhatsApp",
    info: "Join Community",
    link: "https://chat.whatsapp.com/DYS9BFXhNcEHTHS4T2H8Qp?mode=ems_wa_t",
    class: "card-whatsapp",
    icon: FaWhatsapp
  },
  {
    name: "Email",
    info: "datapolaris.cse.rcpit@gmail.com",
    link: "mailto:datapolaris.cse.rcpit@gmail.com",
    class: "card-email",
    icon: FaEnvelope
  }
];

export default function Contact() {
  return (
    <section id="contact" className="standard-section overflow-hidden">

      {/* Persistent Section Identity Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center opacity-[0.015] pointer-events-none select-none z-0">
        <span className="text-[15vw] font-black text-white whitespace-nowrap tracking-[0.3em]">STAY_CONNECTED</span>
      </div>

      <div className="max-w-7xl w-full mx-auto relative z-10 flex flex-col items-center justify-center gap-20">

        {/* Heading Section */}
        <div className="section-heading-wrapper !mb-0">
          <div className="inline-block relative">
            <motion.h2
              animate={{
                textShadow: [
                  "0 0 10px rgba(255,0,51,0.3)",
                  "0 0 30px rgba(255,0,51,0.7)",
                  "0 0 10px rgba(255,0,51,0.3)"
                ],
                scale: [1, 1.02, 1]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-white font-roboto-slab font-black text-3xl md:text-5xl uppercase tracking-wider"
            >
              Connect With Us
            </motion.h2>
            <div className="mt-4 h-[2px] w-full bg-gradient-to-r from-transparent via-neon-red to-transparent shadow-[0_0_20px_#FF0033]" />
          </div>
        </div>

        <div className="contact-container-custom w-full">
          {/* Left: Event Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="event-info-panel-v2"
          >
            <div className="info-row-v2">
              <div className="info-icon-v2"><FaMapMarkerAlt /></div>
              <div className="info-text-v2">
                <h4>Venue</h4>
                <p>R C Patel Institute of Technology, Shirpur</p>
              </div>
            </div>
            <div className="info-row-v2">
              <div className="info-icon-v2"><FaBullhorn /></div>
              <div className="info-text-v2">
                <h4>Event</h4>
                <p>Converges2026</p>
              </div>
            </div>
            <div className="info-row-v2">
              <div className="info-icon-v2"><FaCalendarAlt /></div>
              <div className="info-text-v2">
                <h4>Dates</h4>
                <p>6th & 7th March</p>
              </div>
            </div>

            {/* Subtle glow behind icons */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-32 h-64 bg-neon-red/[0.03] blur-[60px] rounded-full" />
          </motion.div>

          {/* Right: Social Cards Grid */}
          <div className="contact-grid-v2">
            {contactData.map((contact, idx) => (
              <motion.a
                key={idx}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`contact-card-v2 ${contact.class}`}
              >
                <div className="card-icon-v2">
                  <contact.icon />
                </div>
                <h3 className="card-label-v2">{contact.name}</h3>
                <p className="card-sub-v2">{contact.info}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
