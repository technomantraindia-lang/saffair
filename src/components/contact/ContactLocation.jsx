import { Reveal } from '../ui/Reveal'
import { ContactIcon } from './ContactIcons'
import { locationInfo } from '../../data/contactContent'

export default function ContactLocation() {
  return (
    <section className="contact-location" id="location">
      <div className="section-inner">
        <Reveal className="contact-location-card">
          <div className="contact-location-main">
            <div className="contact-location-copy">
              <h2>{locationInfo.title}</h2>
              <strong className="contact-location-company">{locationInfo.company}</strong>
              <p className="contact-location-address">
                {locationInfo.addressLines.map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
              </p>
              <a
                href={locationInfo.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn contact-btn-primary"
              >
                Get Direction
                <span className="contact-btn-arrow">&rarr;</span>
              </a>
            </div>

            <div className="contact-map-panel">
              <div className="contact-map" aria-label="Saffair headquarters map">
                <span className="contact-map-grid" aria-hidden="true" />
                <span className="contact-map-road contact-map-road-a" aria-hidden="true" />
                <span className="contact-map-road contact-map-road-b" aria-hidden="true" />
                <span className="contact-map-road contact-map-road-c" aria-hidden="true" />
                <span className="contact-map-route" aria-hidden="true" />

                {locationInfo.mapPlaces.map((place) => (
                  <span key={place.id} className="contact-map-place" style={place.style}>
                    {place.label}
                  </span>
                ))}

                <div className="contact-map-pin">
                  <span className="contact-map-pulse" aria-hidden="true" />
                  <ContactIcon name="location" />
                  <div className="contact-map-pin-text">
                    <strong>{locationInfo.mapLabel}</strong>
                    <span>{locationInfo.mapSubLabel}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-location-meta">
            {locationInfo.meta.map((item) => (
              <div key={item.id} className="contact-location-meta-item">
                <div className="contact-location-meta-icon">
                  <ContactIcon name={item.icon} />
                </div>
                <div className="contact-location-meta-copy">
                  <strong>{item.line1}</strong>
                  <span>{item.line2}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
