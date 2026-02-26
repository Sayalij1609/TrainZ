import { motion } from 'framer-motion';
import { FaBiohazard, FaTrain, FaSkull } from 'react-icons/fa';

const rounds = [
  {
    id: 1,
    title: "Round 1: The Zombie Zone",
    subtitle: "Infection Detection",
    description: "A survival-based elimination round testing coordination, speed, and teamwork through three challenges:",
    details: [
      "Creepy Footprints, where teams navigate a marked path while safeguarding puzzle pieces and assembling them at the end.",
      "Graveyard Stacking, a fast-paced cup stacking face-off against an opposing team.",
      "Cursed Cups, a rope-coordination task requiring teams to lift and move a cup without direct contact."
    ],

    elimination: "High Mortality Rate",
    icon: FaBiohazard,
    color: "#FF0033"
  },
  {
    id: 2,
    title: "Round 2: The Great Busan Run",
    subtitle: "Metro Escape",
    description: "",
    details: [
      "A high-energy campus survival race designed in a sequential scavenger hunt format. Teams must solve chained puzzles at each location to unlock the next destination while strategically avoiding “Zombie Active” hazard zones.",
      "Teams must reach the final destination, decode the hidden password, and use it to successfully access the Round 3 login window."
    ],

    elimination: "Speed & Strategy dependent",
    icon: FaTrain,
    color: "#00D4FF"
  },
  {
    id: 3,
    title: "Round 3: Undead Execution",
    subtitle: "The Last Station",
    description: "",
    details: [
      "The final survival battleground inspired by Train to Busan, where strategy meets technical mastery.",
      "This round features two high-intensity challenges one testing intelligent AI interaction under strict constraints, and the other pushing teams through a themed, time-bound coding showdown.",
      "Precision, adaptability, and execution will determine the ultimate survivors."
    ],

    elimination: "Ultimate Survivor",
    icon: FaSkull,
    color: "#FFFF00"
  }
];

const RoundCard = ({ round, index }) => (
  <motion.div
    className="round-card-wrapper group"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.15, duration: 0.5 }}
  >
    <div className="round-card-box">
      {/* Glow accent */}
      <div className="round-card-glow" />

      <div className="round-card-content">
        {/* Top Row: Subtitle + Icon */}
        <div className="round-card-header">
          <span className="round-card-label">{round.subtitle}</span>
          <round.icon className="round-card-icon" />
        </div>

        {/* Round Title */}
        <h3 className="round-card-title">
          {round.title}
        </h3>

        {/* Description */}
        {round.description && (
          <p className="round-card-desc">
            "{round.description}"
          </p>
        )}

        {/* List of details */}
        <div className="round-card-list-container">
          {round.details.map((detail, i) => (
            <div key={i} className="round-card-list-item">
              <div className="round-card-bullet" />
              <span>{detail}</span>
            </div>
          ))}
        </div>

        {/* Footer Metadata */}
        <div className="round-card-footer">
          <div className="round-card-meta">
            <span className="round-card-meta-label"></span>
            <span className="round-card-meta-value">{round.duration}</span>
          </div>
          <div className="round-card-meta round-card-meta-right">
            <span className="round-card-meta-label">CRITERIA</span>
            <span className="round-card-meta-value round-card-meta-criteria">{round.elimination}</span>
          </div>
        </div>
      </div>

      {/* Decorative Scanline */}
      <div className="round-card-scanline">
        <div className="round-card-scanline-inner" />
      </div>
    </div>

    {/* Vertical connector from card to node */}
    <div className="round-connector-line" />

    {/* Timeline Node */}
    <div className="round-node">
      <span>{index + 1}</span>
    </div>
  </motion.div>
);

export default function Rounds() {
  return (
    <section id="rounds" className="rounds-section">
      <div className="rounds-inner">

        {/* Heading Section */}
        <div className="section-heading-wrapper">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="rounds-heading">
              Mission <span className="text-neon-red">Progression</span>
            </h2>
            <div className="rounds-heading-line" />
            <p className="rounds-heading-sub">Survival_Path_Initiated</p>
          </motion.div>
        </div>

        {/* Cards Row */}
        <div className="rounds-cards-row">
          {rounds.map((round, index) => (
            <RoundCard key={round.id} round={round} index={index} />
          ))}
        </div>

        {/* Horizontal Timeline Line (sits behind the nodes) */}
        <div className="rounds-timeline-track">
          <div className="rounds-timeline-line" />
        </div>

        {/* Grounding Detail */}
        <div className="rounds-footer-detail">
          <p className="tech-readout">METRO_SECTOR_GRID_SYSTEM_V.3</p>
        </div>
      </div>
    </section>
  );
}
