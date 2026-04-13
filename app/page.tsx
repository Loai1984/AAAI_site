import Image from "next/image";
import { SectionBlock } from "@/components/section-block";
import {
  aboutBody,
  aboutSummary,
  associationDefinition,
  audiences,
  englishName,
  experts,
  expertsIntro,
  expertsNote,
  goals,
  heroBody,
  heroTitle,
  impactIntro,
  impacts,
  importance,
  leadership,
  markName,
  mission,
  missionAlt,
  officialName,
  optionalSlogan,
  values,
  valuesIntro,
  vision,
  whyUs,
  workStreams,
  workSummary,
} from "@/lib/site-content";
import logo from "../logo.png";

const navigation = [
  { href: "#about", label: "من نحن" },
  { href: "#why-us", label: "لماذا نحن؟" },
  { href: "#principles", label: "الرؤية والرسالة" },
  { href: "#work-summary", label: "مجالات العمل" },
  { href: "#values", label: "القيم" },
  { href: "#goals", label: "الأهداف" },
  { href: "#work", label: "مجالات العمل" },
  { href: "#leadership", label: "القيادة" },
  { href: "#experts", label: "الخبراء" },
  { href: "#contact", label: "تواصل معنا" },
];

export default function Home() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-lockup" aria-label={officialName}>
          <Image className="brand-logo" src={logo} alt={officialName} priority />
          <div>
            <p className="brand-name">{officialName}</p>
            <p className="brand-support">{englishName}</p>
          </div>
        </div>

        <nav className="topnav" aria-label="التنقل الرئيسي">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="hero-heading">
            <Image className="hero-inline-logo" src={logo} alt={officialName} />
            <div className="hero-title-group">
              <p className="hero-kicker">الموقع الرسمي</p>
              <h1>{heroTitle}</h1>
            </div>
          </div>
          <p className="hero-support">{englishName}</p>
          <p className="hero-note">{heroBody}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#about">
              تعرف علينا
            </a>
            <a className="button button-secondary" href="#leadership">
              الإدارة والقيادة
            </a>
          </div>
        </div>
      </section>

      <section id="principles" className="intro-triad">
        <SectionBlock id="about" title="من نحن" description={aboutSummary} />
        <SectionBlock id="vision" title="الرؤية" description={vision} />
        <SectionBlock id="mission" title="الرسالة" description={missionAlt} />
      </section>

      <section className="dual-sections">
        <SectionBlock
          id="why-us"
          title="لماذا نحن؟"
          description="لأن الحضور العربي الواعي في الذكاء الاصطناعي يحتاج إلى منصة تجمع بين المعرفة والتمكين والقيم."
        >
          <div className="text-stack">
            {whyUs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </SectionBlock>

        <SectionBlock id="work-summary" title="مجالات العمل" description={workSummary} />
      </section>

      <SectionBlock id="values" title="القيم" description={valuesIntro}>
        <div className="feature-grid">
          {values.map((value) => (
            <article key={value.title} className="feature-card">
              <h3>{value.title}</h3>
              <p>{value.body}</p>
            </article>
          ))}
        </div>
      </SectionBlock>

      <SectionBlock
        id="goals"
        title="الأهداف الاستراتيجية"
      >
        <div className="stack-grid">
          {goals.map((goal) => (
            <article key={goal.title} className="detail-card">
              <h3>{goal.title}</h3>
              <p>{goal.body}</p>
            </article>
          ))}
        </div>
      </SectionBlock>

      <SectionBlock id="work" title="مجالات العمل" description={workSummary}>
        <div className="work-grid">
          <div className="work-stack">
            {workStreams.slice(0, 2).map((stream) => (
              <article key={stream.title} className="detail-card work-card work-card-featured">
                <h3>{stream.title}</h3>
                <p>{stream.body}</p>
                {"items" in stream && stream.items ? (
                  <ul className="bullet-list">
                    {stream.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
          <div className="work-secondary-grid">
            {workStreams.slice(2).map((stream) => (
              <article key={stream.title} className="detail-card work-card">
                <h3>{stream.title}</h3>
                <p>{stream.body}</p>
                {"items" in stream && stream.items ? (
                  <ul className="bullet-list">
                    {stream.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </SectionBlock>

      <section className="dual-sections">
        <SectionBlock
          id="audience"
          title="الفئات المستهدفة"
          description="تستهدف الجمعية طيفًا واسعًا من الفئات، من أبرزها:"
        >
          <ul className="audience-grid">
            {audiences.map((audience) => (
              <li key={audience}>{audience}</li>
            ))}
          </ul>
        </SectionBlock>

        <SectionBlock
          id="impact"
          title="الأثر الذي تسعى الجمعية إلى تحقيقه"
          description={impactIntro}
        >
          <ul className="impact-list">
            {impacts.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </SectionBlock>
      </section>

      <section className="dual-sections">
        <SectionBlock id="importance" title="أهمية الجمعية في الواقع العربي">
          <div className="text-stack">
            {importance.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </SectionBlock>

        <SectionBlock id="definition" title="تعريف الجمعية">
          <div className="text-stack">
            {associationDefinition.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </SectionBlock>
      </section>

      <SectionBlock
        id="leadership"
        title="الإدارة والقيادة"
      >
        <div className="leaders-grid">
          {leadership.map((leader) => (
            <article key={leader.title} className="leader-card">
              <p>{leader.title}</p>
              <h3>{leader.name}</h3>
              <span>{leader.body}</span>
            </article>
          ))}
        </div>
      </SectionBlock>

      <SectionBlock
        id="experts"
        title="نخبة الخبراء والأكاديميين"
        description={expertsIntro}
      >
        <div className="experts-grid">
          {experts.map((expert) => (
            <article key={expert.name} className="expert-card">
              <h3>{expert.name}</h3>
              <p>{expert.role}</p>
            </article>
          ))}
        </div>
        <p className="section-note">{expertsNote}</p>
      </SectionBlock>

      <SectionBlock
        id="contact"
        title="تواصل معنا"
        description="يمكن التواصل مع الجمعية عبر البريد الإلكتروني المعتمد."
      >
        <div className="contact-card">
          <div>
            <p>{officialName}</p>
            <p>{englishName}</p>
            <p>
              <a href="mailto:loai@xbida.tech">loai@xbida.tech</a>
            </p>
          </div>
          <span className="contact-placeholder">{markName}</span>
        </div>
      </SectionBlock>

      <footer className="footer">
        <p>{officialName}</p>
        <p>{englishName}</p>
      </footer>
    </main>
  );
}
