import { contributions, snapshotDate } from "@/lib/github";
import { profile } from "@/data/profile";
import { GitHub } from "./marks";

const format = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" });

export function Activity() {
  const count = contributions.reduce((sum, d) => sum + d.count, 0);
  const weeks = Math.ceil(contributions.length / 7);
  return (
    <section className="wrap block-section" aria-labelledby="activity-title" id="activity">
      <div className="section-head">
        <h2 id="activity-title">GitHub activity</h2>
        <a className="profile-link" href={profile.social.github}><GitHub size={18} />@mostvivat</a>
      </div>
      <div className="calendar">
        <p><strong>{count} contributions</strong> <span>{format.format(new Date(contributions[0]!.date))} – {format.format(new Date(snapshotDate))}</span></p>
        <div className="heat-scroll" tabIndex={0} role="region" aria-label="Contribution calendar">
          <div className="heat" style={{ gridTemplateColumns: "repeat(" + weeks + ",1fr)" }}>
            {contributions.map(({ date, level, count }) =>
              <span key={date} className={"level-" + level} aria-hidden="true"
                title={format.format(new Date(date)) + ": " + count + (count === 1 ? " contribution" : " contributions")} />
            )}
          </div>
        </div>
        <details>
          <summary>View active days</summary>
          <ul>{contributions.filter(d => d.count > 0).map(d => <li key={d.date}><time dateTime={d.date}>{format.format(new Date(d.date))}</time> · {d.count} {d.count === 1 ? "contribution" : "contributions"}</li>)}</ul>
        </details>
      </div>
    </section>
  );
}
