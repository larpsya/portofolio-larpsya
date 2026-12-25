"use client";

import Image from "next/image";

interface SkillsProps {
  dict: {
    title: string;
    accent: string;
  };
}

const topRowSkills = [
  { name: "Vyper", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vyper/vyper-original.svg" },
  { name: "Hardhat", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/hardhat/hardhat-original.svg" },
  { name: "Solidity", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/solidity/solidity-original.svg" },
];

const bottomRowSkills = [
  { name: "Git", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
  { name: "Lua", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/lua/lua-original.svg" },
];

export default function Skills({ dict }: SkillsProps) {
  return (
    <section id="skills" className="py-10">
      <div className="text-center mb-16 relative z-20">
        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-brand-text">
          {dict.title} <span className="text-brand-pink">{dict.accent}</span>.
        </h2>
      </div>
      <div className="relative mx-auto flex max-w-4xl flex-col gap-4 overflow-hidden">
        <SkillMarquee skills={topRowSkills} direction="left" />
        <SkillMarquee skills={bottomRowSkills} direction="right" />
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-brand-bg to-transparent md:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-brand-bg to-transparent md:w-24" />
      </div>
      <style>{`
        @keyframes scroll-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        .animate-scroll {
          animation: scroll-left 10s linear infinite;
        }
        .animate-scroll-reverse {
          animation: scroll-right 6s linear infinite;
        }
        .pause-on-hover:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-scroll,
          .animate-scroll-reverse {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

function SkillMarquee({
  skills,
  direction,
}: {
  skills: typeof topRowSkills;
  direction: "left" | "right";
}) {
  const animationClass =
    direction === "left" ? "animate-scroll" : "animate-scroll-reverse";
  const itemClass = "flex shrink-0 gap-2 pr-2 md:gap-4 md:pr-4";
  const loopedSkills = [...skills, ...skills, ...skills, ...skills];

  return (
    <>
      <div className="sr-only">
        {skills.map((skill) => (
          <span key={skill.name}>{skill.name} </span>
        ))}
      </div>
      <div className="overflow-hidden">
        <div
          aria-hidden="true"
          className={`flex w-max ${animationClass} pause-on-hover py-2`}
        >
          {Array.from({ length: 2 }, (_, groupIndex) => (
            <div key={groupIndex} className={itemClass}>
              {loopedSkills.map((skill, index) => (
                <SkillCard key={`${groupIndex}-${index}`} skill={skill} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function SkillCard({ skill }: { skill: { name: string; img: string } }) {
  return (
    <div className="group flex items-center gap-2 px-3 py-4 md:gap-3 md:px-6 bg-white/60 backdrop-blur-md border border-brand-text/10 rounded-[24px] shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-brand-purple/30 hover:bg-white transition-all duration-300">
      <Image
        src={skill.img}
        alt=""
        aria-hidden="true"
        width={24}
        height={24}
        unoptimized
        className="w-6 h-6 object-contain drop-shadow-sm"
      />
      <span className="font-bold text-brand-text group-hover:text-brand-purple text-sm md:text-lg whitespace-nowrap transition-colors duration-300">
        {skill.name}
      </span>
    </div>
  );
}