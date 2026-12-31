import { Award, ChevronDown, GraduationCap } from "lucide-react";
import { positions } from "@/data/experience";
import { education } from "@/data/education";
import { certifications } from "@/data/certifications";

export function Experience() {
  return (
    <section id="experience" className="wrap block-section" aria-labelledby="experience-title">
      <div className="section-head"><h2 id="experience-title">Professional experience</h2></div>
      <div className="experience-grid">
        <div className="timeline">
          {positions.map(({ company, title, period, clientSite, focus, contributions, methods, technologies }, i) => (
            <details key={period + company} open={i === 0}>
              <summary>
                <span>{period}</span>
                <span><strong>{title}</strong>{company}{clientSite && <span className="block">On-site at {clientSite}</span>}<span className="role-focus">{focus}</span></span>
                <ChevronDown size={18} />
              </summary>
              <div className="entry">
                <dl>
                  {contributions.map(({ area, detail }) => (
                    <div key={area}><dt>{area}</dt><dd>{detail}</dd></div>
                  ))}
                  <div><dt>Testing methods</dt><dd>{methods.join(" · ")}</dd></div>
                  <div>
                    <dt>Tools &amp; technologies</dt>
                    <dd className="tags">{technologies.map(tag => <span key={tag}>{tag}</span>)}</dd>
                  </div>
                </dl>
              </div>
            </details>
          ))}
        </div>
        <div className="learning">
          <h3><GraduationCap size={21} />Education</h3>
          {education.map(({ institution, program }) => (
            <div key={institution}><strong>{program}</strong><p>{institution}</p></div>
          ))}
          <h3><Award size={21} />Certifications</h3>
          {certifications.map(({ title, issuer, url }) => (
            <div className="credential" key={title}>
              {url ? <a href={url}>{title}</a> : <strong>{title}</strong>}
              <p>{issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
