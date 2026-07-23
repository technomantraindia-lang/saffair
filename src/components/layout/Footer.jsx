import { Reveal } from '../ui/Reveal'
import { brand, socialLinks } from '../../data/content'

export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="container footer-grid">
        <Reveal className="footer-brand">
          <img
            src="/assets/logo/JPG PNG/saffair-mark.png"
            alt="SAFFAIR"
            className="footer-logo"
          />
          <p className="footer-tagline">{brand.tagline}</p>
          <p className="footer-desc">{brand.description}</p>
        </Reveal>

        <Reveal delay={0.1} className="footer-col">
          <h4>Products</h4>
          <ul>
            <li><a href="/products">Drive Pure</a></li>
            <li><a href="/products">Pure Series</a></li>
            <li><a href="/products">Vent Pure</a></li>
            <li><a href="/products">Mist Humidifier</a></li>
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="/about">About SAFFAIR</a></li>
            <li><a href="#technology">Technology</a></li>
            <li><a href="#performance">Performance</a></li>
            <li><a href={brand.website}>saffair.in</a></li>
          </ul>
        </Reveal>

        <Reveal delay={0.2} className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href={`mailto:${brand.email}`}>{brand.email}</a></li>
            <li><a href="mailto:breath@saffair.in">breath@saffair.in</a></li>
            <li>{brand.address}</li>
          </ul>
          <div className="social-links">
            {socialLinks.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
              >
                {s.name[0]}
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} SAFFAIR — Aanswers Envirotech. All Rights Reserved.</p>
          <p className="footer-mission">Complete Air Brand of India</p>
        </div>
      </div>
    </footer>
  )
}
