import { fish } from '../data/fish';
import { imgUrl } from './util';

export function Credits({ onBack }: { onBack: () => void }) {
  const images = fish.flatMap(f => f.images.map(i => ({ ...i, name: f.name })));
  return (
    <div className="screen">
      <button className="btn btn-quiet" onClick={onBack}>← Takaisin</button>
      <h1>Kuvien tekijät</h1>
      <p>Kysymykset perustuvat koulun biologian oppikirjaan. Kala- ja kasvikaaviot ovat omia piirroksia. Kalakuvat ovat Wikimedia Commonsista.</p>
      <ul className="credit-list">
        {images.map(c => (
          <li key={c.src} className="card credit">
            <img src={imgUrl(c.src)} alt="" loading="lazy" />
            <div>
              <strong>{c.name}</strong>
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
