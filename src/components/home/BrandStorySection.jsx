import { Reveal } from '../ui/Reveal'

export default function BrandStorySection() {
  return (
    <section className="brand-story" id="about">
      <div className="container">
        <Reveal className="story-intro">
          <div className="story-wordmark">
            <span className="story-term">Air·blivious</span>
            <span className="story-phonetic">
              [ehr-<strong>bliv</strong>-ee-uhs] <em>adjective</em>
            </span>
          </div>
          <p className="story-definition">
            Lacking knowledge or awareness of the air quality one is breathing.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="story-block">
          <h2 className="story-headline">
            Nothing is as essential as the air we breathe.
          </h2>
          <p className="story-lead">
            <strong>Spoiler alert:</strong> Most Indian homes and offices are
            filled with invisible pollutants — PM2.5, allergens, smoke, and
            odors you can&apos;t see or smell.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="story-mission">
          <h3>Air breathers, rejoice.</h3>
          <p>
            SAFFAIR is on a mission to bring every family out of airblivion and
            into a healthier space — with the Complete Air Brand of India.
          </p>
        </Reveal>

        <Reveal delay={0.3} className="mission-vision-grid">
          <article className="mv-card">
            <span className="mv-label">Vision</span>
            <p>
              To become a global leader in air purification, creating a future
              where every breath taken indoors is safe, pure, and revitalizing.
            </p>
          </article>
          <article className="mv-card">
            <span className="mv-label">Mission</span>
            <p>
              To empower individuals and communities to breathe cleaner,
              healthier air by delivering innovative, sustainable, and reliable
              air solutions.
            </p>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
