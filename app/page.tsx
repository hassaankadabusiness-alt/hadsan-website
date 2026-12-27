"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { Mail, MessageCircle, Instagram, Linkedin, Github } from "lucide-react";
import Header, { Logo } from "@/components/Header";
import Mock from "@/components/Mock";
import ContactForm from "@/components/ContactForm";
import Founder from "@/components/Founder";
import FAQ from "@/components/FAQ";
import { site, nav, services, reasons, steps, work } from "@/lib/site";
const Scene = dynamic(() => import("@/components/Scene"), { ssr: false, loading: () => <p className="grid h-full place-items-center text-white/40">Loading 3D view…</p> });
const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

export default function Home() {
  const [filter, setFilter] = useState("All");
  const icons = { instagram: Instagram, linkedin: Linkedin, github: Github };
  const contacts = <>
    <a className="ghost" href={site.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} />WhatsApp {site.phone}</a>
    <a className="ghost" href={`mailto:${site.email}`}><Mail size={18} />{site.email}</a>
  </>;
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <section id="home" className="wrap grid items-center gap-6 py-16 md:min-h-[88vh] md:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">Have an Idea? Let’s Build It.</h1>
            <p className="mt-6 max-w-lg text-lg text-white/70">From powerful mobile applications to stunning websites, HADSAN transforms your ideas into digital experiences.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a className="btn" href="#contact">Start Your Project</a><a className="ghost" href="#portfolio">Explore Our Work</a></div>
            <p className="mt-10 border-l-2 border-blue-500 pl-3 font-semibold">{site.tagline}</p>
          </motion.div>
          <div className="h-80 md:h-[32rem]" aria-hidden><Scene /></div>
        </section>

        <section id="services" className="wrap py-24">
          <h2 className="h2">What we can build for you</h2>
          <div className="grid gap-px bg-white/10 md:grid-cols-6">
            {services.map(([title, text, kind], i) => (
              <a key={title} href="#contact" className={`group bg-black p-6 transition-colors hover:bg-slate-950 ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}>
                <Mock kind={kind} /><h3 className="mt-4 text-xl font-bold">{title}</h3><p className="mt-2 text-white/60">{text}</p><p className="mt-4 text-sm text-blue-400">Discuss this project</p>
              </a>
            ))}
          </div>
        </section>

        <section id="about" className="bg-white py-24 text-black">
          <div className="wrap">
            <h2 className="h2">A development partner for individuals, startups and businesses</h2>
            <div className="grid gap-x-10 md:grid-cols-3">{reasons.map(([t, d]) => <motion.div {...reveal} key={t} className="border-t border-black/20 py-6"><h3 className="text-lg font-bold">{t}</h3><p className="mt-2 text-black/65">{d}</p></motion.div>)}</div>
          </div>
        </section>

        <Founder />
<FAQ />

        <section className="wrap py-24">
          <h2 className="h2">From first conversation to launch</h2>
          <ol className="grid gap-8 md:grid-cols-4">{steps.map(([t, d], i) => (
            <motion.li {...reveal} transition={{ delay: i * .12 }} key={t} className="border-t-2 border-blue-500 pt-5">
              <span className="text-4xl font-extrabold text-blue-500">0{i + 1}</span><h3 className="mt-3 text-lg font-bold">{t}</h3><p className="mt-2 text-white/60">{d}</p>
            </motion.li>))}</ol>
        </section>

        <section id="portfolio" className="wrap py-24">
          <h2 className="h2">Concept projects</h2>
          <p className="-mt-6 mb-8 text-white/60">These are demonstrations of our design approach, not client work.</p>
          <div className="mb-6 flex flex-wrap gap-2">{["All", ...work.map(w => w[1])].map(c => <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)} className={filter === c ? "btn" : "ghost"}>{c}</button>)}</div>
          <div className="grid gap-5 md:grid-cols-2">{work.filter(w => filter === "All" || w[1] === filter).map(([name, cat, kind]) => (
            <motion.article layout key={name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="group rounded-xl border border-white/10 bg-slate-950 p-6">
              <img src={"/projects/" + name.split(/[ ,]/)[0].toLowerCase() + ".jpg"} alt={name + " concept design"} className="w-full aspect-[4/3] rounded-xl object-cover" /><h3 className="mt-4 text-xl font-bold">{name}</h3><p className="text-sm text-white/60">Concept project in {cat}</p>
            </motion.article>))}</div>
        </section>

        <section id="contact" className="border-t border-white/10 py-24">
          <div className="wrap grid gap-12 md:grid-cols-[2fr_3fr]">
            <div><h2 className="h2">Tell us what you want to build</h2><p className="mb-8 text-white/60">Share your idea, even if it is still rough. Prefer to chat? Reach us directly.</p><div className="flex flex-col gap-3">{contacts}</div></div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="border-t border-white/10 py-14 text-sm text-white/60">
        <div className="wrap grid gap-8 md:grid-cols-4">
          <div><div className="text-white"><Logo /></div><p className="mt-3">{site.tagline} A digital development agency for websites and mobile apps.</p></div>
          <div className="flex flex-col gap-2">{services.map(s => <a key={s[0]} href="#services">{s[0]}</a>)}</div>
          <div className="flex flex-col gap-2">{nav.map(([l, id]) => <a key={id} href={`#${id}`}>{l}</a>)}</div>
          <div className="flex flex-col gap-2"><a href={site.whatsapp} target="_blank" rel="noopener noreferrer">{site.phone}</a><a href={`mailto:${site.email}`}>{site.email}</a>
            <div className="flex gap-4">{(Object.keys(icons) as (keyof typeof icons)[]).map(k => { const Icon = icons[k]; const url: string = site.socials[k];
              return url ? <a key={k} href={url} aria-label={k} target="_blank" rel="noopener noreferrer"><Icon /></a> : <span key={k} title={`${k}: coming soon`} className="opacity-30"><Icon /></span>; })}</div>
          </div>
        </div>
        <p className="wrap mt-10">© {new Date().getFullYear()} HADSAN. All rights reserved.</p>
      </footer>
    </MotionConfig>
  );
}
