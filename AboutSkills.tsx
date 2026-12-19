"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  GraduationCap,
  LineChart,
  MapPin,
  Target,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/Sections";

/* ────────────────────────────────────────────────────────────
   ABOUT
   ──────────────────────────────────────────────────────────── */

const facts: { icon: LucideIcon; label: string; value: string }[] = [
  {
    icon: Target,
    label: "Focus",
    value: "Data Science · Machine Learning · Generative AI",
  },
  {
    icon: GraduationCap,
    label: "Background",
    value: "Artificial Intelligence & Data Science",
  },
  {
    icon: MapPin,
    label: "Based in",
    value: "Nagpur, Maharashtra, India",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

export function About() {
  return (
    <section id="about" className="section-padding border-t border-white/10">
      <div className="container-main">
        <SectionHeading number="01" title="A little about me." subtitle="About" />

        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          {/* Left: the story */}
          <div>
            <motion.p
              {...fadeUp}
              transition={{ duration: 0.6 }}
              className="max-w-2xl text-2xl leading-relaxed text-neutral-200 sm:text-3xl sm:leading-[1.35]"
            >
              I&apos;m Anshuman Gudhewar, and I build things with data —
              cleaning it, questioning it, then turning it into models and
              applications people can actually use.
            </motion.p>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-8 max-w-2xl space-y-5 text-base leading-8 text-neutral-400"
            >
              <p>
                My work so far sits where analytics meets machine learning:
                exploratory analysis, customer segmentation, churn prediction
                and dashboards built on real datasets. I care more about
                understanding the problem than about the model score.
              </p>
              <p>
                I&apos;m now moving towards Generative AI — large language
                models, embeddings, retrieval-augmented generation and AI
                agents — because that is where the applications I want to build
                next actually live.
              </p>
              <p>
                I learn by building. Every project here started as a question I
                could not answer yet.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {facts.map((fact, index) => {
                const Icon = fact.icon;
                return (
                  <motion.div
                    key={fact.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="border border-white/10 bg-white/[0.02] p-5"
                  >
                    <Icon size={18} className="mb-4 text-blue-300" />
                    <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                      {fact.label}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-neutral-300">
                      {fact.value}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: portrait frame (photo slot) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden border border-white/10 bg-gradient-to-br from-blue-500/10 via-violet-500/5 to-black">
              <div className="grid-lines flex aspect-[4/5] items-center justify-center">
                {/* TODO: replace this block with next/image once the photo exists */}
                <div className="text-center">
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-white/[0.03]">
                    <span className="text-2xl font-semibold tracking-[0.15em] text-neutral-300">
                      AG
                    </span>
                  </div>
                  <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-neutral-500">
                    Portrait
                  </p>
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/10 bg-black/60 px-5 py-3 backdrop-blur-xl">
                <span className="text-xs text-neutral-400">Anshuman Gudhewar</span>
                <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Open to work
                </span>
              </div>
            </div>

            <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-violet-500/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-blue-500/10 blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
/* ────────────────────────────────────────────────────────────
   SKILLS
   ──────────────────────────────────────────────────────────── */

type Level = "Hands-on" | "Working knowledge" | "Learning";

// Honest self-assessment: the bar length reflects how much of the work
// Anshuman has done with the tool, not a percentage score.
const levelWidth: Record<Level, number> = {
  "Hands-on": 72,
  "Working knowledge": 52,
  Learning: 30,
};

type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: { name: string; level: Level }[];
};

const skillGroups: SkillGroup[] = [
  {
    title: "Data Analytics",
    icon: LineChart,
    skills: [
      { name: "Python", level: "Hands-on" },
      { name: "SQL", level: "Working knowledge" },
      { name: "Pandas", level: "Hands-on" },
      { name: "NumPy", level: "Working knowledge" },
      { name: "Excel", level: "Hands-on" },
      { name: "Power BI", level: "Learning" },
      { name: "EDA", level: "Hands-on" },
    ],
  },
  {
    title: "Machine Learning",
    icon: BrainCircuit,
    skills: [
      { name: "Scikit-learn", level: "Working knowledge" },
      { name: "Regression", level: "Working knowledge" },
      { name: "Classification", level: "Working knowledge" },
      { name: "Clustering", level: "Hands-on" },
      { name: "Model Evaluation", level: "Working knowledge" },
    ],
  },
  {
    title: "Development",
    icon: Code2,
    skills: [
      { name: "FastAPI", level: "Working knowledge" },
      { name: "MySQL", level: "Working knowledge" },
      { name: "Git & GitHub", level: "Hands-on" },
      { name: "Docker", level: "Learning" },
    ],
  },
  {
    title: "Data Tools",
    icon: Database,
    skills: [
      { name: "Matplotlib", level: "Hands-on" },
      { name: "Seaborn", level: "Hands-on" },
      { name: "Jupyter Notebook", level: "Hands-on" },
      { name: "Data Cleaning", level: "Hands-on" },
    ],
  },
];

function SkillCard({ group, index }: { group: SkillGroup; index: number }) {
  const Icon = group.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden border border-white/10 bg-white/[0.02] p-7 transition-colors duration-300 hover:border-blue-400/40"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-blue-500/0 blur-3xl transition-colors duration-500 group-hover:bg-blue-500/10" />

      <div className="relative mb-7 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center border border-white/10 bg-white/[0.03] text-blue-300">
          <Icon size={19} />
        </span>
        <h3 className="text-lg font-medium">{group.title}</h3>
      </div>

      <ul className="relative space-y-4">
        {group.skills.map((skill, skillIndex) => (
          <li key={skill.name}>
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <span className="text-sm text-neutral-300">{skill.name}</span>
              <span className="shrink-0 text-[9px] uppercase tracking-[0.15em] text-neutral-500">
                {skill.level}
              </span>
            </div>
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${levelWidth[skill.level]}%` }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  duration: 0.9,
                  ease: "easeOut",
                  delay: 0.2 + skillIndex * 0.06,
                }}
                className="h-full rounded-full bg-gradient-to-r from-blue-400 to-violet-400"
              />
            </div>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section-padding border-t border-white/10">
      <div className="container-main">
        <SectionHeading number="02" title="Tools I work with." subtitle="Skills" />

        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <SkillCard key={group.title} group={group} index={index} />
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-neutral-500">
            Levels are self-assessed, not certifications.{" "}
            <span className="text-neutral-400">Hands-on</span> = built projects
            with it · <span className="text-neutral-400">Working knowledge</span>{" "}
            = used it with some guidance ·{" "}
            <span className="text-neutral-400">Learning</span> = studying it now.
          </p>
          <a
            href="#projects"
            className="shrink-0 text-xs text-blue-300 transition hover:text-blue-200"
          >
            See it in the projects →
          </a>
        </div>
      </div>
    </section>
  );
}
