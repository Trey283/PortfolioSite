import { ArrowDown, ArrowUpRight } from "lucide-react";
import { mobileSrcSet } from "@/lib/utils";

/** A personal introduction using Troy's existing portrait and project history. */
export function ProfileIntro() {
  return <div className="profile-intro">
    <div className="profile-title">
      <p className="profile-role">Mechanical engineering, robotics, and software.</p>
      <h1>Troy<br/>Prado Jr.</h1>
      <p className="profile-lead">I turn ideas into things you can use.</p>
    </div>
    <figure className="profile-portrait"><img src="./images/troy-working.jpg" alt="Troy Prado Jr. using a saw to fabricate a component in the workshop" srcSet={mobileSrcSet("./images/troy-working.jpg")} sizes="(max-width: 639px) 40vw, 340px" width="1200" height="1600" fetchPriority="high"/><figcaption><span>Based in San Diego, California</span><a href="mailto:troy.prado.jr@gmail.com">Say hello <ArrowUpRight size={13}/></a></figcaption></figure>
    <div className="profile-body">
      <p className="profile-description">I'm an engineer and builder in San Diego. I work across mechanical design, robotics, and software—from autonomous boats and underwater vehicles to NablaNotes, an iPad app for STEM students.</p>
      <div className="profile-actions" data-dock-start><a href="#case-study" className="primary-action">Explore my experience <ArrowDown size={17}/></a><a href="./resume.pdf" target="_blank" rel="noreferrer" className="profile-resume">View résumé <ArrowUpRight size={16}/></a></div>
      <div className="profile-context"><span>Hands-on design and fabrication</span><span>Hardware and software integration</span></div>
    </div>
  </div>;
}
