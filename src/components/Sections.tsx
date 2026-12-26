"use client";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  BrainCircuit,
  Database,
  LineChart,
  Code2,
  Lightbulb,
  Search,
  Workflow,
  Mail,
} from "lucide-react";

// SKILLS


 
const skillGroups = [
  {
    title: "Data Analytics",
    subtitle: "Transforming data into insights",
    icon: LineChart,
    skills: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Excel",
      "Power BI",
      "EDA",
      "Data Cleaning",
      "Data Visualization",
    ],
  },
  {
    title: "Machine Learning",
    subtitle: "Building data-driven models",
    icon: BrainCircuit,
    skills: [
      "Scikit-learn",
      "Regression",
      "Classification",
      "Clustering",
      "Feature Engineering",
      "Model Evaluation",
      "XGBoost",
    ],
  },
  {
    title: "Programming & Databases",
    subtitle: "Developing practical solutions",
    icon: Code2,
    skills: [
      "Python",
      "C",
      "MySQL",
      "MongoDB",
      "FastAPI",
      "Git",
      "GitHub",
    ],
  },
  {
    title: "Visualization & Tools",
    subtitle: "Exploring, analyzing and presenting data",
    icon: Database,
    skills: [
      "Matplotlib",
      "Seaborn",
      "Jupyter Notebook",
      "VS Code",
      "Streamlit",
      "Power BI",
    ],
  },
];



// PROJECTS


const projects = [
  {
    number: "01",
    title: "Customer Segmentation",
    category: "Machine Learning · Unsupervised Learning",
    description:
      "Analyzed customer data and applied clustering techniques to discover customer segments. Explored dimensionality reduction and developed a project workflow for customer segmentation.",
    technologies: ["Python", "Pandas", "K-Means", "PCA", "MongoDB", "FastAPI"],
    link: "https://github.com/hackerxanshuman/Customer-Segmentation",
    image: "/projects/customer-segmentation.png",
  },
  {
    number: "02",
    title: "Telco Customer Churn Prediction",
    category: "Machine Learning · Classification",
    description:
      "Built a machine learning classification project to explore customer churn prediction. Used data preprocessing, model evaluation, and an interactive Streamlit interface to present predictions.",
    technologies: ["Python", "Pandas", "Scikit-learn", "XGBoost", "Streamlit"],
    link: "https://github.com/hackerxanshuman/telco-customer-churn",
    demo: "https://telco-customer-churngit-kr58qn4merafbpv2h55qut.streamlit.app",
    image: "/projects/telco-churn.png",
  },
  {
    number: "03",
    title: "Online Retail Data Analysis",
    category: "Data Analytics · Exploratory Data Analysis",
    description:
      "Performed exploratory data analysis on online retail data, focusing on data cleaning, sales trends, customer purchasing patterns, and visual insights.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    link: "https://github.com/hackerxanshuman",
    image: "/projects/online-retail.png",
  },
  {
    number: "04",
    title: "Enterprise Data Reconciliation",
    category: "Data Engineering · Data Quality",
    description:
      "Developed a data reconciliation workflow to compare datasets, detect mismatches, and validate data consistency using Python and SQL-based analysis.",
    technologies: ["Python", "SQL", "Pandas", "Data Validation"],
    link: "https://github.com/hackerxanshuman/Enterprise-Data-Reconciliation.Project",
    image: "/projects/enterprise-reconciliation.png",
  },
];



// SECTION HEADING
export function SectionHeading({
  number,
  title,
  subtitle,
}: {
  number: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-14">
      <p className="mb-4 text-xs uppercase tracking-[0.25em] text-neutral-500">
        {number} / {subtitle}
      </p>
      <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
        {title}
      </h2>
    </div>
  );
}

// ABOUT

