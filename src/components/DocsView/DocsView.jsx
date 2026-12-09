import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DesignSwitch from '../DesignSwitch/DesignSwitch';
import LanguageSwitch from '../LanguageSwitch/LanguageSwitch';
import { useLanguage } from '../../contexts/LanguageContext';
import { getLinkProps, getProjectView, splitName, stripEmoji } from '../../utils/project';
import './DocsView.css';

// 문서형 디자인: 왼쪽 목차 + 소개·핵심 역량 / 프로젝트 / 수상·교육·자격증
// 내용은 모두 portfolio.js 데이터에서 가져와 쇼케이스 디자인과 같은 값을 보여준다

const SECTION_IDS = ['overview', 'projects', 'history'];

// "2026.05 ~ 2026.12" → '2026.12', "2026.05 ~ 현재" → 가장 최근으로 취급
function endKey(date = '') {
  if (/현재|Present/.test(date)) return '9999.99';
  const dates = date.match(/\d{4}\.\d{2}/g);
  return dates ? dates[dates.length - 1] : '0000.00';
}

// 목차·근거 표시에 쓰는 짧은 이름 (없으면 제목)
function shortTitle(project) {
  return project.shortName || splitName(project.name).title;
}

function projectImage(project) {
  return project.cardImageUrl || project.thumbnailUrl;
}

// 짧은 문구에서 가운뎃점(·)·대시(–)가 줄 맨 앞에 오지 않게 한다
// "A · B" → 기호를 앞 단어에 붙이고, "A·B" → 점 앞뒤로 끊기지 않게 묶는다
function keepDots(text = '') {
  return text.replace(/ ([·–—]) /g, '\u00A0$1 ').replace(/(?<=\S)·(?=\S)/g, '\u2060·\u2060');
}

