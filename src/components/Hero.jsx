import { motion } from "framer-motion";
import { FaArrowRight, FaDownload } from "react-icons/fa";
import profile from "../data/profile";
import socials from "../data/socials";

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-[var(--line)] bg-[var(--ink)] px-6 pb-20 pt-36 scroll-mt-24 md:pt-44">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.08fr_.92fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <p className="font-mono text-sm uppercase tracking-[.22em] text-[var(--accent)]">{profile.role}</p>
          <h1 className="mt-6 max-w-4xl text-balance text-5xl font-bold leading-[1.03] tracking-[-.04em] text-[var(--text)] md:text-7xl">
            Building useful AI systems, not just demos.
          </h1>
          <p className="mt-7 max-w-2xl text-pretty text-lg leading-8 text-[var(--muted)] md:text-xl">
            I&apos;m {profile.fullName}. I build AI-powered applications and intelligent web experiences with Python, large language models, and practical product thinking.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="inline-flex items-center justify-center gap-3 rounded-lg bg-[var(--accent)] px-6 py-3 font-semibold text-[var(--ink)] transition hover:brightness-110">
              View selected work <FaArrowRight />
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-lg border border-[var(--line)] px-6 py-3 font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]">
              <FaDownload /> Download resume
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[var(--muted)]">
            {socials.map((item) => { const Icon = item.icon; return <a key={item.id} href={item.url} target="_blank" rel="noreferrer" aria-label={item.label} className="inline-flex items-center gap-2 transition hover:text-[var(--accent)]"><Icon />{item.label}</a>; })}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8, delay: .15 }} className="flex flex-col gap-5">
          <div className="flex items-center gap-5 border border-[var(--line)] bg-[var(--surface)] p-4 md:p-5">
            <img src="/profile.webp" alt={`${profile.fullName} profile portrait`} className="size-24 shrink-0 rounded-full border-2 border-[var(--accent)] object-cover md:size-32" />
            <div>
              <p className="font-mono text-xs uppercase tracking-[.18em] text-[var(--accent)]">The person behind the work</p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">A personal portfolio for {profile.fullName}, grounded in real projects, research, and continuous learning.</p>
            </div>
          </div>
          <div className="border border-[var(--line)] bg-[var(--surface)] p-5 md:p-7">
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-4 font-mono text-xs uppercase tracking-[.18em] text-[var(--muted)]"><span>How I approach a problem</span><span className="text-[var(--accent)]">/ pipeline</span></div>
          <div className="flex flex-col gap-3 py-7 font-mono text-sm">
            {[["01", "A real problem"], ["02", "AI, data, or tools"], ["03", "A useful interface"], ["04", "A result someone can use"]].map(([number, label], index) => <div key={number} className="flex items-center gap-4"><span className="text-[var(--accent)]">{number}</span><div className="flex-1 border border-[var(--line)] bg-[var(--surface-raised)] px-4 py-3 text-[var(--text)]">{label}</div>{index < 3 && <span className="hidden text-[var(--muted)] sm:block">↓</span>}</div>)}
          </div>
          <p className="border-t border-[var(--line)] pt-4 text-sm leading-6 text-[var(--muted)]">The visual language stays close to the work: tools, models, interfaces, and clear outcomes.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
export default Hero;
