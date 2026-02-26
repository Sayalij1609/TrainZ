import { motion } from 'framer-motion';
import { FaTrophy, FaMedal, FaAward } from 'react-icons/fa';

const prizeData = [
  {
    rank: 1,
    title: "1st Winner",
    amount: "Prize Amount To Be Announced",
    description: "The ultimate survivor's reward for mastering the grid and reaching the final station.",
    icon: FaTrophy,
    glowClass: "glow-gold",
    wrapperClass: "rank-1-wrapper"
  },
  {
    rank: 2,
    title: "2nd Winner",
    amount: "Revealing Soon",
    description: "Exceptional performance in technical and strategic survival challenges.",
    icon: FaMedal,
    glowClass: "glow-silver",
    wrapperClass: "rank-2-wrapper"
  },
  {
    rank: 3,
    title: "3rd Winner",
    amount: "Revealing Soon",
    description: "Demonstrative resilience and teamwork throughout the infection zones.",
    icon: FaAward,
    glowClass: "glow-bronze",
    wrapperClass: "rank-3-wrapper"
  }
];

const PrizeCard = ({ item }) => (
  <div className={`prize-card-wrapper ${item.wrapperClass}`}>
    {item.rank === 1 && <div className="victory-spotlight" />}
    <motion.div
      className={`tech-card ${item.glowClass} group`}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="tech-circle circle-top" />
      <div className="tech-circle circle-bottom" />
      <div className="tech-card-inner">

        <div className="flex flex-col items-center text-center w-full h-full">
          {/* Trophy Icon */}
          <div className="mb-6 relative">
            <item.icon className={`text-5xl ${item.rank === 1 ? 'text-yellow-400' : item.rank === 2 ? 'text-gray-300' : 'text-orange-500'}`} />
            {item.rank === 1 && (
              <motion.div
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-yellow-400/20 blur-xl rounded-full"
              />
            )}
          </div>

          <span className="round-card-label !mb-2">RANK_0{item.rank}</span>

          <h3 className="text-2xl font-roboto-slab font-black text-white mb-2 uppercase tracking-widest">
            {item.title}
          </h3>

          <div className="prize-amount-placeholder">
            {item.amount}
          </div>

          <div className="h-[1px] w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />

          <p className="text-gray-400 font-roboto-slab text-sm leading-relaxed mb-8">
            {item.description}
          </p>

          {/* Tactical Footer */}
          <div className="mt-auto pt-4 border-t border-white/5 w-full flex justify-center opacity-30">
            <span className="tech-readout text-[8px] tracking-[0.4em]">REWARD_CACHE_V.4</span>
          </div>
        </div>

        {/* Decorative Scanline */}
        <div className="absolute inset-x-0 bottom-4 px-8 opacity-20 group-hover:opacity-100 transition-opacity">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
      </div>
    </motion.div>
  </div>
);

export default function Prizes() {
  return (
    <section id="prizes" className="standard-section overflow-hidden">

      <div className="w-full relative z-10 flex flex-col items-center">

        {/* Heading Section */}
        <div className="section-heading-wrapper">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <h2 className="text-white font-roboto-slab font-black text-4xl md:text-5xl uppercase tracking-wider mb-4">
              Victory <span className="text-neon-red">Rewards</span>
            </h2>
            <div className="h-[2px] w-64 bg-gradient-to-r from-transparent via-neon-red to-transparent shadow-[0_0_20px_#FF0033]" />
            <p className="mt-6 tech-readout text-[10px] tracking-[1.2em] text-white/40 uppercase">Only_The_Strongest_Survive</p>
          </motion.div>
        </div>

        {/* Podium Layout View */}
        <div className="prizes-podium-container px-6">
          {prizeData.map((item) => (
            <PrizeCard key={item.rank} item={item} />
          ))}
        </div>

        {/* Footnote */}
        <div className="mt-32 text-center opacity-10">
          <p className="tech-readout text-[8px] tracking-[2em]">VICTORY_CACHE_SYSTEM_V.4.2</p>
        </div>
      </div>
    </section>
  );
}
