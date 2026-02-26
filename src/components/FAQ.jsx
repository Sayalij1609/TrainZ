import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus } from 'react-icons/fa';

const faqData = [
  {
    question: "Who can participate in TrainZ?",
    answer: "TrainZ is open to all undergraduate students across branches. Participants must register in teams as per the event guidelines."
  },
  {
    question: "What is the team size?",
    answer: "Each team must consist of 4 members. No individual participation is allowed."
  },
  {
    question: "Is the event online or offline?",
    answer: "TrainZ will be conducted in offline mode as part of Converges26 at the college campus."
  },
  {
    question: "Do we need to bring our own laptops?",
    answer: "No , participants no need to carry their Laptops."
  },
  {
    question: "What skills are required to participate?",
    answer: "Basic knowledge of coding, logical thinking, problem-solving, and teamwork is recommended. AI interaction and strategic thinking will also be tested."
  },
  {
    question: "How many rounds are there?",
    answer: "The event consists of three elimination rounds conducted across two days."
  },
  {
    question: "Will certificates be provided?",
    answer: "Yes, certificates will be provided to all finalists and winners."
  },
  {
    question: "Is prior registration mandatory?",
    answer: "Yes, all teams must register through the official Unstop link before the deadline."
  },
  {
    question: "What happens if a team member is absent?",
    answer: "All team members are expected to be present. Absence may lead to disqualification depending on event rules."
  },
  {
    question: "Where can we contact for further queries?",
    answer: "You can reach out through the official Data Polaris Instagram page or the contact details mentioned in the Contact section."
  }
];

const FAQItem = ({ item, isOpen, toggle }) => {
  return (
    <div className={`faq-item ${isOpen ? 'active' : ''}`}>
      <button className="faq-question-btn" onClick={toggle}>
        <h3>{item.question}</h3>
        <div className="faq-icon-wrapper">
          <FaPlus />
        </div>
      </button>
      <div className="faq-answer-wrapper">
        <div className="faq-answer">
          {item.answer}
        </div>
      </div>
    </div>
  );
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="standard-section overflow-hidden text-center">

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center justify-center">

        {/* Heading Section */}
        <div className="section-heading-wrapper">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <h2 className="text-white font-roboto-slab font-black text-4xl md:text-5xl uppercase tracking-wider mb-4">
              Frequently Asked <span className="text-neon-red">Questions</span>
            </h2>
            <div className="h-[2px] w-64 bg-gradient-to-r from-transparent via-neon-red to-transparent shadow-[0_0_20px_#FF0033]" />
            <p className="mt-6 tech-readout text-[10px] tracking-[1.2em] text-white/40 uppercase">Before You Enter The Metro</p>
          </motion.div>
        </div>

        {/* FAQ Accordion Container */}
        <div className="faq-container">
          {faqData.map((item, index) => (
            <FAQItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              toggle={() => toggleFAQ(index)}
            />
          ))}
        </div>

        {/* Footnote */}
        <div className="mt-32 text-center opacity-10">
          <p className="tech-readout text-[8px] tracking-[2em]">SUPPORT_MODULE_ACTIVE_V.2.0</p>
        </div>
      </div>
    </section>
  );
}
