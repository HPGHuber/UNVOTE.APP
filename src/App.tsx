import { useState } from 'react'
import { Landmark, Crown, Trophy, Globe2, ShieldCheck, Activity } from 'lucide-react'

type Person = {
  id: number
  name: string
  role: string
  category: 'Politik' | 'Monarchie' | 'Sport' | 'Global'
  votes: number
  accent: string
}

const people: Person[] = [
  { id: 1, name: 'Wladimir Putin', role: 'Präsident Russlands', category: 'Politik', votes: 1843291, accent: 'rose' },
  { id: 2, name: 'Donald Trump', role: 'US-Präsident', category: 'Politik', votes: 1420880, accent: 'rose' },
  { id: 3, name: 'Gianni Infantino', role: 'FIFA-Präsident', category: 'Sport', votes: 312412, accent: 'emerald' },
  { id: 4, name: 'Weltunterhändler', role: 'Vorgeschlagene Friedensplattform', category: 'Global', votes: 228104, accent: 'emerald' },
]

const filters = [
  { name: 'Alle', icon: Globe2 },
  { name: 'Politik', icon: Landmark },
  { name: 'Monarchie', icon: Crown },
  { name: 'Sport/FIFA', icon: Trophy },
  { name: 'Global', icon: Globe2 },
]

export default function App() {
  const [filter, setFilter] = useState('Alle')
  const [selected, setSelected] = useState<Person | null>(null)
  const [success, setSuccess] = useState(false)
  const visible = filter === 'Alle' ? people : people.filter((person) => person.category === filter)

  function verifyAndSubmit() {
    setSuccess(true)
  }

  return (
    <div className="app">
      <header>
        <a className="brand" href="#"><span>UN</span>VOTE.APP</a>
        <div className="live"><Activity size={14} /> LIVE <strong>4.281.931</strong> Stimmen</div>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">GLOBALER DEMOKRATISCHER ZÄHLER</p>
          <h1>Die Stimme der Menschheit.</h1>
          <p>Wähle Amtsträger ab. Wähle Nachfolger. Ohne Parteibann, aber mit echter Einmensch-eine-Stimme-Verifikation.</p>
        </section>

        <nav className="filters" aria-label="Kategorien">
          {filters.map(({ name, icon: Icon }) => (
            <button key={name} className={filter === name ? 'active' : ''} onClick={() => setFilter(name)}>
              <Icon size={16} /> {name}
            </button>
          ))}
        </nav>

        <section className="grid">
          {visible.map((person) => (
            <article className="card" key={person.id}>
              <div className="avatar">{person.name.split(' ').map((word) => word[0]).join('').slice(0, 2)}</div>
              <div className="cardBody">
                <span className="category">{person.category}</span>
                <h2>{person.name}</h2>
                <p>{person.role}</p>
                <div className="count"><strong>{person.votes.toLocaleString('de-DE')}</strong><span>UNVOTES</span></div>
              </div>
              <button className="unvote" onClick={() => { setSelected(person); setSuccess(false) }}>UNVOTE</button>
            </article>
          ))}
        </section>
      </main>

      {selected && (
        <div className="overlay" role="dialog" aria-modal="true">
          <div className="modal">
            <button className="close" onClick={() => setSelected(null)}>×</button>
            {!success ? (
              <>
                <ShieldCheck size={42} />
                <p className="eyebrow">SICHERE BESTÄTIGUNG</p>
                <h2>Unvote für {selected.name}</h2>
                <p>Proof of Personhood und optional Region werden kryptografisch geprüft. Deine Stimme wird danach unveränderlich festgeschrieben.</p>
                <button className="confirm" onClick={verifyAndSubmit}>Person prüfen & Stimme abgeben</button>
              </>
            ) : (
              <>
                <ShieldCheck size={42} />
                <p className="eyebrow">STIMME GESPEICHERT</p>
                <h2>Name and choose a new one</h2>
                <input aria-label="Nachfolger" placeholder="Nachfolger oder Friedensgremium vorschlagen" />
                <button className="confirm" onClick={() => setSelected(null)}>Vorschlag hochvoten</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
