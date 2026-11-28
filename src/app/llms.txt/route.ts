import { profile } from "@/data/profile";

export function GET() {
  const content = `# ${profile.name}\n\n> ${profile.title}. ${profile.positioning}\n\n## About\n\n${profile.introduction}\n\n## Education\n\n${profile.education}. Expected graduation: ${profile.expectedGraduation}.\n\n## Featured project\n\n- [${profile.project.title}](/projects/prescription-ai): ${profile.project.summary} Status: ongoing academic project; experimental and not production-ready.\n\n## Contact and profiles\n\n- Email: mailto:${profile.links.email}\n- [GitHub](${profile.links.github})\n- [LinkedIn](${profile.links.linkedin})\n- [X](${profile.links.x})\n\n## Full profile\n\n- [/llms-full.txt](/llms-full.txt)\n- [/profile.json](/profile.json)\n`;
  return new Response(content, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