// ABOUT
export function About() {
  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden border-t border-white/10"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />

      <div className="container-main relative">
        <SectionHeading
          number="01"
          title="Beyond the code."
          subtitle="About Me"
        />

        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-violet-400">
              The person behind the projects
            </p>

            <h3 className="max-w-2xl text-3xl font-medium leading-tight tracking-tight text-white sm:text-5xl">
              I'm Anshuman.
              <span className="text-neutral-500">
                {" "}I turn curiosity into code and data into understanding.
              </span>
            </h3>

            
<p className="mt-8 max-w-xl text-base leading-8 text-neutral-400">
  I'm a 2026 B.Tech graduate in Artificial Intelligence
  and Data Science from KDK College of Engineering,
  Nagpur, building my career in data and intelligent
  technologies.
</p>

<p className="mt-5 max-w-xl text-base leading-8 text-neutral-400">
  I work with Python, SQL, data analysis and machine
  learning concepts to explore datasets, identify
  patterns and develop practical solutions. My
  projects include customer segmentation, churn
  prediction, retail data analysis and data
  reconciliation.
</p>

<p className="mt-5 max-w-xl text-base leading-8 text-neutral-400">
  As an aspiring AI/ML Engineer and Data Analyst,
  I'm focused on strengthening my technical
  foundation through hands-on projects, continuous
  learning and solving real-world problems.
</p>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.08] via-neutral-950 to-violet-950/30 p-8 sm:p-10">

              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />

              <div className="relative">
                <div className="mb-10 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.25em] text-neutral-500">
                    Personal Philosophy
                  </span>
                  <BrainCircuit className="text-violet-400" size={24} />
                </div>

                <h3 className="text-4xl font-semibold leading-tight sm:text-5xl">
                  Think.
                  <br />
                  <span className="text-violet-400">Build.</span>
                  <br />
                  Evolve.
                </h3>

                <div className="my-9 h-px bg-white/10" />

                <div className="space-y-5">
                  {[
                    ["01", "Curiosity", "Question everything."],
                    ["02", "Creation", "Learn by building."],
                    ["03", "Consistency", "Improve every day."],
                  ].map(([number, title, description]) => (
                    <div
                      key={number}
                      className="flex items-center gap-5"
                    >
                      <span className="text-xs text-violet-400">
                        {number}
                      </span>

                      <div>
                        <p className="text-sm font-medium text-white">
                          {title}
                        </p>
                        <p className="text-xs text-neutral-500">
                          {description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full border border-violet-500/20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}


// SKILLS
export function Skills() {
  return (
    <section
      id="skills"
      className="section-padding relative overflow-hidden border-t border-white/10"
    >
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="container-main relative">
        <SectionHeading
          number="02"
          title="My technical arsenal."
          subtitle="Skills & Technologies"
        />

        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <p className="max-w-xl leading-8 text-neutral-400">
            A growing collection of tools and technologies I use
            while exploring data, developing applications and
            building intelligent solutions.
          </p>

          <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Technologies / 2026
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden border border-white/10 bg-white/[0.02] p-7 transition-colors duration-500 hover:border-violet-400/40 hover:bg-white/[0.04] sm:p-9"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-500/0 blur-3xl transition-all duration-500 group-hover:bg-violet-500/10" />

                <div className="relative">
                  <div className="mb-8 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center border border-white/10 bg-white/[0.04] transition-all duration-500 group-hover:border-violet-400/40 group-hover:bg-violet-500/10">
                      <Icon
                        size={23}
                        className="text-neutral-300 transition-colors group-hover:text-violet-300"
                      />
                    </div>

                    <span className="text-xs tracking-widest text-neutral-600">
                      0{index + 1} / 04
                    </span>
                  </div>

                  <h3 className="text-2xl font-medium text-white">
                    {group.title}
                  </h3>

                  <p className="mb-7 mt-2 text-sm text-neutral-500">
                    {group.subtitle}
                  </p>

                  <div className="mb-7 h-px bg-white/10 transition-colors group-hover:bg-violet-400/30" />

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: 0.2 + skillIndex * 0.04,
                        }}
                        className="border border-white/10 bg-white/[0.02] px-3 py-2 text-xs text-neutral-400 transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-xs tracking-wide text-neutral-500"
        >
          Always learning. Always experimenting. Always building.
        </motion.p>
      </div>
    </section>
  );
}

// PROJECTS



export function Projects() {
  const visuals = [
    {
      icon: BrainCircuit,
      label: "CUSTOMER INTELLIGENCE",
      color: "from-violet-500/20 to-blue-500/5",
      metric: "CLUSTER ANALYSIS",
      value: "K-MEANS · PCA",
    },
    {
      icon: Database,
      label: "PREDICTIVE ANALYTICS",
      color: "from-blue-500/20 to-cyan-500/5",
      metric: "CHURN PREDICTION",
      value: "ML CLASSIFICATION",
    },
    {
      icon: LineChart,
      label: "BUSINESS INTELLIGENCE",
      color: "from-emerald-500/20 to-teal-500/5",
      metric: "RETAIL INSIGHTS",
      value: "EXPLORATORY ANALYSIS",
    },
    {
      icon: Code2,
      label: "DATA QUALITY",
      color: "from-orange-500/20 to-rose-500/5",
      metric: "DATA RECONCILIATION",
      value: "PYTHON · SQL",
    },
  ];

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden border-t border-white/10"
    >
      <div className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />

      <div className="container-main relative">
        <SectionHeading
          number="03"
          title="Ideas into reality."
          subtitle="Selected Projects"
        />

        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <p className="max-w-xl leading-8 text-neutral-400">
            A selection of hands-on projects exploring data analysis,
            machine learning, predictive modeling, and practical
            software development.
          </p>

          <a
            href="https://github.com/hackerxanshuman"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-2 text-sm text-neutral-300 transition hover:text-violet-300"
          >
            Explore GitHub
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project, index) => {
            const VisualIcon = visuals[index].icon;

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -7 }}
                className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] transition-all duration-500 hover:border-violet-400/40 hover:bg-white/[0.04] hover:shadow-[0_0_40px_rgba(139,92,246,0.08)]"
              >
                {/* PROJECT VISUAL */}
                <div
                  className={`relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br ${visuals[index].color} via-neutral-950`}
                >
                  <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:35px_35px]" />

                  <div className="absolute left-6 top-6 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-violet-400" />
                    <span className="text-[10px] tracking-[0.25em] text-neutral-400">
                      {visuals[index].label}
                    </span>
                  </div>

                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 4 + index,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative flex flex-col items-center"
                  >
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-black/40 shadow-[0_0_60px_rgba(139,92,246,0.15)] transition duration-500 group-hover:scale-110 group-hover:border-violet-400/50">
                      <VisualIcon
                        size={38}
                        className="text-neutral-200 transition-colors group-hover:text-violet-300"
                      />
                    </div>

                    <div className="mt-6 text-center">
                      <p className="text-xs tracking-[0.25em] text-neutral-500">
                        {visuals[index].metric}
                      </p>
                      <p className="mt-2 text-sm font-medium tracking-widest text-white">
                        {visuals[index].value}
                      </p>
                    </div>
                  </motion.div>

                  <span className="absolute bottom-5 right-6 text-xs text-neutral-600">
                    PROJECT / {project.number}
                  </span>
                </div>

                {/* PROJECT INFORMATION */}
                <div className="p-7 sm:p-8">
                  <p className="mb-4 text-xs uppercase tracking-[0.2em] text-violet-400">
                    {project.category}
                  </p>

                  <h3 className="mb-4 text-2xl font-medium text-white transition-colors group-hover:text-violet-200">
                    {project.title}
                  </h3>

                  <p className="min-h-20 text-sm leading-7 text-neutral-400">
                    {project.description}
                  </p>

                  <div className="my-7 h-px bg-white/10" />

                  <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                    Built With
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-neutral-400 transition hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* PROJECT LINKS */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
                    <span className="text-xs tracking-widest text-neutral-600">
                      {project.number} / 04
                    </span>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 rounded-md border border-violet-400/20 bg-violet-500/[0.05] px-4 py-3 text-sm text-white transition-all duration-300 hover:border-violet-400/50 hover:bg-violet-500/10"
                      >
                        View Repository
                        <ArrowUpRight size={17} />
                      </a>

                      {"demo" in project && project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 rounded-md border border-emerald-400/20 bg-emerald-500/[0.05] px-4 py-3 text-sm text-white transition-all duration-300 hover:border-emerald-400/50 hover:bg-emerald-500/10"
                        >
                          Live Demo
                          <ArrowUpRight size={17} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// LEARNING JOURNEY


export function Journey() {
  const topics = [
    {
      number: "01",
      title: "Deep Learning & Neural Networks",
      description:
        "Building a deeper understanding of neural networks, model architectures, backpropagation and how deep learning solves complex problems.",
      status: "Exploring",
      icon: BrainCircuit,
    },
    {
      number: "02",
      title: "Large Language Models",
      description:
        "Exploring LLM fundamentals, tokenization, model capabilities and how modern language models power intelligent applications.",
      status: "Exploring",
      icon: Code2,
    },
    {
      number: "03",
      title: "Generative AI & Prompt Engineering",
      description:
        "Learning prompt design, structured prompting and practical techniques for getting useful, reliable outputs from generative AI systems.",
      status: "Learning",
      icon: Lightbulb,
    },
    {
      number: "04",
      title: "Embeddings & Vector Search",
      description:
        "Understanding semantic embeddings, vector representations, similarity search and the foundations of knowledge retrieval.",
      status: "Learning",
      icon: Database,
    },
    {
      number: "05",
      title: "Retrieval-Augmented Generation",
      description:
        "Exploring how retrieval systems connect external knowledge with language models to build context-aware AI applications.",
      status: "Upcoming",
      icon: Search,
    },
    {
      number: "06",
      title: "AI Agents & Automation",
      description:
        "Working toward understanding AI agents, tool calling, workflow automation and systems that can perform multi-step tasks.",
      status: "Upcoming",
      icon: Workflow,
    },
  ];

  return (
    <section
      id="journey"
      className="section-padding relative overflow-hidden border-t border-white/10"
    >
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />

      <div className="container-main relative">
        <SectionHeading
          number="04"
          title="The learning never stops."
          subtitle="Learning Journey"
        />

        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <p className="max-w-xl leading-8 text-neutral-400">
            I'm continuously expanding my understanding of
            Artificial Intelligence, Machine Learning and
            emerging technologies through structured learning,
            experimentation and hands-on development.
          </p>

          <span className="text-xs uppercase tracking-[0.2em] text-violet-400">
            Continuous Evolution / 2026
          </span>
        </div>

        <div className="relative">
          <div className="absolute bottom-10 left-[19px] top-10 w-px bg-gradient-to-b from-violet-400/70 via-white/20 to-transparent sm:left-[23px]" />

          <div className="space-y-5">
            {topics.map((topic, index) => {
              const Icon = topic.icon;

              return (
                <motion.div
                  key={topic.number}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.1,
                  }}
                  className="group relative grid grid-cols-[40px_1fr] gap-4 sm:grid-cols-[48px_1fr] sm:gap-6"
                >
                  <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-violet-400/30 bg-[#0a0a0a] transition-all duration-300 group-hover:border-violet-400 group-hover:bg-violet-500/10 sm:h-12 sm:w-12">
                    <Icon
                      size={19}
                      className="text-neutral-400 transition-colors group-hover:text-violet-300"
                    />
                  </div>

                  <div className="border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 group-hover:border-violet-400/40 group-hover:bg-white/[0.04] sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs tracking-[0.2em] text-violet-400">
                        LEARNING MODULE / {topic.number}
                      </span>

                      <span
                        className={`border px-3 py-1 text-[10px] uppercase tracking-widest ${
                          topic.status === "Exploring"
                            ? "border-violet-400/30 text-violet-300"
                            : topic.status === "Learning"
                            ? "border-blue-400/30 text-blue-300"
                            : "border-white/10 text-neutral-500"
                        }`}
                      >
                        {topic.status}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-medium text-white sm:text-2xl">
                      {topic.title}
                    </h3>

                    <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-400">
                      {topic.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 border border-violet-400/20 bg-violet-500/[0.04] p-7 sm:p-9">
          <p className="text-xs uppercase tracking-[0.25em] text-violet-400">
            The mindset
          </p>

          <h3 className="mt-4 text-2xl font-medium text-white sm:text-3xl">
            Learn with purpose.
            <span className="text-neutral-500">
              {" "}Build with consistency.
            </span>
          </h3>

          <p className="mt-4 text-sm leading-7 text-neutral-400">
            This roadmap represents my ongoing learning
            interests and future development goals.
            I'm focused on turning knowledge into practical
            skills through continuous experimentation.
          </p>
        </div>
      </div>
    </section>
  );
}


// CONTACT

export function Contact() {
  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden border-t border-white/10"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />

      <div className="container-main relative">
        <SectionHeading
          number="05"
          title="Let's create something."
          subtitle="Get In Touch"
        />

        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-violet-400">
              Have an opportunity?
            </p>

            <h3 className="text-4xl font-semibold leading-tight sm:text-6xl">
              Let's turn
              <span className="text-violet-400"> ideas </span>
              into impact.
            </h3>

            <p className="mt-7 max-w-lg text-base leading-8 text-neutral-400">
              I'm open to connecting with professionals,
              discussing interesting projects and exploring
              entry-level opportunities in Data Analytics,
              Data Science and Artificial Intelligence.
            </p>

            <a
              href="mailto:anshugudhewar369@gmail.com"
              className="mt-9 inline-flex items-center gap-3 border border-violet-400/40 bg-violet-500/10 px-7 py-4 text-sm text-white transition-all duration-300 hover:border-violet-400 hover:bg-violet-500/20"
            >
              <Mail size={18} />
              Let's Talk
              <ArrowUpRight size={17} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <div className="mb-8">
              <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
                Find me online
              </p>
            </div>

            <a
              href="mailto:anshugudhewar369@gmail.com"
              className="group flex items-center justify-between border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-violet-400/40 hover:bg-white/[0.04]"
            >
              <div className="flex items-center gap-5">
                <Mail
                  size={23}
                  className="text-neutral-400 transition-colors group-hover:text-violet-300"
                />
                <div>
                  <p className="text-sm text-white">Email</p>
                  <p className="mt-1 text-xs text-neutral-500">
                    anshugudhewar369@gmail.com
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={19}
                className="text-neutral-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
              />
            </a>

            <a
              href="https://www.linkedin.com/in/anshuman-gudhewar-38a88b382/"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-violet-400/40 hover:bg-white/[0.04]"
            >
              <div>
                <p className="text-sm text-white">LinkedIn</p>
                <p className="mt-1 text-xs text-neutral-500">
                  Let's connect professionally
                </p>
              </div>
              <ArrowUpRight
                size={19}
                className="text-neutral-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
              />
            </a>

            <a
              href="https://github.com/hackerxanshuman"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-violet-400/40 hover:bg-white/[0.04]"
            >
              <div>
                <p className="text-sm text-white">GitHub</p>
                <p className="mt-1 text-xs text-neutral-500">
                  Explore my code and projects
                </p>
              </div>
              <ArrowUpRight
                size={19}
                className="text-neutral-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


// FOOTER


export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-96 -translate-x-1/2 rounded-full bg-violet-500/10 blur-[100px]" />

      <div className="container-main relative py-12">

        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">

          <div>
            <a
              href="#home"
              className="text-2xl font-semibold tracking-tight text-white"
            >
              ANSHUMAN<span className="text-violet-400">.</span>
            </a>

            <p className="mt-3 max-w-sm text-sm leading-7 text-neutral-500">
              Exploring data. Building intelligence.
              Creating possibilities through technology.
            </p>
          </div>

          <div className="flex flex-wrap gap-7 text-sm text-neutral-400">
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#skills" className="transition hover:text-white">
              Skills
            </a>
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#journey" className="transition hover:text-white">
              Journey
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </div>
        </div>

        <div className="my-10 h-px bg-white/10" />

        <div className="flex flex-col justify-between gap-4 text-xs text-neutral-600 sm:flex-row">
          <p>
            © 2026 Anshuman Gudhewar. All rights reserved.
          </p>

          <p>
            Designed with curiosity. Built with code.
          </p>
        </div>
      </div>
    </footer>
  );
}
