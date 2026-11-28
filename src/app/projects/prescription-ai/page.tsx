import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Handwritten Prescription Recognition — Case Study",
  description:
    "An ongoing academic exploration of OCR, machine learning, and medicine-name verification for handwritten prescription images.",
};

export default function PrescriptionProjectPage() {
  const project = profile.project;

  return (
    <main id="main" className="case-study page-shell" data-particle-scene="projects">
      <Link className="back-link" href="/#work"><ArrowLeft size={16} aria-hidden="true" /> Back to selected work</Link>
      <header className="case-hero" data-reveal>
        <div className="case-meta"><span>ACADEMIC PROJECT</span><span>ONGOING · EXPERIMENTAL</span></div>
        <p className="eyebrow">COMPUTER VISION / OCR / APPLIED ML</p>
        <h1>{project.title}</h1>
        <p className="case-lede">{project.summary}</p>
        <div className="case-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
      </header>

      <div className="case-layout">
        <aside className="case-sidebar" aria-label="Project details">
          <div><span>TYPE</span><strong>Academic project</strong></div>
          <div><span>STATUS</span><strong>In progress</strong></div>
          <div><span>FOCUS</span><strong>Recognition &amp; verification workflow</strong></div>
          <a href={project.repository} target="_blank" rel="noreferrer">View project repository <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href={project.experimentLog} target="_blank" rel="noreferrer">Read experiment log <ArrowUpRight size={15} aria-hidden="true" /></a>
        </aside>

        <article className="case-content">
          <section data-reveal>
            <p className="eyebrow">THE QUESTION</p>
            <h2>How might software help make difficult handwriting easier to review?</h2>
            <p>Handwritten prescriptions can be hard to interpret, and a recognition error can matter. This project explores an assistive workflow for turning prescription images into medicine-name candidates and supporting information that a person can review.</p>
            <div className="caution-note"><strong>Research prototype</strong><span>This is ongoing academic work. It is not a medical device, does not provide treatment advice, and should not be used to make clinical decisions.</span></div>
          </section>

          <section data-reveal>
            <p className="eyebrow">OBJECTIVE</p>
            <h2>Connect the steps, make uncertainty visible.</h2>
            <p>{project.objective}</p>
          </section>

          <section data-reveal>
            <p className="eyebrow">MODEL EVALUATION</p>
            <h2>Measure the classifier on the held-out data.</h2>
            <p>The project’s experiment log reports these results for {project.evaluation.model} using the dataset’s held-out test split.</p>
            <div className="metric-grid">
              <div><strong>{project.evaluation.accuracy}</strong><span>Test accuracy</span></div>
              <div><strong>{project.evaluation.weightedF1}</strong><span>Weighted F1</span></div>
              <div><strong>{project.evaluation.samples}</strong><span>Test set</span></div>
              <div><strong>{project.evaluation.classes}</strong><span>Classification scope</span></div>
            </div>
            <p className="case-limit">{project.evaluation.caveat} Further testing on broader, independently sourced data is needed before drawing real-world conclusions.</p>
            <p className="case-limit">Earlier custom CNN results: {project.evaluation.previousBaselines} These are experiment-log results on the documented split.</p>
          </section>

          <section data-reveal>
            <p className="eyebrow">WORKFLOW UNDER EXPLORATION</p>
            <div className="case-workflow">
              {project.workflow.map((step) => (
                <article key={step.number}><span>{step.number}</span><h3>{step.label}</h3><p>{step.detail}</p></article>
              ))}
            </div>
          </section>

          <section data-reveal>
            <p className="eyebrow">MY CONTRIBUTION</p>
            <h2>Working across data, models, and APIs.</h2>
            <p>{project.contribution}</p>
            <ul className="contribution-list">
              <li>Prepare and analyze handwritten prescription datasets.</li>
              <li>Explore image preprocessing, data loading, and model evaluation.</li>
              <li>Integrate OCR and medicine-name candidate prediction.</li>
              <li>Develop backend endpoints for prediction and information verification.</li>
            </ul>
          </section>

          <section data-reveal>
            <p className="eyebrow">ENGINEERING CHALLENGES</p>
            <h2>The inputs are the hard part.</h2>
            <div className="challenge-grid">
              {project.challenges.map((challenge, index) => <p key={challenge}><span>0{index + 1}</span>{challenge}</p>)}
            </div>
          </section>

          <section data-reveal>
            <p className="eyebrow">END-TO-END INTEGRATION</p>
            <h2>Connect OCR, prediction, and a review gate.</h2>
            <p>The experiment log records an integration run across {project.integration.regions} OCR regions from a full prescription image: {project.integration.review} were routed to review, {project.integration.nonMedicine} to non-medicine, and {project.integration.medicine} to medicine.</p>
            <p className="case-limit">{project.integration.note} The conservative review path reflects a key limitation: a closed-set classifier always returns a class, even when an OCR region may not contain a medicine name.</p>
          </section>

          <section data-reveal>
            <p className="eyebrow">DATA &amp; VALIDATION</p>
            <h2>Keep the test set in context.</h2>
            <p>The repository documents {project.datasetSources[0]} as the main classifier dataset; the supplied project notes also reference a {project.datasetSources[1]}. Dataset performance does not establish safety for reading real prescriptions.</p>
            <div className="dataset-strip">
              <div><strong>{project.dataset.images}</strong><span>Dataset size</span></div>
              <div><strong>{project.dataset.training}</strong><span>Training</span></div>
              <div><strong>{project.dataset.validation}</strong><span>Validation</span></div>
              <div><strong>{project.dataset.testing}</strong><span>Held-out test</span></div>
            </div>
          </section>

          <section data-reveal>
            <p className="eyebrow">TOOLS EXPLORED</p>
            <h2>A practical, evolving stack.</h2>
            <div className="case-tags case-tags-large">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
            <p className="case-limit">The reported figures are experimental and dataset-specific. The model and end-to-end workflow require further testing and validation, and they do not establish clinical reliability.</p>
          </section>

          <Link className="case-return" href="/#contact">Want to talk about applied AI? Let’s connect <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </article>
      </div>
    </main>
  );
}