// 스크롤 위치에 맞춰 목차의 현재 항목을 표시한다
function useActiveSection() {
  const [active, setActive] = useState(SECTION_IDS[0]);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!('IntersectionObserver' in window) || sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

function Sidebar({ profile, projects, active }) {
  const { t } = useLanguage();
  const navItems = [
    { id: 'overview', label: t.docs.overview },
    { id: 'projects', label: t.docs.projects },
    { id: 'history', label: t.docs.history },
  ];

  return (
    <aside className="docs-side">
      <div className="docs-card docs-profile">
        <p className="docs-profile__name">{profile.name}</p>
        <p className="docs-profile__role">{t.docs.role}</p>
        <div className="docs-profile__links">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
            {profile.githubUrl.replace(/^https?:\/\//, '')}
          </a>
        </div>
      </div>

      <nav className="docs-toc" aria-label={t.docs.toc}>
        <p className="docs-toc__label">{t.docs.toc}</p>
        <ul>
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`docs-toc__link${active === item.id ? ' is-active' : ''}`}
                aria-current={active === item.id ? 'location' : undefined}
              >
                {item.label}
              </a>
              {item.id === 'projects' && (
                <ul className="docs-toc__sub">
                  {projects.map((project) => (
                    <li key={project.id}>
                      <a href={`#project-${project.id}`}>{shortTitle(project)}</a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="docs-side__controls">
        <LanguageSwitch className="docs-lang" />
        <DesignSwitch className="docs-design" />
      </div>
    </aside>
  );
}

function Overview({ docs, projects }) {
  const { t } = useLanguage();
  const projectTitle = (id) => {
    const project = projects.find((p) => p.id === id);
    return project ? shortTitle(project) : null;
  };

  return (
    <section id="overview" className="docs-card docs-section docs-overview" aria-labelledby="docs-headline">
      <h1 id="docs-headline" className="docs-overview__headline">
        {docs.headline.split('\n').map((line, index) => (
          <span key={line}>
            {index > 0 && <br />}
            {line}
          </span>
        ))}
      </h1>
      {docs.lead && <p className="docs-overview__lead">{docs.lead}</p>}

      <dl className="docs-facts">
        {docs.facts.map((fact) => (
          <div key={fact.label} className="docs-fact">
            <dt>{fact.label}</dt>
            <dd>
              {/* "A · B" 사이에서만 줄을 바꾸고, 점은 앞 문구 끝에 붙인다 */}
              {fact.value.split(' · ').map((part, index, parts) => (
                <span key={part}>
                  <span className={parts.length > 1 ? 'docs-fact__part' : undefined}>
                    {part}
                    {index < parts.length - 1 && ' ·'}
                  </span>{' '}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <h2 className="docs-overline">{t.docs.skills}</h2>
      <ul className="docs-skills">
        {docs.skills.map((skill) => {
          const sources = skill.projectIds.map(projectTitle).filter(Boolean);
          return (
            <li key={skill.title} className="docs-skill">
              <div className="docs-skill__head">
                <h3>{skill.title}</h3>
                {sources.length > 0 && <span className="docs-skill__source">{keepDots(sources.join(' · '))}</span>}
              </div>
              <p>{keepDots(skill.description)}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function FeaturedProject({ project }) {
  const { t, localePath } = useLanguage();
  const { title, subtitle, awardLabel } = getProjectView(project);
  const { caseStudy } = project;

  return (
    <article id={`project-${project.id}`} className="docs-featured">
      <div className="docs-featured__top">
        <img className="docs-featured__image" src={projectImage(project)} alt={t.project.image(title)} loading="lazy" />
        <div className="docs-featured__body">
          <div className="docs-featured__heading">
            <h3>
              {title}
              {subtitle && <span className="docs-featured__subtitle">{subtitle}</span>}
            </h3>
            <span className="docs-period">{project.period}</span>
          </div>
          {project.summary && <p className="docs-featured__summary">{keepDots(project.summary)}</p>}
          <ul className="docs-badges">
            {awardLabel && <li className="docs-badge docs-badge--strong">{awardLabel}</li>}
            {project.highlight && <li className="docs-badge">{keepDots(project.highlight)}</li>}
          </ul>
          <Link className="docs-more" to={localePath(`/project/${project.id}`)}>
            {t.docs.more} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      <dl className="docs-case">
        {['problem', 'solution', 'result'].map((key) => (
          <div key={key} className="docs-case__item">
            <dt>{t.docs[key]}</dt>
            <dd>{keepDots(caseStudy[key])}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

function ProjectRow({ project }) {
  const { t, localePath } = useLanguage();
  const [open, setOpen] = useState(false);
  const { title, awardLabel, roles, coreTechs } = getProjectView(project);
  const panelId = `project-${project.id}-detail`;
  const result = [project.highlight, awardLabel].filter(Boolean).join(' · ');

  return (
    <li id={`project-${project.id}`} className={`docs-row${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="docs-row__head"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={t.docs.toggle(title, open)}
        onClick={() => setOpen((value) => !value)}
      >
        <img className="docs-row__image" src={projectImage(project)} alt="" loading="lazy" />
        <span className="docs-row__main">
          <span className="docs-row__title">
            {title} <span className="docs-row__period">{project.period}</span>
          </span>
          <span className="docs-row__summary">{keepDots(project.summary || splitName(project.name).subtitle)}</span>
        </span>
        {result && <span className="docs-row__result">{keepDots(result)}</span>}
        <span className="docs-row__chevron" aria-hidden="true" />
      </button>

      {open && (
        <div id={panelId} className="docs-row__panel">
          {project.overview && <p className="docs-row__overview">{project.overview}</p>}
          <ul className="docs-row__roles">
            {roles.map((role) => (
              <li key={role.lead + role.text}>
                {role.lead && <strong>{role.lead}</strong>}
                {role.lead ? ' — ' : ''}
                {role.text}
              </li>
            ))}
          </ul>
          <div className="docs-row__footer">
            {coreTechs.length > 0 && (
              <ul className="docs-row__techs">
                {coreTechs.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            )}
            <Link className="docs-more" to={localePath(`/project/${project.id}`)}>
              {t.docs.more} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      )}
    </li>
  );
}

function Projects({ projects }) {
  const { t } = useLanguage();
  const featured = projects.filter((project) => project.caseStudy);
  const rest = projects.filter((project) => !project.caseStudy);

  return (
    <section id="projects" className="docs-card docs-section" aria-labelledby="docs-projects-title">
      <h2 id="docs-projects-title" className="docs-section__title">
        {t.docs.projects}
      </h2>
      {featured.map((project) => (
        <FeaturedProject key={project.id} project={project} />
      ))}
      {rest.length > 0 && (
        <ul className="docs-rows">
          {rest.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </ul>
      )}
    </section>
  );
}

function History({ awards, education, certifications, projects }) {
  const { t } = useLanguage();
  const items = [
    ...awards.map((award) => ({
      key: award.id,
      kind: 'award',
      date: award.date,
      title: `${award.name} ${stripEmoji(award.label)}`,
      meta: award.project,
      href: projects.some((p) => p.id === award.projectId) ? `#project-${award.projectId}` : null,
    })),
    ...education.map((item) => ({
      key: item.id,
      kind: 'education',
      date: item.date,
      title: item.name,
      meta: item.label,
      href: null,
    })),
  ].sort((a, b) => endKey(b.date).localeCompare(endKey(a.date)));

  return (
    <section id="history" className="docs-card docs-section" aria-labelledby="docs-history-title">
      <h2 id="docs-history-title" className="docs-section__title">
        {t.docs.history}
      </h2>
      <div className="docs-history">
        <ol className="docs-timeline">
          {items.map((item) => (
            <li key={item.key} className={`docs-timeline__item docs-timeline__item--${item.kind}`}>
              <span className="docs-timeline__date">
                {item.date} · {item.kind === 'award' ? t.docs.awardKind : t.docs.educationKind}
              </span>
              <span className="docs-timeline__title">
                {item.href ? <a href={item.href}>{keepDots(item.title)}</a> : keepDots(item.title)}
              </span>
              {item.meta && <span className="docs-timeline__meta">{keepDots(item.meta)}</span>}
            </li>
          ))}
        </ol>
        <div>
          <h3 className="docs-overline">{t.docs.certifications}</h3>
          <ul className="docs-certs">
            {certifications.map((cert) => {
              const name = cert.linkUrl ? (
                <a href={cert.linkUrl} {...getLinkProps(cert.linkUrl)}>
                  {keepDots(cert.name)}
                </a>
              ) : (
                keepDots(cert.name)
              );
              return (
                <li key={cert.id} className="docs-cert">
                  <span className="docs-cert__name">
                    {name}
                    {cert.label && cert.label !== 'Pass' && <span className="docs-cert__label"> {cert.label}</span>}
                  </span>
                  <span className="docs-cert__date">{cert.date}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function DocsView({ profile, projects, awards, education, certifications }) {
  const active = useActiveSection();

  return (
    <div className="docs" id="top">
      <div className="docs__layout">
        <Sidebar profile={profile} projects={projects} active={active} />
        <main className="docs__main">
          <Overview docs={profile.docs} projects={projects} />
          <Projects projects={projects} />
          <History awards={awards} education={education} certifications={certifications} projects={projects} />
          <footer className="docs-footer">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span>© {new Date().getFullYear()} {profile.name}</span>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default DocsView;
