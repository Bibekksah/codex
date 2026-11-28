import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, MoveUpRight } from "lucide-react";
import { ProjectFeature } from "@/components/ProjectFeature";
import { ContactComposer } from "@/components/ContactComposer";
import { AsciiPortrait } from "@/components/AsciiPortrait";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";

const approach = [
  { number: "01", title: "Understand", text: "Start with the problem, the people affected, and what a useful result would mean." },
  { number: "02", title: "Explore", text: "Inspect the data, research approaches, and make assumptions visible before building." },
  { number: "03", title: "Build", text: "Connect the model and software into a small, testable working flow." },
  { number: "04", title: "Evaluate", text: "Look for failure cases, check limitations, and improve the parts that need it." },
];

export default function HomePage() {
  return (
    <main id="main">
      <section className="hero page-shell" id="home" aria-labelledby="hero-title" data-particle-scene="hero">
        <div className="hero-copy" data-reveal>
          <div className="hero-prelude" aria-label="Bibek Kumar Sah, profile 01">
            <span className="hero-monogram" aria-hidden="true">B<span>K</span></span>
            <span className="hero-rule" aria-hidden="true" />
            <span className="hero-kicker"><span className="signal-dot" /> AI/ML ENGINEERING · CSE ’27</span>
          </div>
          <h1 id="hero-title">
            <span className="hero-title-line"><span>Building intelligent systems<span className="accent-mark">.</span></span></span>
            <span className="hero-title-line"><span><em>Learning by building.</em></span></span>
          </h1>
          <p className="hero-intro">I’m <strong>Bibek Kumar Sah</strong> — a computer science student exploring machine learning, computer vision, and the engineering behind useful AI.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#work">Explore my work <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link className="button button-quiet" href="#contact">Start a conversation <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <a href={profile.links.github} target="_blank" rel="noreferrer"><Github size={16} aria-hidden="true" /> GitHub</a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>
            <a href={profile.links.x} target="_blank" rel="noreferrer">X <MoveUpRight size={13} aria-hidden="true" /></a>
            <a href={`mailto:${profile.links.email}`}>Email <MoveUpRight size={13} aria-hidden="true" /></a>
          </div>
        </div>

        <div className="hero-portrait-wrap" data-reveal>
          <div className="portrait-index"><span>01 — PROFILE</span><span>AI / ML</span></div>
          <div className="portrait-frame">
            <AsciiPortrait
              alt="Bibek Kumar Sah, wearing glasses and a dark shirt"
              priority
              sizes="(max-width: 760px) 84vw, (max-width: 1100px) 42vw, 470px"
            />
            <div className="portrait-shade" />
            <div className="portrait-caption">
              <span className="portrait-caption-label">CURRENTLY EXPLORING</span>
              <strong>OCR + machine learning</strong>
              <span className="caption-rule" />
              <small>From handwritten input to reviewable predictions</small>
            </div>
          </div>
          <div className="portrait-coordinate">PROFILE STUDY · 01</div>
        </div>

        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} aria-hidden="true" /></a>
        <div className="hero-background-mark" aria-hidden="true">01</div>
      </section>

      <section className="section about-section page-shell" id="about" aria-labelledby="about-title" data-particle-scene="about">
        <SectionHeading id="about-title" index="01" eyebrow="A little about me" title="Curiosity, made practical." description="I learn best by making an idea work, then finding out where it breaks." />
        <div className="about-grid">
          <div className="about-main" data-reveal>
            <h3>I’m building my foundations in intelligent software.</h3>
            <p>{profile.about}</p>
            <p>{profile.philosophy}</p>
          </div>
          <figure className="about-portrait" data-reveal>
            <div className="about-portrait-frame">
              <Image
                src="/images/bibek-kumar-sah.webp"
                alt="Bibek Kumar Sah, in a black-and-white portrait"
                fill
                sizes="(max-width: 760px) 90vw, 25vw"
              />
            </div>
            <figcaption className="about-portrait-caption"><span>PROFILE STUDY</span><span>01 / 02</span></figcaption>
          </figure>
          <aside className="education-card" data-reveal aria-label="Education">
            <div className="card-overline"><span>EDUCATION</span><span>01 / 01</span></div>
            <div className="education-glyph" aria-hidden="true">B.Tech</div>
            <h3>Computer Science &amp; Engineering</h3>
            <p>Specialization in Artificial Intelligence and Machine Learning</p>
            <div className="education-meta"><span>Expected graduation</span><strong>{profile.expectedGraduation}</strong></div>
          </aside>
        </div>
      </section>

      <section className="section work-section page-shell" id="work" aria-labelledby="work-title" data-particle-scene="projects">
        <SectionHeading
          id="work-title"
          index="02"
          eyebrow="Selected work"
          title="A problem worth working through."
          description="I’m prioritizing depth over a long list. This ongoing academic project is where I’m learning to connect data, models, and software into one workflow."
        />
        <ProjectFeature />
        <div className="experiments-grid" aria-label="Other machine learning experiments">
          {profile.experiments.map((experiment, index) => (
            <article className="experiment-card" key={experiment.title} data-reveal>
              <div className="experiment-top"><span>0{index + 2} / EXPERIMENT</span><a href={experiment.url} target="_blank" rel="noreferrer" aria-label={`View ${experiment.title} on GitHub`}><ArrowUpRight size={16} /></a></div>
              <p className="eyebrow">{experiment.type}</p>
              <h3>{experiment.title}</h3>
              <p className="experiment-description">{experiment.description}</p>
              <div className="project-tags">{experiment.stack.map((item) => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
        <div className="more-work-note" data-reveal>
          <span>MORE CODE &amp; EXPERIMENTS</span>
          <p>See my public repositories for smaller programming work and ongoing exploration.</p>
          <a href={profile.links.github} target="_blank" rel="noreferrer">Browse GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="section approach-section" id="approach" aria-labelledby="approach-title" data-particle-scene="quiet">
        <div className="page-shell">
          <SectionHeading id="approach-title" index="03" eyebrow="How I approach a problem" title="From a question to something testable." description="A practical loop shaped by the work I’m doing now." />
          <div className="approach-grid">
            {approach.map((step) => (
              <article className="approach-step" key={step.number} data-reveal>
                <span className="approach-number">{step.number}</span>
                <div className="approach-marker" aria-hidden="true"><span /></div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <p className="approach-footnote"><span>*</span> This is a working approach, not a claim of production deployment experience.</p>
        </div>
      </section>

      <section className="section skills-section page-shell" id="skills" aria-labelledby="skills-title" data-particle-scene="skills">
        <SectionHeading id="skills-title" index="04" eyebrow="Tools & learning" title="What I use. What I’m exploring." description="A snapshot of hands-on project tools alongside the areas I want to understand more deeply." />
        <div className="skills-grid">
          {profile.skills.map((group, index) => (
            <article className="skill-group" key={group.title} data-reveal>
              <div className="skill-group-top"><span>0{index + 1}</span><span className="skill-orbit" aria-hidden="true" /></div>
              <h3>{group.title}</h3>
              <p>{group.note}</p>
              <ul className="skill-tags">
                {group.items.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section journey-section page-shell" id="journey" aria-labelledby="journey-title" data-particle-scene="quiet">
        <SectionHeading id="journey-title" index="05" eyebrow="The path so far" title="Learning through real constraints." description="My current journey is academic and project-based, with room to keep growing." />
        <div className="journey-list">
          <article className="journey-item" data-reveal>
            <div className="journey-date">NOW <span>— {profile.expectedGraduation}</span></div>
            <div className="journey-marker" aria-hidden="true" />
            <div className="journey-content">
              <p className="eyebrow">EDUCATION</p>
              <h3>B.Tech · Computer Science &amp; Engineering</h3>
              <p>Specializing in Artificial Intelligence and Machine Learning. Expected graduation in {profile.expectedGraduation}.</p>
            </div>
            <span className="journey-kind">ACADEMIC</span>
          </article>
          <article className="journey-item" data-reveal>
            <div className="journey-date">IN PROGRESS</div>
            <div className="journey-marker" aria-hidden="true" />
            <div className="journey-content">
              <p className="eyebrow">ENGINEERING PROJECT</p>
              <h3>{profile.project.title}</h3>
              <p>Exploring data preparation, OCR integration, model evaluation, and backend APIs. Further validation remains necessary.</p>
              <Link className="inline-link" href={`/projects/${profile.project.slug}`}>Project details <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
            <span className="journey-kind">ONGOING</span>
          </article>
        </div>
      </section>

      <section className="section focus-section" id="focus" aria-labelledby="focus-title" data-particle-scene="quiet">
        <div className="page-shell focus-layout">
          <div>
            <SectionHeading id="focus-title" index="06" eyebrow="What’s next" title="Keep exploring. Build with care." description="These are learning directions and ambitions—not completed credentials or claims." />
          </div>
          <div className="focus-list">
            {profile.focus.map((item, index) => (
              <div className="focus-item" key={item} data-reveal><span>0{index + 1}</span><p>{item}</p><ArrowUpRight size={15} aria-hidden="true" /></div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section page-shell" id="contact" aria-labelledby="contact-title" data-particle-scene="contact">
        <div className="contact-panel" data-reveal>
          <div className="contact-topline"><span>07 / CONNECTIONS</span><span className="contact-pulse"><i /> OPEN TO A CONVERSATION</span></div>
          <div className="contact-content">
            <div>
              <p className="eyebrow">Let’s connect</p>
              <h2 id="contact-title">Good ideas grow<br /><em>when they’re shared.</em></h2>
            </div>
            <div className="contact-copy">
              <p>Whether you’re building something interesting, exploring AI, looking for a collaborator, or simply want to exchange ideas, I’d be glad to connect.</p>
              <div className="contact-actions">
                <a className="button button-primary" href={profile.links.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
                <a className="button button-quiet" href={`mailto:${profile.links.email}`}>Email me <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
          <ContactComposer />
          <div className="contact-bottom"><span>RECRUITERS · BUILDERS · RESEARCHERS · CURIOUS PEOPLE</span><span>OPEN TO MEANINGFUL CONNECTIONS</span></div>
        </div>
      </section>
    </main>
  );
}
