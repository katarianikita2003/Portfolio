import React from 'react';
import { motion } from 'framer-motion';

// TODO: Move these services to src/data/portfolio.json in the next iteration
const SERVICES_DATA = [
  {
    title: "Backend Development",
    summary: "Architecting high-throughput REST & WebSocket APIs, secure authentication systems, and optimized database queries.",
    tech: "FastAPI · Node.js · Express · MongoDB · SQL · API Design",
    details: [
      "Designed and coded high-frequency arbitrage algorithms and trading bots with Balancer Flash Loans.",
      "Engineered secure and scalable microservice architectures with comprehensive testing pipelines."
    ]
  },
  {
    title: "AI & LangChain Engineering",
    summary: "Building autonomous agentic workflows, multi-agent coordination states, and custom RAG search pipelines.",
    tech: "LangGraph · LangChain · Claude / Gemini · FAISS · Vector Search",
    details: [
      "Created a 6-stage autonomous job board agent that scrapes, tailors resumes, and applies in real time.",
      "Chained compliance pipelines with vision, retrieval, risk, and report generation agents."
    ]
  },
  {
    title: "Frontend & Mobile Applications",
    summary: "Crafting beautiful, interactive dashboards and native mobile user experiences with clean state management.",
    tech: "React 18 · TypeScript · React Native · Expo · Tailwind CSS · Redux",
    details: [
      "Developed biometric authentication app interfaces utilizing ZKP attendance verification structures.",
      "Built responsive DeFi yield optimizer dashboards connected to Web3 client frameworks."
    ]
  },
  {
    title: "Smart Contracts & Cloud Infrastructure",
    summary: "Authoring audited Solidity protocols, implementing cross-chain standard CCIPs, and containerizing web servers.",
    tech: "Solidity · Chainlink CCIP · Hardhat · Truffle · Docker · CI/CD",
    details: [
      "Programmed ERC-4626 smart contract yield vaults with dynamic automated rebalancing strategies.",
      "Utilized Chainlink CCIP and CCIP Functions to synchronize state variables cross-chain."
    ]
  }
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="skills" // Using 'skills' id as mapped in Navbar, containing skills grid & services list
      className="w-full py-24 bg-darkBg text-gray-300 border-t border-borderGray scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-xs font-bold tracking-widest text-[#EC4899] uppercase block mb-3 font-kanit">
            03 / CAPABILITIES
          </span>
          <h2 className="chrome-heading text-4xl md:text-5xl font-extrabold tracking-tight uppercase leading-tight font-kanit">
            SERVICES & EXPERTISE
          </h2>
        </div>

        {/* Numbered Row Design matching Experience Section */}
        <div className="space-y-12">
          {SERVICES_DATA.map((service, index) => {
            const rowNumber = String(index + 1).padStart(2, '0');

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative pb-12 border-b border-borderGray last:border-b-0"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  
                  {/* Number Column */}
                  <div className="md:col-span-2">
                    <span className="font-kanit font-extrabold text-5xl md:text-6xl text-[#2C2C2C] group-hover:text-accentOrange/40 transition-colors duration-300 block">
                      {rowNumber}
                    </span>
                  </div>

                  {/* Service Details Column */}
                  <div className="md:col-span-10 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <h3 className="text-xl md:text-2xl font-bold font-kanit text-white tracking-wide">
                        {service.title}
                      </h3>
                      
                      {/* Monospace Tech Badge */}
                      <div>
                        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider font-mono rounded-full border border-borderGray bg-cardBg text-[#F97316]">
                          {service.tech}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-400 font-kanit text-base leading-relaxed">
                      {service.summary}
                    </p>

                    {/* Service bullet items */}
                    <ul className="mt-4 space-y-2 list-none">
                      {service.details.map((detail, idx) => (
                        <li
                          key={idx}
                          className="flex items-start text-sm text-gray-400 leading-relaxed font-kanit"
                        >
                          <span className="text-[#F97316] mr-2.5 mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accentOrange" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
