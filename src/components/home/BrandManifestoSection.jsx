import { Reveal, TextReveal } from '../ui/Reveal'
import { brandManifesto } from '../../data/content'

export default function BrandManifestoSection() {
  return (
    <section className="section-full mila-manifesto" id="story">
      <div className="section-inner mila-manifesto-inner">
        <Reveal className="mila-manifesto-term" direction="scale">
          <span className="mila-manifesto-word">{brandManifesto.term}</span>
          <p className="mila-manifesto-pronounce">
            {brandManifesto.pronunciation}{' '}
            <strong>{brandManifesto.partOfSpeech}</strong>
          </p>
          <p className="mila-manifesto-def">{brandManifesto.definition}</p>
        </Reveal>

        <div className="mila-manifesto-body">
          <TextReveal
            text={brandManifesto.headline}
            className="mila-manifesto-headline"
            delay={0.1}
          />
          <Reveal delay={0.3}>
            <p className="mila-manifesto-sub">{brandManifesto.subhead}</p>
          </Reveal>
          <Reveal delay={0.45}>
            <h3 className="mila-manifesto-mission">{brandManifesto.mission}</h3>
            <p className="mila-manifesto-mission-body">{brandManifesto.missionBody}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
