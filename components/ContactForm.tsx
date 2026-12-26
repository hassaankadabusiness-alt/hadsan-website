"use client";
import { FormEvent, useState } from "react";
import { site, types, budgets } from "@/lib/site";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"error">("idle");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), _subject: "New HADSAN project inquiry" }),
      });
      const data = await res.json();
      if (!res.ok || String(data.success) !== "true") throw new Error();
      form.reset(); setStatus("sent");
    } catch { setStatus("error"); }
  }
  function viaWhatsApp(form: HTMLFormElement) {
    const text = [...new FormData(form)].filter(([k, v]) => k !== "_honey" && v).map(([k, v]) => `${k}: ${v}`).join("\n");
    window.open(`${site.whatsapp}?text=${encodeURIComponent("Hi HADSAN, I have a project.\n" + text)}`, "_blank", "noopener");
  }
  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <label>Full name<input name="name" required minLength={2} autoComplete="name" /></label>
      <label>Email address<input name="email" type="email" required autoComplete="email" /></label>
      <label>Phone number (optional)<input name="phone" type="tel" pattern="[0-9+() \-]{7,20}" autoComplete="tel" /></label>
      <label>What do you want to build?<select name="project" required defaultValue=""><option value="" disabled>Choose one</option>{types.map(t => <option key={t}>{t}</option>)}</select></label>
      <label className="sm:col-span-2">Project budget<select name="budget">{budgets.map(b => <option key={b}>{b}</option>)}</select></label>
      <label className="sm:col-span-2">Project description<textarea name="description" rows={5} required minLength={20} placeholder="What should it do, and who is it for?" /></label>
      <input name="_honey" tabIndex={-1} aria-hidden className="!hidden" />
      <button className="btn sm:col-span-2" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Let’s Build Something Amazing"}</button>
      <button type="button" className="ghost sm:col-span-2" onClick={e => viaWhatsApp(e.currentTarget.form!)}>Send these details on WhatsApp</button>
      <p role="status" className="text-sm sm:col-span-2">
        {status === "sent" && "Your inquiry has been sent. We’ll reply by email."}
        {status === "error" && `Your inquiry wasn’t sent. Use the WhatsApp button or email ${site.email}.`}
      </p>
    </form>
  );
}
