
import { ArrowUpRight, Download, FileText } from "lucide-react";

export default function Resume() {
  return (
    <section id="resume" className="section-padding border-t border-white/10">
      <div className="container-main">
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-neutral-500">
          06 / Career Profile
        </p>

        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
              Building my career in technology.
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-neutral-400">
              I'm developing my foundation in Data Science, Machine Learning
              and Generative AI. I'm interested in entry-level opportunities
              where I can apply my skills, contribute to real projects and
              continue learning.
            </p>
          </div>

          <div className="border border-white/10 bg-white/[0.02] p-7">
            <FileText size={30} className="mb-6 text-neutral-300" />

            <h3 className="text-xl font-medium">
              Anshuman Gudhewar
            </h3>

            <p className="mt-2 text-sm text-neutral-500">
              Aspiring AI/ML Engineer & Data Analyst
            </p>

            <div className="my-6 space-y-3 border-t border-white/10 pt-6 text-sm text-neutral-400">
              <p>Background: Artificial Intelligence & Data Science</p>
              <p>Focus: Data Science · Machine Learning · Generative AI</p>
              <p>Location: Nagpur, Maharashtra, India</p>
            </div>

            <p className="text-sm text-neutral-400">
              My resume is available to download below.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="/Resume.pdf"
                download="Anshuman-Gudhewar-Resume.pdf"
                className="inline-flex items-center gap-2 bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-neutral-200"
              >
                Download Resume <Download size={16} />
              </a>

              <a
                href="https://www.linkedin.com/in/anshuman-gudhewar-38a88b382/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 text-sm transition hover:bg-white hover:text-black"
              >
                LinkedIn <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
