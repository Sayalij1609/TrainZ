import { motion } from 'framer-motion';

const survivalSchedule = [
  {
    id: 1,
    title: "Round 1: The Zombie Zone",
    date: "6th March",
    time: "10:00 AM Onwards",
    description: "A survival elimination round testing coordination, speed, and teamwork through three intense challenges: Creepy Footprints, Graveyard Stacking, and Cursed Cups.",
    objective: "Filter teams based on speed, strategy, and synchronization."
  },
  {
    id: 2,
    title: "Round 2: The Great Busan Run",
    date: "7th March",
    time: "10:00 AM – 12:00 PM",
    description: "A high-energy campus scavenger hunt where teams solve chained puzzles, avoid hazard zones, and unlock the final password to access Round 3..",
    objective: "Strategic thinking, structured problem-solving, execution under time limits."
  },
  {
    id: 3,
    title: "Round 3: Undead Execution",
    date: "7th March",
    time: "1:00 PM – 4:00 PM",
    description: "The final battleground combining AI interaction and a time-bound coding showdown. Strategy, precision, and execution decide the ultimate survivors.",
    objective: "Compete head-to-head and emerge as the ultimate TrainZ champions."
  }
];

const TimelineNode = ({ item, index }) => {
  const isLeft = index % 2 === 0;

  return (
    <div className={`timeline-checkpoint ${isLeft ? 'checkpoint-left' : 'checkpoint-right'}`}>

      {/* Metro Node Checkpoint */}
      <div className="metro-node">
        <span>{index + 1}</span>
      </div>

      <motion.div
        className="tech-card group"
        whileHover={{ scale: 1.02 }}
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="tech-circle circle-top" />
        <div className="tech-circle circle-bottom" />
        <div className="tech-card-inner bg-neon-red/[0.05] border-neon-red/10 hover:bg-neon-red/[0.08] transition-all duration-300">

          <div className="flex flex-col w-full h-full">
            {/* Top Info: Date & Time */}
            <div className="flex justify-between items-center mb-6 w-full px-1">
              <span className="date-highlight uppercase">{item.date}</span>
              <span className="time-highlight uppercase">{item.time}</span>
            </div>

            {/* Round Title */}
            <h3 className="round-card-title group-hover:text-neon-red transition-colors duration-300">
              {item.title}
            </h3>

            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-neon-red/30 to-transparent mb-6" />

            {/* Description */}
            <p className="round-card-desc">
              {item.description}
            </p>

            {/* Objective Section */}
            <div className="mt-4 p-5 bg-white/[0.03] border-l-2 border-neon-red/40 rounded-sm">
              <span className="round-card-label !mb-3 block text-[9px]">MISSION_OBJECTIVE</span>
              <p className="text-[14px] text-gray-300 font-roboto-slab leading-relaxed italic">
                {item.objective}
              </p>
            </div>

            {/* Tactical Footer */}
            <div className="mt-auto pt-8 border-t border-white/5 w-full flex justify-between items-center opacity-40">
              <span className="tech-readout text-[8px] tracking-[0.4em]">STATION_0{index + 1}</span>
              <span className="tech-readout text-[8px] tracking-[0.4em]">UPLINK_STATUS: LIVE</span>
            </div>
          </div>

          {/* Decorative Scanline */}
          <div className="absolute inset-x-0 bottom-4 px-8 opacity-20 group-hover:opacity-100 transition-opacity">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-neon-red to-transparent" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function Timeline() {
  return (
    <section id="timeline" className="timeline-vertical-section py-20 px-6 overflow-hidden">

      {/* Structural Decorative Element */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="vertical-track-beam" />
      </div>

      <div className="max-w-7xl w-full relative z-10 flex flex-col items-center">

        {/* Heading Section */}
        <div className="section-heading-wrapper">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white font-roboto-slab font-black text-4xl md:text-5xl uppercase tracking-wider mb-4">
              Event <span className="text-neon-red">Timeline</span>
            </h2>
            <div className="h-[2px] w-64 mx-auto bg-gradient-to-r from-transparent via-neon-red to-transparent shadow-[0_0_20px_#FF0033]" />
            <p className="mt-6 tech-readout text-[10px] tracking-[1.2em] text-white/40 uppercase">Survival_Path_Activated</p>
          </motion.div>
        </div>

        {/* Vertical Timeline Structure */}
        <div className="timeline-track-container">
          <div className="metro-line" />

          <div className="flex flex-col">
            {survivalSchedule.map((item, index) => (
              <TimelineNode key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>

        {/* Grounding Detail */}
        <div className="mt-20 text-center opacity-10">
          <p className="tech-readout text-[8px] tracking-[2em]">TEMPORAL_GRID_DATA_S.04</p>
        </div>
      </div>
    </section>
  );
}
