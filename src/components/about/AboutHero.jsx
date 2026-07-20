import { motion } from 'framer-motion'
import { Reveal } from '../ui/Reveal'
import { AboutIcon } from './AboutIcons'
import { aboutHero } from '../../data/aboutContent'

export default function AboutHero() {
  return (
    <section className="about-hero">
      <div className="about-hero-bg" aria-hidden="true">
        <img src="/assets/about/about-banner-bg.png" alt="" className="about-hero-bg-img" />
        <div className="about-hero-overlay" />
      </div>

      <div className="section-inner about-hero-inner about-hero-inner--banner">
        <div className="about-hero-copy">
          <Reveal>
            <span className="about-eyebrow">{aboutHero.eyebrow}</span>

            <h1 className="about-hero-title">
              <span className="about-hero-title-line">{aboutHero.titleLead}</span>
              <span className="about-hero-title-line about-text-accent">
                {aboutHero.titleAccent}
              </span>
            </h1>

            <p className="about-hero-lead">{aboutHero.lead}</p>

            <div className="about-hero-actions">
              <a href="#journey" className="about-btn about-btn-primary">
                Explore Our Journey
                <span className="about-btn-arrow">&rarr;</span>
              </a>
              <a href="#technology" className="about-btn about-btn-ghost">
                View Technology
              </a>
            </div>

            <div className="about-hero-badges">
              {aboutHero.badges.map((badge, i) => (
                <motion.div
                  key={badge.id}
                  className="about-hero-badge"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.08 }}
                >
                  <AboutIcon name={badge.icon} />
                  <span>{badge.label}</span>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
