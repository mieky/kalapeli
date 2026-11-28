import { credits } from '../data/credits';
import { fish } from '../data/fish';
import { imgUrl } from './util';

export function Credits({ onBack }: { onBack: () => void }) {
  const nameOf = (src: string) => fish.find(f => f.images.some(i => i.src === src))?.name ?? '';
  return (
    <div className="screen">
      <button className="btn btn-quiet" onClick={onBack}>← Takaisin</button>
      <h1>Kuvien tekijät</h1>
      <p>Kysymykset perustuvat koulun biologian oppikirjaan. Kala- ja kasvikaaviot ovat omia piirroksia. Kalakuvat ovat Wikimedia Commonsista.</p>
      {credits.length === 0 ? <p className="muted">Ei kuvia vielä.</p> : null}
      <ul className="credit-list">
        {credits.map(c => (
          <li key={c.src} className="card credit">
            <img src={imgUrl(c.src)} alt="" loading="lazy" />
            <div>
              {nameOf(c.src) ? <strong>{nameOf(c.src)}</strong> : null}
              <div>{c.credit}</div>
              <div className="muted">{c.license}</div>
              <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer">Lähde</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
