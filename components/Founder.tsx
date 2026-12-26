export default function Founder() {
  return (
    <section id="founder" className="wrap grid items-center gap-10 py-24 md:grid-cols-[1fr_2fr]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/founder.jpg" alt="Hadsan Kada, founder of HADSAN" width={490} height={490} className="w-full max-w-xs rounded-2xl border-2 border-blue-500" />
      <div>
        <h2 className="h2">Meet the founder</h2>
        <p className="-mt-6 text-xl font-bold">Hadsan Kada, Founder of HADSAN</p>
        <p className="mt-4 max-w-xl text-lg text-white/70">I’m a Class 12 student, and I started HADSAN because I want to help people build their brand. Tell me your idea, and let’s turn it into a website or app that represents you.</p>
        <a href="#contact" className="btn mt-8">Start Your Project</a>
      </div>
    </section>
  );
}
