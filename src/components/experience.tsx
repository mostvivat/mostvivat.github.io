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
          {positions.map(({ company, title, period, responsibilities, methods, technologies, achievements }, i) => (
            <details key={period + company} open={i === 0}>
              <summary>
                <span>{period}</span>
                <span><strong>{title}</strong>{company}</span>
                <ChevronDown size={18} />
              </summary>
              <div className="entry">
                {[...responsibilities, ...achievements].map(point => <p key={point}>{point}</p>)}
                <div className="tags">{[...methods, ...technologies].map(tag => <span key={tag}>{tag}</span>)}</div>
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
