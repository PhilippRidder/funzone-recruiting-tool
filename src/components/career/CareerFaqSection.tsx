import { useState } from 'react'

const FAQS = [
  { q: 'Ab welchem Alter kann ich mich bewerben?', a: 'Für die meisten Positionen ab 18 Jahren, einzelne Minijobs auch schon ab 16 Jahren – das steht jeweils direkt in der Stellenanzeige.' },
  { q: 'Brauche ich Vorerfahrung in der Freizeitbranche?', a: 'Nein, Quereinsteiger*innen sind bei uns ausdrücklich willkommen. Uns ist vor allem Freude am Umgang mit Gästen wichtig.' },
  { q: 'Kann ich die Attraktionen in meiner Freizeit nutzen?', a: 'Ja – als Mitarbeitende*r kannst du LaserZone, ExitZone & Co. kostenfrei bzw. stark vergünstigt nutzen, auch mit Freund*innen und Familie.' },
  { q: 'Wie viele Stunden muss ich mindestens arbeiten?', a: 'Das hängt von der Stelle ab – von Minijob über Teilzeit bis Vollzeit ist bei uns alles vertreten. Die genaue Stundenzahl steht in der jeweiligen Anzeige.' },
  { q: 'Muss ich an Wochenenden oder Feiertagen arbeiten?', a: 'Da bei uns abends und am Wochenende besonders viel los ist, ist Flexibilität an diesen Tagen hilfreich. Der genaue Dienstplan wird im Team abgestimmt.' },
  { q: 'Wie läuft der Bewerbungsprozess ab?', a: 'Nach deiner Bewerbung meldet sich dein Standort in der Regel innerhalb weniger Tage für ein erstes Kennenlernen – mehr dazu unter „Prozess & Stellenprofile".' },
  { q: 'Brauche ich einen Führerschein?', a: 'Für die meisten Positionen nicht – nur wenn es in der jeweiligen Stellenanzeige ausdrücklich gefordert wird.' },
  { q: 'An wen kann ich mich bei weiteren Fragen wenden?', a: 'Am schnellsten über WhatsApp oder E-Mail direkt an unser Recruiting-Team – Kontakt findest du unter „Über uns".' },
]

export function CareerFaqSection() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="cp-section">
      <div className="cp-h2">Häufige Fragen</div>
      {FAQS.map((f, i) => (
        <div className="cp-faq-item" key={f.q}>
          <button className="cp-faq-q" onClick={() => setOpen(open === i ? null : i)}>
            {f.q}
            <span className="cp-arrow">{open === i ? '−' : '+'}</span>
          </button>
          {open === i && <p className="cp-faq-a">{f.a}</p>}
        </div>
      ))}
    </div>
  )
}
