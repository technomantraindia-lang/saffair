import { Reveal } from '../ui/Reveal'
import { AboutIcon } from './AboutIcons'
import { comparisonRows } from '../../data/aboutContent'

export default function AboutComparison() {
  return (
    <section className="about-comparison" id="comparison">
      <div className="section-inner about-comparison-inner">
        <Reveal className="about-comparison-copy">
          <span className="about-comparison-eyebrow">Technology Comparison</span>
          <h2>
            <span className="about-text-accent">Saffair</span>
            <span className="about-comparison-vs"> vs </span>
            <span className="about-text-accent">Conventional Air Purifiers</span>
          </h2>
        </Reveal>

        <Reveal className="about-comparison-table-wrap" delay={0.08}>
          <table className="about-comparison-table">
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col" className="about-col-saffair">
                  Saffair
                </th>
                <th scope="col">Conventional Air Purifiers</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.feature}>
                  <th scope="row">{row.feature}</th>
                  <td className="about-col-saffair">
                    <span className="about-comparison-cell">
                      <span className="about-mark yes" aria-hidden="true">
                        <AboutIcon name="check" />
                      </span>
                      <span>{row.saffair}</span>
                    </span>
                  </td>
                  <td>
                    <span className="about-comparison-cell">
                      <span className="about-mark no" aria-hidden="true">
                        <AboutIcon name="cross" />
                      </span>
                      <span>{row.conventional}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  )
}
