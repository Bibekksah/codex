import Link from "next/link";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <Link href="/" className="footer-name">Bibek Kumar Sah<span>.</span></Link>
        <p>AI/ML engineering, one experiment at a time.</p>
        <div className="footer-links">
          <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href={profile.links.x} target="_blank" rel="noreferrer" aria-label="X"><ArrowUpRight size={17} /></a>
          <a href={`mailto:${profile.links.email}`} aria-label={`Email ${profile.name}`}><span aria-hidden="true">@</span></a>
        </div>
        <small>© {new Date().getFullYear()} Bibek Kumar Sah</small>
      </div>
    </footer>
  );
}
