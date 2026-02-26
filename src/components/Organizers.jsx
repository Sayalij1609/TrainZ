import { motion } from 'framer-motion';
import { FaPhoneAlt, FaUserTie, FaUserShield, FaUserEdit, FaUser } from 'react-icons/fa';

// Import Images from Assets
import sudarshanImg from '../assets/Sudarshan Bhosale.jpeg';
import sayaliImg from '../assets/Sayali Jadhav.jpeg';
import pareshImg from '../assets/Paresh Mahirao.jpeg';
import riyaImg from '../assets/Riya Deshmukh.jpeg';
import pushprajImg from '../assets/Pranav Sutar.jpeg';
import ashnaImg from '../assets/Ashna Pinjari.jpeg';

const teamData = {
  leadership: [
    {
      name: "SUDARSHAN BHOSALE",
      role: "Head",
      contact: "9881087195",
      type: "head",
      image: sudarshanImg,
      icon: FaUserTie
    },
    {
      name: "SAYALI JADHAV",
      role: "Co-Head",
      contact: "9359582185",
      type: "co-head",
      image: sayaliImg,
      icon: FaUserTie
    }
  ],
  organizers: [
    {
      name: "PARESH MAHIRRAO",
      role: "Organizer",
      contact: "9767319522",
      image: pareshImg,
      icon: FaUserShield
    },
    {
      name: "PRANAV SUTAR",
      role: "Organizer",
      contact: "7350102935",
      image: pushprajImg,
      icon: FaUserShield
    },
    {
      name: "RIYA DESHMUKH",
      role: "Organizer",
      contact: "9503374645",
      image: riyaImg,
      icon: FaUserShield
    },
    {
      name: "ASHNA PINJARI",
      role: "Organizer",
      contact: "9975701297",
      image: ashnaImg,
      icon: FaUserEdit
    }
  ]
};

const MemberCard = ({ member, isLeadership = false }) => {
  const cardClass = isLeadership
    ? (member.type === 'head' ? 'head-card' : 'co-head-card')
    : 'organizer-card';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className={`organizers-card ${cardClass}`}
    >
      <div className="member-photo-wrapper">
        <div className="member-photo-inner">
          {member.image ? (
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <FaUser className="text-white/20 text-4xl" />
          )}
        </div>
      </div>

      <h3 className="member-name">{member.name}</h3>
      <div className="member-role-badge">{member.role}</div>

      <a href={`tel:${member.contact}`} className="member-contact-link">
        <FaPhoneAlt className="text-xs" />
        <span>{member.contact}</span>
      </a>

      {/* Subtle background element */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
    </motion.div>
  );
};

export default function Organizers() {
  return (
    <section id="organizers" className="standard-section overflow-hidden">

      <div className="max-w-7xl w-full mx-auto px-6 relative z-10 flex flex-col items-center justify-center">

        {/* Heading Section */}
        <div className="section-heading-wrapper">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <h2 className="text-white font-roboto-slab font-black text-4xl md:text-5xl uppercase tracking-wider mb-4">
              Organizing <span className="text-neon-red">Team</span>
            </h2>
            <div className="h-[2px] w-64 bg-gradient-to-r from-transparent via-neon-red to-transparent shadow-[0_0_20px_#FF0033]" />
            <p className="mt-6 tech-readout text-[10px] tracking-[1.2em] text-white/40 uppercase">Powered by Data Polaris</p>
          </motion.div>
        </div>

        {/* Grid Container */}
        <div className="organizers-grid-container">
          {/* Leadership Row */}
          <div className="leadership-row">
            {teamData.leadership.map((member, idx) => (
              <MemberCard key={idx} member={member} isLeadership={true} />
            ))}
          </div>

          {/* Organizers Grid */}
          <div className="organizers-grid">
            {teamData.organizers.map((member, idx) => (
              <MemberCard key={idx} member={member} />
            ))}
          </div>
        </div>

        {/* Footnote */}
        <div className="mt-32 text-center opacity-10">
          <p className="tech-readout text-[8px] tracking-[2em]">CORE_TEAM_ID_VERIFIED_V.1.0</p>
        </div>
      </div>
    </section>
  );
}
