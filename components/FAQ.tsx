const faqs = [
  ["How much does a project cost?", "It depends on the features. Share your idea and we’ll give you a quote."],
  ["How long does it take?", "We agree on a timeline with you before work starts."],
  ["Will my website work on phones?", "Yes. We design for phones first, then tablets and desktops."],
  ["Can I request changes?", "Yes. We’ll agree on the number of revisions before we begin."],
  ["How do I get started?", "Send your idea through the contact form or WhatsApp."],
];

export default function FAQ() {
  return (
    <section id="faq" style={{ maxWidth: 800, margin: "0 auto", padding: "80px 20px" }}>
      <h2>Frequently asked questions</h2>
      {faqs.map(([question, answer]) => (
        <details key={question} style={{ borderBottom: "1px solid #8884", padding: "16px 0" }}>
          <summary style={{ cursor: "pointer", fontWeight: 600 }}>{question}</summary>
          <p style={{ marginTop: 10 }}>{answer}</p>
        </details>
      ))}
    </section>
  );
}
