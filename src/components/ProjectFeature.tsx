import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleDot } from "lucide-react";
import { profile } from "@/data/profile";

export function ProjectFeature() {
  const project = profile.project;

  return (
    <article className="project-feature" data-reveal>
      <div className="project-feature-top">
        <div className="project-index">01 <span>/ FIELD STUDY</span></div>
        <span className="status"><CircleDot size={12} aria-hidden="true" /> In progress</span>
      </div>

      <div className="project-feature-body">
        <div className="project-copy">
          <p className="eyebrow">{project.eyebrow}</p>
          <h3>{project.title}</h3>
          <p className="project-summary">{project.summary}</p>
          <div className="project-tags" aria-label="Project technologies">
            {project.stack.map((item) => <span key={item}>{item}</span>)}
          </div>
          <Link className="text-link" href={`/projects/${project.slug}`}>
            Read the case study <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="workflow-visual" aria-label="Illustration of the project workflow" role="img">
          <div className="workflow-caption"><span>EXPERIMENTAL PIPELINE</span><span>01—04</span></div>
          <div className="workflow-line" aria-hidden="true" />
          {project.workflow.map((step) => (
            <div className="workflow-step" key={step.number}>
              <span className="workflow-node">{step.number}</span>
              <div><strong>{step.label}</strong><small>{step.detail}</small></div>
            </div>
          ))}
          <div className="workflow-footnote">Research prototype · validation ongoing</div>
        </div>
      </div>

      <div className="project-feature-bottom">
        <span>Applied AI / Computer vision / OCR</span>
        <a href={project.repository} target="_blank" rel="noreferrer">
          View project repository <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
