import { profile } from "@/data/profile";

export function GET() {
  return Response.json({
    name: profile.name,
    professionalIdentity: profile.title,
    education: profile.education,
    expectedGraduation: profile.expectedGraduation,
    introduction: profile.introduction,
    interests: profile.skills[1].items,
    project: {
      title: profile.project.title,
      status: profile.project.eyebrow,
      summary: profile.project.summary,
      technologies: profile.project.stack,
      repository: profile.project.repository,
      evaluation: profile.project.evaluation,
      dataset: profile.project.dataset,
      url: "/projects/prescription-ai",
    },
    additionalExperiments: profile.experiments,
    profiles: profile.links,
  });
}
