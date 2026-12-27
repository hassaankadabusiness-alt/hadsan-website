const projects = [
  ["stride", "Stride, a fitness tracker", "Mobile app"],
  ["northfield", "Northfield Architects", "Website"],
  ["loom", "Loom & Clay home store", "E-commerce"],
  ["ledger", "Ledger, a banking design system", "UI/UX design"],
];

export default function Projects() {
  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
      <a href="/">Back to home</a>
      <h1 style={{ fontSize: 32, fontWeight: 700, margin: "20px 0 8px" }}>Concept projects</h1>
      <p>Design demonstrations with sample content, not client work.</p>
      {projects.map(([file, name, type]) => (
        <figure key={file} style={{ margin: "28px 0" }}>
          <img src={`/projects/${file}.svg`} alt={`${name} concept screen`} width={800} height={600} style={{ width: "100%", height: "auto", borderRadius: 16 }} />
          <figcaption style={{ marginTop: 10 }}><strong>{name}</strong><br />{type} concept</figcaption>
        </figure>
      ))}
    </main>
  );
}
