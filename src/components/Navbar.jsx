import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaBars, FaTimes, FaDownload } from "react-icons/fa";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import profile from "../data/profile";
import navigation from "../data/navigation";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  useEffect(() => { const onScroll = () => { setScrolled(window.scrollY > 24); navigation.forEach((item) => { const section = document.getElementById(item.id); if (section && window.scrollY >= section.offsetTop - 150 && window.scrollY < section.offsetTop + section.offsetHeight - 150) setActive(item.id); }); }; onScroll(); window.addEventListener("scroll", onScroll); return () => window.removeEventListener("scroll", onScroll); }, []);
  return <motion.nav initial={{ y: -60 }} animate={{ y: 0 }} className={`fixed left-0 top-0 z-50 w-full border-b transition ${scrolled ? "border-[var(--line)] bg-[var(--ink)]/95 backdrop-blur" : "border-transparent bg-[var(--ink)]/75"}`}>
    <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
      <a href="#home" className="flex items-center gap-3" onClick={() => setIsOpen(false)}><span className="flex size-10 items-center justify-center rounded-lg border border-[var(--accent)] font-mono font-bold text-[var(--accent)]">TS</span><span><strong className="block text-sm text-[var(--text)]">{profile.fullName}</strong><small className="font-mono text-[11px] text-[var(--muted)]">{profile.role}</small></span></a>
      <div className="hidden items-center gap-7 lg:flex">{navigation.map((item) => <a key={item.id} href={`#${item.id}`} className={`text-sm transition ${active === item.id ? "text-[var(--accent)]" : "text-[var(--muted)] hover:text-[var(--text)]"}`}>{item.label}</a>)}<a href={profile.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-[var(--line)] px-4 py-2 text-sm text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"><FaDownload /> Resume</a></div>
      <div className="flex items-center gap-3"><button type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} className="theme-toggle hidden lg:grid">{theme === "dark" ? <Sun /> : <Moon />}</button><button type="button" aria-label={isOpen ? "Close navigation" : "Open navigation"} aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)} className="menu-button p-2 text-xl text-[var(--text)] lg:hidden">{isOpen ? <FaTimes /> : <FaBars />}</button></div>
    </div>
    <AnimatePresence>{isOpen && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="border-t border-[var(--line)] bg-[var(--surface)] lg:hidden"><div className="flex flex-col gap-1 p-6"><button type="button" onClick={toggleTheme} className="theme-toggle mb-3" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? <Sun /> : <Moon />}</button>{navigation.map((item) => <a key={item.id} href={`#${item.id}`} onClick={() => setIsOpen(false)} className={`px-3 py-3 text-sm ${active === item.id ? "bg-[var(--surface-raised)] text-[var(--accent)]" : "text-[var(--muted)]"}`}>{item.label}</a>)}<a href={profile.resume} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center justify-center gap-2 border border-[var(--line)] px-4 py-3 text-sm text-[var(--text)]"><FaDownload /> Download resume</a></div></motion.div>}</AnimatePresence>
  </motion.nav>;
}
export default Navbar;
