import type { ReactNode } from "react";
import { Blk, CopyButton, Tags, Tool } from "../components/Chat";
import { about, education, experience, profile, projects, publications, skills } from "../data/profile";
import type { SectionId } from "./meta";

const About = () => (
  <>
    <Blk i={0}>
      {about.intro.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </Blk>
    <Blk i={1}>
      <Tool summary={`Read resume · ${experience.length} roles, ${publications.length} papers`}>
        <ul>
          {experience.map((r) => (
            <li key={r.org}>
              {r.positions[0].title}, {r.org} · {r.positions[0].period}
            </li>
          ))}
        </ul>
      </Tool>
    </Blk>
    <Blk i={2}>
      <div className="facts">
        {about.facts.map((f) => (
          <div key={f.label}>
            <small>{f.label}</small>
            {f.value}
          </div>
        ))}
      </div>
    </Blk>
    <Blk i={3}>
      <p>{about.outro}</p>
    </Blk>
  </>
);

const Projects = () => (
  <>
    <Blk i={0}>
      <p>These are the projects that best show how I work, from production LLM systems to published research.</p>
    </Blk>
    <Blk i={1}>
      <Tool summary={`Picked ${projects.length} projects from ${experience.length} roles`}>
        <ul>
          <li>Production work at Miimansa AI, plus my MS thesis research</li>
          <li>Linked only where a paper is public; company code is private</li>
        </ul>
      </Tool>
    </Blk>
    <Blk i={2}>
      <div className="cards">
        {projects.map((p) => (
          <article className="card" key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <Tags items={p.tags} />
            <div className="meta">{p.meta}</div>
            {p.links && (
              <div className="links">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </Blk>
    <Blk i={3}>
      <p>Ask about any of them below and I'll point you to the right section.</p>
    </Blk>
  </>
);

const Publications = () => (
  <>
    <Blk i={0}>
      <p>My research applies NLP and machine learning where labelled data is scarce: software requirements and clinical text.</p>
    </Blk>
    <Blk i={1}>
      <Tool summary={`Searched publication list · ${publications.length} results`}>
        <ul>
          <li>1 journal article, 1 conference paper, 1 workshop paper</li>
          <li>Open "Summary" on any entry for a short version of the abstract</li>
          <li>"Copy BibTeX" copies the official citation</li>
          <li>
            Full list and citations on{" "}
            <a href={profile.scholar} target="_blank" rel="noopener noreferrer">
              Google Scholar
            </a>
          </li>
        </ul>
      </Tool>
    </Blk>
    <Blk i={2}>
      <ul className="pubs">
        {publications.map((p) => (
          <li key={p.title}>
            <span className="yr">{p.year}</span>
            <h3>
              {p.title} {p.isNew && <span className="badge">New</span>}
            </h3>
            <div className="au">{p.venue}</div>
            <div className="row">
              <a className="btn" href={p.href} target="_blank" rel="noopener noreferrer">
                Read paper
              </a>
              <CopyButton text={p.bibtex} label="Copy BibTeX" />
              <details className="abs">
                <summary className="btn">Summary</summary>
                <p>{p.summary}</p>
              </details>
            </div>
          </li>
        ))}
      </ul>
    </Blk>
    <Blk i={3}>
      <div className="row">
        <a className="btn" href={profile.scholar} target="_blank" rel="noopener noreferrer">
          View on Google Scholar
        </a>
      </div>
    </Blk>
  </>
);

const Experience = () => (
  <>
    <Blk i={0}>
      <p>Here's my work experience, most recent first.</p>
    </Blk>
    <Blk i={1}>
      <Tool summary="Read resume">
        <ul>
          <li>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer">
              Download the full PDF
            </a>
          </li>
        </ul>
      </Tool>
    </Blk>
    <Blk i={2}>
      <ul className="tl xp">
        {experience.map((r) => (
          <li key={r.org}>
            <div>
              <h3>{r.org}</h3>
              <div className="org">{r.location}</div>
              <ul className="pos">
                {r.positions.map((p) => (
                  <li key={p.title}>
                    <b>{p.title}</b>
                    <span className="sep">|</span>
                    <span>{p.period}</span>
                  </li>
                ))}
              </ul>
              <ul className="pts">
                {r.points.map((pt) => (
                  <li key={pt.text}>
                    {pt.label && <b>{pt.label}:</b>} {pt.text}
                    {pt.link && (
                      <>
                        {" "}
                        <a href={pt.link.href} target="_blank" rel="noopener noreferrer">
                          {pt.link.label}
                        </a>
                        .
                      </>
                    )}
                  </li>
                ))}
              </ul>
              <Tags items={r.tags} icons />
            </div>
          </li>
        ))}
      </ul>
    </Blk>
  </>
);

const Skills = () => (
  <>
    <Blk i={0}>
      <p>Python first, with a focus on LLMs, agentic AI and NLP, plus the evaluation, guardrails and MLOps skills to ship what I build safely.</p>
    </Blk>
    <Blk i={1}>
      <Tool summary={`Grouped skills into ${skills.length} areas`}>
        <ul>
          {skills.map((s) => (
            <li key={s.area}>
              {s.area} · {s.items.length}
            </li>
          ))}
        </ul>
      </Tool>
    </Blk>
    <Blk i={2}>
      <dl className="sk">
        {skills.map((s) => (
          <div key={s.area} style={{ display: "contents" }}>
            <dt>{s.area}</dt>
            <dd>
              <Tags items={s.items} icons />
            </dd>
          </div>
        ))}
      </dl>
    </Blk>
  </>
);

const Education = () => (
  <>
    <Blk i={0}>
      <Tool summary="Read degree records">
        <ul>
          <li>1 dual degree (BS + MS) · CPI 8.4/10</li>
          <li>1 MS thesis, 2 papers from it (QUATIC 2024, JSS 2026)</li>
        </ul>
      </Tool>
    </Blk>
    <Blk i={1}>
      <ul className="tl">
        {education.map((e) => (
          <li key={e.degree}>
            <span className="yr">{e.period}</span>
            <div>
              <h3>{e.degree}</h3>
              <div className="org">{e.school}</div>
              <dl className="edu">
                <dt>Major</dt>
                <dd>{e.major}</dd>
                <dt>Minor</dt>
                <dd>{e.minor}</dd>
                <dt>CPI</dt>
                <dd>{e.cpi}</dd>
                <dt>Final semester</dt>
                <dd>{e.finalSemester}</dd>
              </dl>
              <h4 className="sub">MS Thesis</h4>
              <p>
                <b className="thesis">{e.thesis.title}:</b> {e.thesis.summary} Published at{" "}
                <a href={e.thesis.published.href} target="_blank" rel="noopener noreferrer">
                  {e.thesis.published.label}
                </a>
                , and extended with an LLM baseline in{" "}
                <a href={e.thesis.extended.href} target="_blank" rel="noopener noreferrer">
                  {e.thesis.extended.label}
                </a>
                .
              </p>
              <h4 className="sub">Relevant coursework</h4>
              <dl className="sk course">
                {e.coursework.map((c) => (
                  <div key={c.area} style={{ display: "contents" }}>
                    <dt>{c.area}</dt>
                    <dd>
                      <Tags items={c.items} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </li>
        ))}
      </ul>
    </Blk>
  </>
);

const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const Contact = () => (
  <>
    <Blk i={0}>
      <p>Email and LinkedIn are the best ways to reach me. I'm open to new AI Engineer and ML roles.</p>
    </Blk>
    <Blk i={1}>
      <div className="ct">
        <div>
          <small>Email</small>
          <span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </span>
          <CopyButton text={profile.email} />
        </div>
        <div>
          <small>LinkedIn</small>
          <span>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              {strip(profile.linkedin)}
            </a>
          </span>
        </div>
        <div>
          <small>GitHub</small>
          <span>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              {strip(profile.github)}
            </a>
          </span>
        </div>
        <div>
          <small>Google Scholar</small>
          <span>
            <a href={profile.scholar} target="_blank" rel="noopener noreferrer">
              Naimish Sharma
            </a>
          </span>
        </div>
        <div>
          <small>Location</small>
          <span>
            {profile.location} · {profile.timezone}
          </span>
        </div>

      </div>
    </Blk>
    <Blk i={2}>
      <div className="row">
        <a className="btn primary" href={profile.resume} target="_blank" rel="noopener noreferrer">
          Download resume
        </a>
      </div>
    </Blk>
  </>
);

export const BODIES: Record<SectionId, () => ReactNode> = {
  about: About,
  projects: Projects,
  publications: Publications,
  experience: Experience,
  skills: Skills,
  education: Education,
  contact: Contact,
};
