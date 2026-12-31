import Image from "next/image";
import { Download, FolderOpen } from "lucide-react";
import { QualityStack } from "@/components/background";
import { Email, SocialLinks } from "@/components/contact";
import { Projects } from "@/components/projects";
import { Experience } from "@/components/experience";
import { QaLab } from "@/components/qa-lab";
import { Activity } from "@/components/activity";
import { skills, technologyLogos } from "@/data/skills";
import { profile } from "@/data/profile";

export const metadata = { alternates: { canonical: "/" } };

function Overview() {
  return (
    <section id="overview" className="hero" aria-labelledby="headline">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <div className="identity">
            <div className="portrait">
              <Image src={profile.photo} width={96} height={96} alt={profile.name} preload />
            </div>
            <div>
              <p>{profile.name}</p>
              <span>{profile.role}</span>
            </div>
          </div>
          <h1 id="headline">Engineering Quality.<br /><span>Building Confidence.</span></h1>
          <p className="intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects"><FolderOpen size={18} />View projects</a>
            <a className="button secondary" href={profile.resume} download><Download size={18} />Download résumé</a>
          </div>
          <SocialLinks includeLocation />
        </div>
        <QualityStack />
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="wrap block-section" id="expertise" aria-labelledby="expertise-title">
      <div className="section-head"><h2 id="expertise-title">Technical expertise</h2></div>
      <div className="skills">
        {skills.map(({ category, icon: Icon, items }) => (
          <article key={category}>
            <h3><Icon size={22} />{category}</h3>
            <ul className="tags">
              {items.map(item => {
                const logo = technologyLogos[item];
                return (
                  <li key={item}>
                    {item === "Playwright" && <Image alt="" width={18} height={18} src="/images/playwright.svg" />}
                    {logo && <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24"><path fill="currentColor" d={logo.path} /></svg>}
                    {item}
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <Overview />
      <Projects />
      <Expertise />
      <Experience />
      <section id="lab" className="wrap block-section" aria-labelledby="lab-title">
        <div className="section-head">
          <div>
            <h2 id="lab-title">QA Lab</h2>
            <p>Follow a sample checkout from test design to defect report, then run the checks yourself.</p>
          </div>
        </div>
        <QaLab />
      </section>
      <Activity />
      <section id="contact" className="wrap block-section contact" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">Let’s talk.</h2>
          <p>Have a question about my work or a QA role in mind?</p>
        </div>
        <Email />
      </section>
    </main>
  );
}
