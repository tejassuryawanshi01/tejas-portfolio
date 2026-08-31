import { useState } from "react";
import { MessageCircle, X, ArrowUpRight } from "lucide-react";
import profile from "../data/profile";
import projects from "../data/projects";
import skills from "../data/skills";

const suggestions = ["Who is Tejas?", "What does he build?", "What is MediPulse AI?", "What are his skills?", "How can I contact him?"];

function answerFor(question) {
  const text = question.toLowerCase();
  if (text.includes("who")) return `${profile.fullName} is a ${profile.title} focused on practical AI products, machine learning, and thoughtful web experiences.`;
  if (text.includes("build") || text.includes("project")) return `Tejas builds AI-assisted products, intelligent interfaces, and useful developer tools. His portfolio includes ${projects.length} documented projects.`;
  if (text.includes("medipulse")) return "MediPulse AI is the featured healthcare assistant project, combining document understanding, OCR, and conversational AI into a useful product experience.";
  if (text.includes("skill")) return `Core areas include ${skills.slice(0, 5).map((skill) => skill.name || skill.title || skill).join(", ")}. Explore the Skills section for the full set.`;
  if (text.includes("contact") || text.includes("reach")) return "You can reach Tejas through the Contact section, LinkedIn, GitHub, or email.";
  return "I can answer questions about Tejas, his projects, skills, research, and how to get in touch.";
}

export default function PortfolioGuide() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const ask = (question) => setMessages((current) => [...current, { question, answer: answerFor(question) }]);
  return <>
    {open && <aside className="guide-panel" aria-label="Portfolio Guide">
      <div className="guide-head"><div><span className="eyebrow">Portfolio Guide</span><h2>Ask about the work.</h2></div><button className="icon-button" onClick={() => setOpen(false)} aria-label="Close Portfolio Guide"><X /></button></div>
      <p className="guide-intro">Ask me about Tejas, his projects, skills, research, or experience.</p>
      <div className="guide-messages">{messages.map((message, index) => <div className="guide-message" key={`${message.question}-${index}`}><strong>{message.question}</strong><p>{message.answer}</p></div>)}</div>
      <div className="guide-suggestions">{suggestions.map((suggestion) => <button key={suggestion} onClick={() => ask(suggestion)}>{suggestion}<ArrowUpRight /></button>)}</div>
      <a className="guide-link" href="#contact" onClick={() => setOpen(false)}>Go to contact <ArrowUpRight /></a>
    </aside>}
    <button className="guide-trigger" onClick={() => setOpen((current) => !current)} aria-expanded={open} aria-label={open ? "Close Portfolio Guide" : "Open Portfolio Guide"}><MessageCircle /> <span>Portfolio Guide</span></button>
  </>;
}
