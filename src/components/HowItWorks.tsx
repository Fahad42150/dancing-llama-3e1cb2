export default function HowItWorks() {
  const steps = [
    { number: '01', title: 'Discover', description: 'Tell us about your business, your goals and the support you need. We learn about your workflow, platforms and priorities.' },
    { number: '02', title: 'Plan', description: 'We discuss the scope, agree on the tasks and outline a practical approach that fits your requirements.' },
    { number: '03', title: 'Get to Work', description: 'Our team carries out the agreed eCommerce, online store or virtual assistant tasks with clear communication along the way.' },
    { number: '04', title: 'Review & Support', description: 'We review completed work with you, make agreed refinements and provide ongoing support according to your project arrangement.' },
  ];

  return (
    <section id="fjx-how-it-works" className="fjx-how-works" aria-labelledby="fjx-how-title">
      <div className="fjx-how-inner">
        <p className="fjx-how-eyebrow">A straightforward process</p>
        <h2 id="fjx-how-title">How It Works</h2>
        <p className="fjx-how-intro">From the first conversation to dependable day-to-day support, we make getting started with FJX Studio clear and simple.</p>
        <div className="fjx-how-grid">
          {steps.map((step) => (
            <article className="fjx-how-card" key={step.number}>
              <span className="fjx-how-number">{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
            </article>
          ))}
        </div>
        <div className="fjx-how-cta">
          <div><h3>Ready to talk about your project?</h3><p>Share what you need and we’ll help you plan the next step.</p></div>
          <div className="fjx-how-actions">
            <a className="fjx-how-button" href="/contact/">Get in Touch</a>
            <a className="fjx-how-link" href="https://calendar.app.google/S23mhjJCcXo7M2HE7" target="_blank" rel="noopener noreferrer">Book a Consultation</a>
          </div>
        </div>
      </div>
    </section>
  );
}
